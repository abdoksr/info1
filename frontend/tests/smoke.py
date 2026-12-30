"""Après npm run build, lancer python3 tests/smoke.py avec Playwright et Chromium."""

import re
import os
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

BUILD = Path(__file__).resolve().parents[1] / "build"


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def scenario(browser, origin, width, language):
    context = browser.new_context(viewport={"width": width, "height": 850}, service_workers="block")
    page = context.new_page()
    item = page.get_by_test_id
    errors, submissions = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def intercept(route):
        req = route.request
        if "emergent" in req.url.lower():
            errors.append(req.url)
        if req.url == origin + "/api/contact" and req.method == "POST":
            submissions.append(req.post_data_json)
            if len(submissions) == 1:
                return route.fulfill(status=502, json={"detail": "Simulation SMTP"})
            return route.fulfill(status=200, json={"status": "success"})
        if req.url.startswith(origin + "/") and req.method == "GET":
            return route.continue_()
        return route.abort()

    context.route("**/*", intercept)
    page.goto(origin, wait_until="domcontentloaded")
    expect(item("hero-title")).to_be_visible()
    assert "emergent" not in page.locator("head").inner_html().lower()
    for lang in ("fr", "ar", "fr") if language == "fr" else ("fr", "ar"):
        page.locator(f'[data-testid="lang-toggle-{lang}"]:visible').click()
        expect(page.locator("html")).to_have_attribute("lang", lang)
        expect(page.locator("html")).to_have_attribute("dir", "rtl" if lang == "ar" else "ltr")
        body = page.locator("body").inner_text()
        assert re.search(r"gynécolog" if lang == "fr" else r"نساء|نسائ", body, re.I)
        assert not re.search(r"MSSP|cybersécurité|diagnostic IT|الأمن السيبراني|تشخيصاً معلوماتياً", body, re.I)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, lang)

    if width < 768:
        item("mobile-menu-toggle").click()
        expect(item("mobile-nav-contact")).to_be_visible()
        item("mobile-menu-toggle").click()
        expect(item("mobile-menu")).to_be_hidden()

    def go_to_contact(button):
        item(button).click()
        page.wait_for_function("""() => {
            const rect = document.querySelector('#contact').getBoundingClientRect();
            return rect.top <= 90 && rect.bottom > 90;
        }""", timeout=5000)

    go_to_contact("hero-cta-appointment")
    expect(page.locator('[data-testid^="pack-card-"]')).to_have_count(3)
    pack = item("pack-card-1").locator("h3").inner_text().strip()
    go_to_contact("pack-cta-1")
    expect(item("selected-pack-badge")).to_contain_text(pack)

    for key, href in {"phone": "tel:+212705034031", "email": "mailto:contact@infonexus.ma",
                      "whatsapp": "https://wa.me/212705034031"}.items():
        expect(item(f"contact-{key}-block")).to_have_attribute("href", href)

    data = {"nom": "Dr Test", "telephone": "+212600000000",
            "etablissement": "Cabinet fictif", "message": "Demande de démonstration"}
    for field, value in data.items():
        item("contact-input-" + field).fill(value)
    submit = item("contact-submit-button")
    for status in (502, 200):
        with page.expect_response(origin + "/api/contact", timeout=5000) as response:
            submit.click()
        assert response.value.status == status
        expect(submit).to_be_enabled()
        expect(item("contact-input-nom")).to_have_value(data["nom"] if status == 502 else "")
    assert len(submissions) == 2
    for submission in submissions:
        assert submission["pack"] == pack and all(submission[k] == v for k, v in data.items())
    assert not errors, errors
    context.close()
    print(f"OK — {width}px, {language}, navigation et formulaire simulé")


if __name__ == "__main__":
    if not (BUILD / "index.html").exists():
        raise SystemExit("Exécutez npm run build dans frontend avant ce test.")
    handler = partial(Handler, directory=str(BUILD))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH"),
                                         args=["--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"])
            for width, lang in [(390, "ar"), (1440, "fr")]:
                scenario(browser, f"http://127.0.0.1:{server.server_port}", width, lang)
            browser.close()
        finally:
            server.shutdown()

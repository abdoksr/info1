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
        if not req.url.startswith(origin + "/"):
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

    if width < 1024:
        item("mobile-menu-toggle").click()
        expect(item("mobile-nav-contact")).to_be_visible()
        item("mobile-menu-toggle").click()
        expect(item("mobile-menu")).to_be_hidden()

    assert page.locator("main > section").evaluate_all("(els) => els.map(e => e.id)") == [
        "accueil", "application", "contact"
    ]
    assert not re.search(r"Demander une démo|Découvrir ce module|Fonctionnalités|Module choisi|استكشاف هذا القسم",
                         page.locator("body").inner_text(), re.I)
    expect(page.locator('[data-testid^="pack-card-"]')).to_have_count(0)
    expect(page.locator('#accueil img')).to_have_count(1)
    page.wait_for_function("Array.from(document.images).every(img => img.naturalWidth > 0)")
    assert "consultation." in page.locator("#accueil img").get_attribute("src")

    def navigate(button, target):
        item(button).click()
        page.wait_for_function("""(id) => {
            const rect = document.getElementById(id).getBoundingClientRect();
            return Math.abs(rect.top - 76) < 2;
        }""", arg=target, timeout=5000)

    navigate("hero-cta-discover", "application")
    expect(item("visit-1")).to_have_attribute("aria-expanded", "true")
    for index in (0, 2, 1):
        visit = item(f"visit-{index}")
        visit.click()
        expect(visit).to_have_attribute("aria-expanded", "true")
        expect(page.locator(f"#details-{index}")).to_be_visible()
        expect(page.locator('#application [role="region"]:visible')).to_have_count(1)
    visit.press("Enter")
    expect(page.locator('#application [role="region"]:visible')).to_have_count(0)
    visit.press("Space")
    expect(page.locator('#details-1')).to_be_visible()
    navigate("application-cta", "contact")
    item("logo-home-button").click()
    page.wait_for_function("window.scrollY < 1")
    navigate("hero-cta-presentation", "contact")
    expect(item("selected-pack-badge")).to_have_count(0)

    for key, href in {"phone": "tel:+212705034031", "email": "mailto:contact@infonexus.ma",
                      "whatsapp": "https://wa.me/212705034031"}.items():
        expect(item(f"contact-{key}-block")).to_have_attribute("href", href)

    data = {"nom": "Dr Test", "telephone": "+212600000000",
            "etablissement": "Cabinet fictif", "message": "Demande de présentation"}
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
        assert submission == {**data, "website": ""}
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
            for width, lang in [(390, "fr"), (390, "ar"), (1440, "fr"), (1280, "ar")]:
                scenario(browser, f"http://127.0.0.1:{server.server_port}", width, lang)
            browser.close()
        finally:
            server.shutdown()

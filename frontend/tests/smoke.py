"""Après npm run build, lancer python3 tests/smoke.py avec Playwright et Chromium."""

import json
import os
import re
import unicodedata
from urllib.parse import parse_qs, urlparse
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread

from playwright.sync_api import expect, sync_playwright

BUILD = Path(__file__).resolve().parents[1] / "build"


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def normalized(text):
    # Accepter la vocalisation arabe et les espaces insécables dans les intitulés.
    return " ".join("".join(c for c in text if not unicodedata.combining(c)).split())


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
        intro = normalized(page.title() + " " + page.locator("#accueil").inner_text())
        assert re.search(r"INFONEXUS|[إا]نفون?ي?كس", intro, re.I), intro
        assert not re.search(r"gynécolog|obstétrique|النساء|نسائ|التوليد", intro, re.I), intro
        specialties = normalized(page.locator("#specialites").inner_text())
        patterns = (r"dentair|dentist", r"gynécolog", r"autres? spécialité") if lang == "fr" else (
            r"طب الأسنان|طبيب الأسنان|عياد[ةا]ت? الأسنان", r"النساء|نسائ", r"أخرى|آخر"
        )
        for pattern in patterns:
            assert re.search(pattern, specialties, re.I), (lang, pattern, specialties)
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, lang)

    if width < 1024:
        item("mobile-menu-toggle").click()
        expect(item("mobile-nav-contact")).to_be_visible()
        item("mobile-menu-toggle").click()
        expect(item("mobile-menu")).to_be_hidden()

    assert page.locator("main > section").evaluate_all("(els) => els.map(e => e.id)") == [
        "accueil", "expertises", "devis", "specialites", "logiciel", "entreprise", "resultats", "contact"
    ]
    org = json.loads(page.locator('script[type="application/ld+json"]').text_content())
    assert org["@type"] == "Organization" and org["address"]["addressLocality"] == "Marrakech"
    assert len(org["hasOfferCatalog"]["itemListElement"]) == 2
    assert "noindex" in page.locator('meta[name=robots]').get_attribute("content")
    assert ("مراكش" if language == "ar" else "Marrakech") in page.title()
    expect(page.locator("#application")).to_have_count(0)
    expect(item("hero-whatsapp")).to_have_attribute("href", "https://wa.me/212705034031")
    assert not re.search(r"Demander une démo|Découvrir ce module|Fonctionnalités|Module choisi|استكشاف هذا القسم",
                         page.locator("body").inner_text(), re.I)
    expect(page.locator('[data-testid^="pack-card-"]')).to_have_count(0)
    expect(page.locator("#expertises img")).to_have_count(0)
    expect(page.locator('#expertises button[data-testid^="service-"]')).to_have_count(2)
    for section, assets in {
        "accueil": ["cabinet"],
        "specialites": ["dentaire", "consultation"],
        "logiciel": ["prototype" if language == "fr" else "prototype-ar"],
    }.items():
        # Le dialogue fermé peut contenir une seconde copie du prototype.
        images = page.locator(f"#{section} img" + (":visible" if section == "logiciel" else ""))
        expect(images).to_have_count(len(assets))
        for asset in assets:
            photo = page.locator(f'#{section} img[src*="{asset}."]:visible')
            expect(photo).to_be_visible()
            expect(photo).to_have_attribute("src", re.compile(rf"/{asset}(?:\.[\w-]+)?\.webp(?:\?.*)?$"))
            expect(photo).to_have_attribute("alt", re.compile(r"\S"))

    def check_selection(specialite, sujet):
        expect(item("contact-input-specialite")).to_have_value(specialite)
        expect(item("contact-input-sujet")).to_have_value(sujet)

    def navigate(button, target):
        item(button).click()
        page.wait_for_function("""(id) => {
            const section = document.getElementById(id);
            const header = document.querySelector("header").getBoundingClientRect();
            return section && Math.abs(section.getBoundingClientRect().top - header.bottom) < 2
                && !document.documentElement.classList.contains('lenis-scrolling');
        }""", arg=target, timeout=5000)

    navigate("hero-cta-discover", "expertises")
    item("devis-structure").select_option("dentaire")
    expect(item("estimate-software")).to_have_count(0)
    expect(item("devis-service").locator('option[value="logiciel"]')).to_have_count(0)
    item("devis-service").select_option("stockage")
    expect(item("quote-initial")).to_have_count(0)
    navigate("devis-cta", "contact")
    check_selection("dentaire", "stockage")
    expect(item("contact-brief")).to_be_visible()
    item("contact-remove-brief").click()
    expect(item("contact-brief")).to_have_count(0)
    navigate("software-budget", "devis")
    expect(item("devis-structure")).to_have_value("gynecologie")
    expect(item("quote-initial")).to_contain_text("5 900")
    item("option-model").check()
    expect(item("quote-initial")).to_contain_text("6 200")
    item("option-support").check()
    expect(item("quote-annual")).to_contain_text("1 200")
    draft = urlparse(item("devis-whatsapp").get_attribute("href"))
    assert draft.netloc == "wa.me" and draft.path == "/212705034031"
    content = normalized(parse_qs(draft.query)["text"][0])
    assert "6 200" in content and "1 200" in content
    expect(item("quote-initial")).to_contain_text("6 200")
    item("plan-custom").check()
    expect(item("option-model")).to_have_count(0)
    item("devis-postes").select_option("3")
    expect(item("quote-initial")).to_contain_text("8 500")
    item("devis-postes").select_option("6")
    expect(item("quote-initial")).to_have_count(0)
    item("devis-reset").click()
    expect(item("devis-service")).to_have_value("accompagnement")
    expect(item("option-support")).to_have_count(0)
    navigate("see-proof", "resultats")
    for step, asset in ((1, "dossier"), (0, "fiche")):
        item(f"proof-step-{step}").click()
        expect(item(f"proof-step-{step}")).to_have_attribute("aria-pressed", "true")
        expect(item("zoom-evidence").locator("img")).to_have_attribute("src", re.compile(asset))
    item("zoom-evidence").click()
    expect(page.locator("dialog[open]")).to_be_visible()
    page.keyboard.press("Escape")
    item("proof-method").locator("summary").click()
    expect(item("proof-method").locator("tbody tr")).to_have_count(4)
    with page.expect_download() as downloaded:
        item("pilot-download").click()
    assert len(downloaded.value.path().read_text(encoding="utf-8-sig").splitlines()) == 4
    navigate("pilot-cta", "contact")
    check_selection("gynecologie", "presentation")
    expect(item("contact-brief")).to_be_visible()
    item("logo-home-button").click()
    page.wait_for_function("window.scrollY < 1 && !document.documentElement.classList.contains('lenis-scrolling')")
    navigate("hero-cta-contact", "contact")
    expect(page.locator("#contact-heading")).to_be_focused()
    check_selection("", "")
    item("dental-example").click()
    results = set()
    for i in [1, 2, 0]:
        item(f"dental-file-{i}").click()
        expect(item(f"dental-file-{i}")).to_have_attribute("aria-pressed", "true")
        results.add(item("dental-result").inner_text())
    assert len(results) == 3
    with page.expect_download() as downloaded:
        item("dental-download").click()
    assert downloaded.value.suggested_filename.endswith(language + ".csv")
    assert len(downloaded.value.path().read_text(encoding="utf-8-sig").splitlines()) == 4
    page.keyboard.press("Escape")
    expect(item("dental-close")).to_be_hidden()
    steps = set()
    for i in [0, 1, 2]:
        item(f"clinic-step-{i}").click()
        steps.add(item("clinic-result").inner_text())
    assert len(steps) == 3
    navigate("clinic-cta", "contact")
    check_selection("clinique", "accompagnement")
    navigate("dental-cta", "contact")
    check_selection("dentaire", "stockage")
    navigate("other-cta", "contact")
    check_selection("autre", "")
    for index, subject in enumerate(("accompagnement", "stockage")):
        navigate(f"service-{index}", "contact")
        check_selection("", subject)
    navigate("specialty-software", "logiciel")
    item("zoom-prototype").click()
    dialog = page.locator("dialog[open]")
    expect(dialog).to_be_visible()
    enlarged = dialog.locator('img[src*="prototype"]')
    expect(enlarged).to_be_visible()
    expect(enlarged).to_have_attribute("alt", re.compile(r"\S"))
    page.wait_for_function("document.querySelector('dialog[open] img')?.naturalWidth > 0")
    page.keyboard.press("Escape")
    expect(dialog).to_have_count(0)
    navigate("presentation-cta", "contact")
    check_selection("gynecologie", "presentation")
    navigate("example-toggle", "application")
    expect(page.locator("#logiciel + #application")).to_have_count(1)
    showcase = normalized(page.locator("main").inner_text())
    assert re.search(r"en développement" if language == "fr" else r"قيد التطوير|طور التطوير", showcase, re.I)
    page.wait_for_function("Array.from(document.images).every(img => img.naturalWidth > 0)")
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), (width, language)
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
    check_selection("gynecologie", "presentation")
    navigate("dental-cta", "contact")
    check_selection("dentaire", "stockage")
    expect(item("selected-pack-badge")).to_have_count(0)

    for key, href in {"phone": "tel:+212705034031", "email": "mailto:contact@infonexus.ma",
                      "whatsapp": "https://wa.me/212705034031"}.items():
        expect(item(f"contact-{key}-block")).to_have_attribute("href", href)

    for source in ("contact", "footer"):
        opener = item(source + "-privacy-button")
        opener.click()
        expect(item("privacy-dialog")).to_be_visible()
        expect(item("privacy-email")).to_have_attribute("href", "mailto:contact@infonexus.ma")
        if source == "footer":
            item("privacy-close").click()
        else:
            page.keyboard.press("Escape")
        expect(item("privacy-dialog")).to_be_hidden()
        expect(opener).to_be_focused()

    faq = page.locator("#contact details")
    expect(faq).to_have_count(4)
    expect(faq.first).to_be_visible()
    for entry in faq.all():
        question, answer = entry.locator("summary"), entry.locator("p")
        expect(question).to_have_text(re.compile(r"\S"))
        expect(answer).to_be_hidden()
        question.click()
        expect(answer).to_be_visible()
        expect(answer).to_have_text(re.compile(r"\S"))
        question.press("Enter")
        expect(answer).to_be_hidden()
    check_selection("dentaire", "stockage")

    data = {"nom": "Dr Test", "telephone": "+212600000000",
            "etablissement": "Cabinet fictif", "message": "Stockage de radiographies dentaires"}
    for field, value in data.items():
        item("contact-input-" + field).fill(value)
    submit = item("contact-submit-button")
    for status in (502, 200):
        with page.expect_response(origin + "/api/contact", timeout=5000) as response:
            submit.click()
        assert response.value.status == status
        expect(submit).to_be_enabled()
        expect(item("contact-input-nom")).to_have_value(data["nom"] if status == 502 else "")
        if status == 502:
            check_selection("dentaire", "stockage")
        else:
            check_selection("", "")
    assert len(submissions) == 2
    for submission in submissions:
        assert submission == {**data, "specialite": "dentaire", "sujet": "stockage", "website": ""}
    item("estimate-software").click()
    item("option-session").check()
    navigate("devis-cta", "contact")
    check_selection("gynecologie", "logiciel")
    expect(item("contact-brief")).to_contain_text("6 400")
    brief = item("contact-brief").locator("p").inner_text()
    for field in ("nom", "telephone", "message"):
        item("contact-input-" + field).fill(data[field])
    with page.expect_response(origin + "/api/contact", timeout=5000) as response:
        submit.click()
    assert response.value.status == 200 and len(submissions) == 3
    assert submissions[2]["message"] == brief + "\n\n" + data["message"]
    assert set(submissions[2]) == set(submissions[0])
    expect(item("contact-brief")).to_have_count(0)
    assert not errors, errors
    context.close()
    print(f"OK — {width}px, {language}, services, spécialités, prototype, exemple interactif, FAQ et formulaire simulé")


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

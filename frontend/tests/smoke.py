"""Depuis frontend après npm run check, lancer python3 tests/smoke.py avec Playwright et Chromium."""

import json
import os
import re
import shutil
import unicodedata
from functools import partial
from http.server import SimpleHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from threading import Thread
from urllib.parse import unquote, urlsplit

from playwright.sync_api import expect, sync_playwright

BUILD = Path(__file__).resolve().parents[1] / "build"
SECTIONS = {"accueil", "expertises", "specialites", "entreprise", "preparer", "contact"}
CONTACT = {"phone": "tel:+212705034031", "email": "mailto:contact@infonexus.ma",
           "whatsapp": "https://wa.me/212705034031"}
FORBIDDEN = re.compile(
    r"\b(?:budget|tarifs?|devis|prix|logiciels?|application|démonstration|démo|prototype)\b"
    r"|infonexus medical|\d\s*(?:dhs?\b|MAD\b|درهم)|الأسعار|التطبيق|البرنامج|الميزانية",
    re.I,
)


class Handler(SimpleHTTPRequestHandler):
    def log_message(self, *_):
        pass


def normalized(text):
    return " ".join("".join(c for c in text if not unicodedata.combining(c)).split())


def inspect_page(page, lang):
    expect(page.locator("html")).to_have_attribute("lang", lang)
    expect(page.locator("html")).to_have_attribute("dir", "rtl" if lang == "ar" else "ltr")
    expect(page.locator('meta[property="og:locale"]')).to_have_attribute("content", lang + "_MA")
    expect(page.locator("h1")).to_have_count(1)
    assert ("مراكش" if lang == "ar" else "Marrakech") in page.title()
    assert "noindex" in page.locator('meta[name=robots]').get_attribute("content")
    org = json.loads(page.locator('script[type="application/ld+json"]').first.text_content())
    assert org["@type"] == "Organization" and org["address"]["addressLocality"] == "Marrakech"
    assert not page.locator("#application, #devis, #logiciel, #resultats, iframe, video").count()
    ids = page.locator("[id]").evaluate_all("(nodes) => nodes.map(n => n.id)")
    assert len(set(ids)) == len(ids), "Identifiant dupliqué"
    assert SECTIONS.issubset(ids), SECTIONS.difference(ids)
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth"), "Débordement de la page"
    assert not FORBIDDEN.search(normalized(page.locator("#root").text_content())), "Contenu réservé"
    specialties = normalized(page.locator("#specialites").inner_text())
    for pattern in ((r"dentair|dentist", r"gynécolog", r"autres?") if lang == "fr"
                    else (r"أسنان", r"النساء|نسائ", r"أخرى|آخر")):
        assert re.search(pattern, specialties, re.I), (pattern, specialties)
    for link in page.locator("a[href]").all():
        href = link.get_attribute("href")
        if href.startswith("#"):
            assert href[1:] in ids, href
        else:
            assert not FORBIDDEN.search(unquote(href)), href
            if link.get_attribute("target") == "_blank":
                assert "noopener" in (link.get_attribute("rel") or "").split(), href
    for key, href in CONTACT.items():
        link = page.get_by_test_id("contact-" + key + "-block").get_attribute("href")
        assert link.split("?")[0] == href, link
    expect(page.locator('main img[src$=".webp"]')).to_have_count(3)
    for key in ("poste-numerique", "classement", "secretariat"):
        photo = page.locator(f'main img[src*="/{key}."]')
        expect(photo).to_have_count(1)
        expect(photo).to_be_visible()
        assert not re.search("échographe|fauteuil de soins|جهاز تصوير|كرسي علاج", photo.get_attribute("alt"), re.I)
        expect(photo.first).to_have_attribute("alt", re.compile(r"\S"))


def wait_for_target(page, target):
    # Laisser le défilement natif se terminer avant le clic suivant.
    page.wait_for_function("""(target) => {
        const el = document.getElementById(target);
        const offset = parseFloat(getComputedStyle(document.documentElement).scrollPaddingTop) || 0;
        return el && el.contains(document.activeElement)
          && Math.abs(el.getBoundingClientRect().top - offset) <= 0.6
          && Math.abs(document.querySelector("header").getBoundingClientRect().bottom - offset) < 3;
    }""", arg=target, timeout=8000)
    page.evaluate("""() => new Promise(resolve => {
        let last = scrollY, stable = 0;
        const frame = () => {
            stable = last === scrollY ? stable + 1 : 0;
            last = scrollY;
            if (stable >= 2) resolve();
            else requestAnimationFrame(frame);
        };
        requestAnimationFrame(frame);
    })""")


def navigate(page, item_id, target):
    button = page.get_by_test_id(item_id)
    expect(button).to_have_text(re.compile(r"\S"))
    button.click()
    wait_for_target(page, target)


def test_navigation(page, mobile):
    item = page.get_by_test_id
    if mobile:
        menu = item("mobile-menu-toggle")
        menu.click()
        expect(item("mobile-nav-contact")).to_be_visible()
        page.keyboard.press("Escape")
        expect(item("mobile-menu")).to_be_hidden()
        expect(menu).to_be_focused()
        menu.click()
    prefix = "mobile-nav-" if mobile else "nav-"
    buttons = page.locator(f'header [data-testid^="{prefix}"]').all()
    targets = [btn.get_attribute("data-testid")[len(prefix):] for btn in buttons]
    assert {"expertises", "specialites", "entreprise", "preparer"}.issubset(targets), targets
    if mobile:
        assert "contact" in targets
    for index, target in enumerate(targets):
        if mobile and index:
            menu.click()
        navigate(page, prefix + target, target)
        if mobile:
            expect(item("mobile-menu")).to_be_hidden()
    if not mobile:
        navigate(page, "header-cta-button", "contact")
    item("logo-home-button").click()
    page.wait_for_function("window.scrollY < 1")
    page.wait_for_function("Array.from(document.images).every(img => img.naturalWidth > 0)")


def test_services(page):
    navigate(page, "hero-cta-discover", "expertises")
    for index, value in enumerate(("accompagnement", "stockage", "formation")):
        navigate(page, "service-" + str(index), "contact")
        expect(page.locator("#sujet")).to_have_value(value)
    navigate(page, "hero-cta-contact", "contact")
    expect(page.locator("#sujet")).to_have_value("")
    navigate(page, "hero-guide", "preparer")


def test_guide(page):
    activity = page.locator("#guide-activity")
    topic = page.locator("#guide-topic")
    for button, value in (("dental", "dentaire"), ("gyn", "gynecologie"),
                          ("clinic", "clinique"), ("other", "autre")):
        navigate(page, button + "-cta", "preparer")
        expect(activity).to_have_value(value)
    questions = set()
    for profile in ("dentaire", "gynecologie", "autre", "clinique"):
        activity.select_option(profile)
        for subject in ("accompagnement", "stockage", "formation"):
            topic.select_option(subject)
            expect(page.locator("#worksheet li")).to_have_count(3)
            questions.add(page.locator("#worksheet li p").first.inner_text())
    assert len(questions) == 12 and "" not in questions
    page.emulate_media(media="print")
    expect(page.locator("#worksheet")).to_be_visible()
    expect(page.locator("#contact")).to_be_hidden()
    expect(page.locator("#guide-print")).to_be_hidden()
    page.emulate_media(media="screen")
    page.evaluate("window.print = () => { window.__printRequested = true; }")
    page.locator("#guide-print").click()
    page.wait_for_function("window.__printRequested === true")
    page.locator("#guide-contact").click()
    expect(page.locator("#contact-heading")).to_be_focused()
    wait_for_target(page, "contact")
    expect(page.locator("#specialite")).to_have_value("clinique")
    expect(page.locator("#sujet")).to_have_value("formation")
    page.get_by_test_id("contact-clear").click()
    expect(page.locator("#nom")).to_be_focused()
    expect(page.locator("#specialite")).to_have_value("")
    expect(page.locator("#sujet")).to_have_value("")


def test_questions(page):
    item = page.get_by_test_id
    for source in ("contact", "footer"):
        opener = item(source + "-privacy-button")
        opener.click()
        expect(item("privacy-dialog")).to_be_visible()
        expect(item("privacy-email")).to_have_attribute("href", CONTACT["email"])
        if source == "footer":
            item("privacy-close").click()
        else:
            page.keyboard.press("Escape")
        expect(item("privacy-dialog")).to_be_hidden()
        expect(opener).to_be_focused()

    faq = page.locator("#contact details")
    assert faq.count() >= 3
    for entry in faq.all():
        question, answer = entry.locator("summary"), entry.locator("p").first
        expect(question).to_have_text(re.compile(r"\S"))
        question.click()
        expect(answer).to_be_visible()
        expect(answer).to_have_text(re.compile(r"\S"))
        question.press("Enter")
        expect(answer).to_be_hidden()


def test_contact(page, origin, submissions, language):
    form = page.get_by_test_id("contact-form")
    submit = page.get_by_test_id("contact-submit-button")
    assert not form.locator('input[type="file"], textarea').count()
    values = {"nom": "Dr Test", "telephone": "+212600000000", "etablissement": "Cabinet fictif"}
    choices = {"specialite": "dentaire", "sujet": "stockage", "message": "matin", "langue": language}
    for key, value in choices.items():
        form.locator("#" + key).select_option(value)
    for key, value in values.items():
        form.locator("#" + key).fill(value)
    form.locator("#telephone").fill("123")
    submit.click()
    expect(form.locator("#telephone")).to_be_focused()
    expect(form.locator("#telephone")).to_have_attribute("aria-invalid", "true")
    assert not submissions
    form.locator("#telephone").fill(values["telephone"])
    for status in (502, 200):
        with page.expect_response(origin + "/api/contact", timeout=6000) as response:
            submit.click()
        assert response.value.status == status
        expect(submit).to_be_enabled()
        feedback = page.get_by_test_id("contact-status")
        expect(feedback).to_have_text(re.compile(r"\S"))
        if status == 502:
            expect(feedback.locator("a")).to_have_attribute("href", CONTACT["phone"])
        for key, value in {**values, **choices}.items():
            expect(form.locator("#" + key)).to_have_value(value if status == 502 else "")
    assert submissions == [{**values, **choices, "website": ""}] * 2
    assert "Dr Test" not in page.evaluate("JSON.stringify([localStorage, sessionStorage])")


def scenario(browser, origin, width, language):
    mobile = width < 1024
    context = browser.new_context(viewport={"width": width, "height": 850}, service_workers="block",
                                  has_touch=mobile, reduced_motion="reduce" if width != 1440 else "no-preference")
    page = context.new_page()
    page.set_default_timeout(6000)
    errors, submissions = [], []
    page.on("pageerror", lambda error: errors.append(str(error)))

    def intercept(route):
        req = route.request
        if req.url == origin + "/api/contact" and req.method == "POST":
            submissions.append(req.post_data_json)
            if len(submissions) == 1:
                return route.fulfill(status=502, json={"detail": "Simulation SMTP"})
            return route.fulfill(status=200, json={"status": "success"})
        if req.url.startswith(origin + "/") and req.method == "GET":
            return route.continue_()
        errors.append((req.method, urlsplit(req.url).netloc))
        return route.abort()

    context.route("**/*", intercept)
    page.goto(origin)
    expect(page.locator("h1")).to_be_visible()
    for lang in (("ar", "fr") if language == "fr" else ("fr", "ar")):
        toggle = page.locator(f'[data-testid="lang-toggle-{lang}"]:visible')
        toggle.click()
        expect(toggle).to_have_attribute("aria-pressed", "true")
        inspect_page(page, lang)

    page.reload()
    expect(page.locator("html")).to_have_attribute("lang", language)
    test_navigation(page, mobile)
    test_services(page)
    test_guide(page)
    test_questions(page)
    assert not submissions
    test_contact(page, origin, submissions, language)
    assert not errors, errors
    context.close()
    print(f"OK — {width} px, {language}, navigation, guide, diffusion, FAQ, confidentialité et formulaire simulé", flush=True)


if __name__ == "__main__":
    if not (BUILD / "index.html").exists():
        raise SystemExit("Exécutez npm run check dans frontend avant ce test.")
    handler = partial(Handler, directory=str(BUILD))
    with ThreadingHTTPServer(("127.0.0.1", 0), handler) as server, sync_playwright() as pw:
        Thread(target=server.serve_forever, daemon=True).start()
        try:
            browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM_PATH") or shutil.which("chromium"),
                                         args=["--host-resolver-rules=MAP * ~NOTFOUND, EXCLUDE 127.0.0.1"])
            for width, lang in [(320, "ar"), (390, "fr"), (768, "ar"), (1024, "fr"), (1280, "ar"), (1440, "fr")]:
                scenario(browser, f"http://127.0.0.1:{server.server_port}", width, lang)
            browser.close()
        finally:
            server.shutdown()

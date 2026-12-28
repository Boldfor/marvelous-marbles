"""Optional smoke test. Run with Python Playwright and a local Vite preview."""
import os
import shutil
from playwright.sync_api import sync_playwright

url = os.getenv("PREVIEW_URL", "http://127.0.0.1:4173/marvelous-marbles/")
key = "hubelino-gen-v1"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=shutil.which("chromium"), args=["--disable-webgl"])
    page = browser.new_page()
    errors = []
    page.on("pageerror", lambda error: errors.append(str(error)))
    page.goto(url)
    page.get_by_role("img", name="Bauplan in der Draufsicht").wait_for()
    page.get_by_role("button", name="Neue Bahn").click()
    page.get_by_role("button", name="Bahn prüfen").click()
    page.get_by_text("Die Berechnung und die Ergebnistabelle", exact=False).wait_for()
    page.get_by_role("button", name="Einzellauf").click()
    page.get_by_role("button", name="Von vorn").wait_for()
    assert not errors, errors
    # Deliberately broken saved state in this disposable context only.
    original = '{"parts":42}'
    page.evaluate("([key,value])=>localStorage.setItem(key,value)", [key,original])
    page.reload()
    page.get_by_text("Temporär starten").click()
    page.get_by_role("img", name="Bauplan in der Draufsicht").wait_for()
    assert page.evaluate("key=>localStorage.getItem(key)", key) == original
    browser.close()
    print("Startup, 2D fallback, physics and saved-state recovery passed.")

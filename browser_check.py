"""Optional UI tests. Requires Python, Playwright and Chromium."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

with sync_playwright() as p:
    browser = p.chromium.launch(headless=True, executable_path=os.getenv("CHROMIUM_PATH"))
    for width in (1280, 360):
        page = browser.new_page(viewport={"width": width, "height": 940})
        errors = []
        page.on("pageerror", lambda e: errors.append(str(e)))
        page.goto(Path(__file__).with_name("index.html").resolve().as_uri())
        assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
        assert page.inner_text("#before p") == "6.00:1 · Pass"
        assert page.inner_text("#after p") == "3.00:1 · Below minimum"
        page.get_by_label("Darken").check()
        assert page.inner_text("#after strong") == "#003366"
        page.fill("#hex", "#xyz")
        assert page.is_hidden("#results") and page.is_visible("#error")
        page.fill("#hex", "abc")
        assert page.inner_text("#before strong") == "#AABBCC"
        page.press("#amount", "End")
        assert page.inner_text("#after strong") == "#000000"
        page.select_option("#ink", "#000000")
        assert page.inner_text("#after p") == "1.00:1 · Below minimum"
        page.press("#amount", "Home")
        assert page.inner_text("#after strong") == "#AABBCC"
        page.click("#reset")
        assert page.inner_text("#after strong") == "#6699CC"
        assert page.inner_text("#before p") == "6.00:1 · Pass"
        assert not errors, errors
        print(width, "passed")
        page.close()
    browser.close()

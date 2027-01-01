"""Verifica la compilación local con Playwright sin conectar a producción."""
from pathlib import Path
import os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

root = Path("dist").resolve()
base = "https://prueba.invalid"
routes = ["/","/videoporteros","/camaras-barcelona","/alarmas-barcelona"]

def local(route):
    req = route.request
    if not req.url.startswith(base+"/") or req.method != "GET":
        return route.abort()
    path = urlparse(req.url).path
    name = "index.html" if path == "/" else "__prerendered__"+path+".html" if path in routes else path.lstrip("/")
    file = (root/name).resolve()
    if not file.is_relative_to(root) or not file.is_file():
        return route.abort()
    route.fulfill(path=file)

with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME_PATH"))
    page = browser.new_page(has_touch=True,is_mobile=True)
    page.route("**/*",local)
    page.set_default_timeout(5000)
    errors = []
    page.on("pageerror", lambda e: errors.append(str(e)))
    for path in routes:
        page.goto(base+path)
        if path == "/":
            page.get_by_role("button",name="Rechazar",exact=True).click()
        page.wait_for_function("document.querySelector('.s27-budget') && document.querySelectorAll('.pointer-events-none.fixed').length >= 2")
        for w in [320,390,768,1440]:
            page.set_viewport_size({"width":w,"height":844})
            box=page.locator(".s27-budget").bounding_box()
            page.touchscreen.tap(box["x"]+box["width"]/2,box["y"]+box["height"]*.25)
            dialog=page.get_by_role("dialog")
            dialog.wait_for(state="visible")
            assert "Solicita tu presupuesto" in dialog.inner_text()
            if path == "/videoporteros":
                assert "Videoportero" in dialog.inner_text()
            page.keyboard.press("Escape")
            dialog.wait_for(state="detached")
            print(path,w,"OK")
    assert not errors, errors
    browser.close()

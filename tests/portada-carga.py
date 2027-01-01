"""Verifica la compilación local con Playwright sin conectar a producción."""
from pathlib import Path
import os
from urllib.parse import urlparse
from playwright.sync_api import sync_playwright

root = Path("dist").resolve()
base = "https://prueba.invalid"
routes = ["/Contact","/","/videoporteros","/camaras-barcelona","/alarmas-barcelona"]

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

cases = [
    (".s27-budget", "/Contact", "solicita tu presupuesto"),
    (".s27-camera-card .s27-explore-label", "/camaras-barcelona", "cámaras de seguridad"),
    (".s27-alarm-card .s27-explore-label", "/alarmas-barcelona", "alarmas ajax"),
]
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME_PATH"))
    for width in [320,390,768,1440]:
        for js in [False,True]:
            page = browser.new_page(java_script_enabled=js,viewport={"width":width,"height":844})
            page.set_default_timeout(6000)
            page.route("**/*",local)
            for selector, path, title in cases:
                page.goto(base+"/")
                if js and page.get_by_role("button",name="Rechazar",exact=True).is_visible():
                    page.get_by_role("button",name="Rechazar",exact=True).click()
                control = page.locator(("button" if js else "a")+selector if " " not in selector else selector.replace(" ."," button." if js else " a."))
                control.click()
                if js:
                    dialog = page.get_by_role("dialog")
                    assert title in dialog.inner_text().lower(),dialog.inner_text()[:100]
                else:
                    page.wait_for_url(base+path)
                    assert page.locator("h1").count()==1
                    if path=="/Contact":
                        assert page.locator('a[href^="tel:"]').count()>0
                print(width,js,path,"OK",flush=True)
            page.close()
    browser.close()

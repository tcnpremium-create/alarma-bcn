"""Prueba local con Playwright y Vite privado en el puerto 5187."""
import os
from playwright.sync_api import sync_playwright

base = "http://127.0.0.1:5187/"
with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROME_PATH"))
    page = browser.new_page(has_touch=True, is_mobile=True, viewport={"width":390, "height":844})
    page.set_default_timeout(5000)
    page.route("**/*", lambda route: route.continue_() if route.request.url.startswith(base) and route.request.method == "GET" and not route.request.url.startswith(base + "api/") else route.abort())
    page.on("pageerror",lambda e: print("ERROR",str(e)[:250]))
    page.on("response",lambda r: print(r.status,r.url[:105]) if r.status>=400 else None)
    response = page.goto(base, timeout=30000)
    assert "noindex" in response.headers["x-robots-tag"]
    page.locator(".s27-budget").wait_for(timeout=15000)
    reject = page.get_by_role("button", name="Rechazar", exact=True)
    if reject.count():
        reject.click()
    dialog = page.get_by_role("dialog")
    for width in [320,390,768,1440]:
        page.set_viewport_size({"width":width, "height":844})
        for control in [".s27-budget",".s27-menu-trigger"]:
            button = page.locator(control)
            if not button.is_visible():
                assert width == 1440 and control == ".s27-menu-trigger"
                continue
            for device, fraction in [("mouse",.5),("tap",.25),("tap",.5),("tap",.75)]:
                box = button.bounding_box()
                x = box["x"] + box["width"]/2
                y = box["y"] + box["height"]*fraction
                assert button.evaluate("(e,[x,y])=>e.contains(document.elementFromPoint(x,y))",[x,y])
                if device == "tap":
                    page.touchscreen.tap(x,y)
                else:
                    page.mouse.click(x,y)
                dialog.wait_for(state="visible")
                assert ("tu seguridad empieza" if control == ".s27-budget" else "explora premium") in dialog.inner_text().lower()
                page.keyboard.press("Escape")
                dialog.wait_for(state="detached")
                button.focus()
                assert button.evaluate("e=>document.activeElement===e")
                print(width,control,device,fraction,"OK")
    page.set_viewport_size({"width":390,"height":844})
    page.evaluate("""async()=>{const {toast}=await import('/src/components/ui/use-toast.jsx'); toast({title:'Aviso local de prueba'})}""")
    close = page.locator("[toast-close]")
    close.click()
    close.wait_for(state="detached")
    page.locator(".s27-budget").focus()
    page.keyboard.press("Enter")
    dialog.wait_for(state="visible")
    page.keyboard.press("Escape")
    dialog.wait_for(state="detached")
    print("Cierre de aviso y apertura con teclado OK")
    browser.close()

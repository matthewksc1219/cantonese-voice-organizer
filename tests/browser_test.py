"""真瀏覽器測試（環境有 Chromium 時跑）：python3 tests/browser_test.py"""
from playwright.sync_api import sync_playwright
import pathlib
url=(pathlib.Path(__file__).parent.parent/"index.html").as_uri()
with sync_playwright() as p:
    b=p.chromium.launch(headless=True,args=["--no-sandbox"]);pg=b.new_page()
    reqs=[];pg.on("request",lambda r:reqs.append(r.url))
    for name,w,h in [("desktop",1280,900),("tablet",834,1112),("mobile",390,844)]:
        pg.set_viewport_size({"width":w,"height":h});pg.goto(url);pg.wait_for_timeout(300)
        pg.click("#sampleBtn");pg.click("#organizeBtn");pg.wait_for_timeout(200)
        assert not pg.evaluate("()=>document.documentElement.scrollWidth>document.documentElement.clientWidth+1"),name+" overflow"
        pg.screenshot(path=str(pathlib.Path(__file__).parent.parent/"screenshots"/f"{name}.png"))
    assert all(u.startswith("file://") for u in reqs),reqs
    print("browser test OK");b.close()

/* Local-only browser checks. Install Playwright separately and supply its
   module path in PLAYWRIGHT_MODULE; use CHROMIUM_PATH for an existing binary. */
const assert = require("node:assert/strict");
const { chromium } = require(process.env.PLAYWRIGHT_MODULE || "playwright");
const base = "http://127.0.0.1:8080";
(async () => {
  const browser = await chromium.launch({
    headless: true,
    executablePath: process.env.CHROMIUM_PATH || undefined,
    args: ["--no-sandbox", "--disable-dev-shm-usage"],
  });
  try {
    for (const width of [390, 1440]) {
      const ctx = await browser.newContext({viewport:{width,height:900}});
      const external=[];
      await ctx.route("**/*", route => {
        if (!route.request().url().startsWith(base + "/")) {
          external.push(route.request().url()); return route.abort();
        }
        return route.continue();
      });
      const page = await ctx.newPage();
      const errors=[];
      page.on("pageerror", err=>errors.push(err.message));
      await page.goto(base + "/");
      const cards = page.locator("[data-project]:visible");
      assert.equal(await cards.count(),9);
      assert.equal(await page.title(),"Deepak | Engineering portfolio");
      assert(await page.getByRole("link",{name:"Skip to projects"}).count());
      await page.keyboard.press("Tab");
      assert(await page.getByRole("link",{name:"Skip to projects"}).evaluate(el=>el===document.activeElement));
      assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth));
      await page.getByLabel("Search projects").fill("python");
      assert.equal(await cards.count(),2);
      await page.getByLabel("Filter category").selectOption("ai");
      assert.equal(await cards.count(),1);
      assert.match(await cards.first().innerText(),/PharmaChange/);
      await page.getByLabel("Search projects").fill("no-such-project");
      assert.equal(await cards.count(),0);
      assert(await page.locator("#empty").isVisible());
      assert.match(await page.locator("#result-count").innerText(),/Showing 0 of 9/);
      await page.getByRole("button",{name:"Clear filters"}).click();
      assert.equal(await cards.count(),9);
      assert(!(await page.locator("#empty").isVisible()));
      await page.getByLabel("Filter category").selectOption("mobile");
      assert.equal(await cards.count(),1);
      assert.match(await cards.first().innerText(),/Ride booking/);
      await page.goto(base+"/Home.html");
      await page.waitForURL(base+"/index.html");
      await cards.first().waitFor({state:"visible"});
      assert.equal(await cards.count(),9);
      assert.equal(errors.length,0);
      assert.deepEqual(external,[]);
      console.log(`PASS ${width}px: root, all projects, search/category, empty, clear, mobile category, legacy route, no overflow/errors/external requests`);
      await ctx.close();
    }
    const ctx=await browser.newContext({javaScriptEnabled:false});
    const page=await ctx.newPage();
    await page.goto(base+"/");
    assert.equal(await page.locator("[data-project]:visible").count(),9);
    assert(!(await page.locator("#filters").isVisible()));
    assert.equal(await page.locator("article a[href^='https://github.com/Deepak-cell311/']").count(),10);
    console.log("PASS JavaScript disabled: all 9 cards and 10 source links remain visible");
    await ctx.close();
  } finally { await browser.close(); }
})().catch(err=>{console.error(err);process.exitCode=1});

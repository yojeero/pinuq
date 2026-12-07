export default async function run(page, ui) {
  const measure = async () => {
    return await page.evaluate(() => {
      const nav = document.querySelector("header nav");
      const aside = document.querySelector("aside");
      const header = document.querySelector("header");
      const asideEl = [...document.querySelectorAll("aside")].find((a) =>
        a.textContent.includes("Sub-navigation"),
      );
      return {
        w: innerWidth,
        dpr: devicePixelRatio,
        navH: nav ? nav.getBoundingClientRect().height : null,
        asideH: asideEl ? asideEl.getBoundingClientRect().height : null,
        headerH: header ? header.getBoundingClientRect().height : null,
      };
    });
  };

  const results = {};
  for (const w of [1440, 1280, 1024, 768, 640, 500, 414, 390, 360, 320]) {
    await page.setViewportSize({ width: w, height: 800 });
    await page.waitForTimeout(150);
    results[w] = await measure();
  }
  return results;
}

export default async function run(page) {
  const shots = [];
  for (const [w, h, name] of [[390, 844, 'mob390'], [768, 1024, 'tab768'], [1440, 900, 'desk1440']]) {
    await page.setViewportSize({ width: w, height: h });
    await page.waitForTimeout(200);
    await page.screenshot({ path: `nav-${name}.png`, fullPage: false });
    const m = await page.evaluate(() => {
      const nav = document.querySelector('header nav');
      const aside = [...document.querySelectorAll('aside')].find((a) => a.textContent.includes('Sub-navigation'));
      const cs = nav ? getComputedStyle(nav) : null;
      const body = document.body;
      return {
        w: innerWidth,
        dpr: devicePixelRatio,
        navH: nav?.getBoundingClientRect().height,
        navFont: cs?.fontSize,
        asideH: aside?.getBoundingClientRect().height,
        asideDisplay: aside ? getComputedStyle(aside.firstElementChild.firstElementChild || aside).display : null,
        bodyScrollW: body.scrollWidth,
        overflow: body.scrollWidth > innerWidth,
        zoom: window.visualViewport?.scale,
      };
    });
    shots.push({ name, ...m });
  }
  return shots;
}

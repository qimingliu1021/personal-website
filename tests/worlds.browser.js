// Run on a fresh homepage: browse eval tests/worlds.browser.js
// Walks the three worlds: home -> Milky Way (porthole) -> Earth (planet) -> back.
return (async () => {
  const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms));
  const arrive = async (path) => {
    for (let i = 0; i < 40 && location.pathname !== path; i++) await wait(100);
    if (location.pathname !== path) throw new Error(`Expected to arrive at ${path}, still on ${location.pathname}`);
    await wait(900);
    if (document.querySelector("[data-world-transition]")) throw new Error(`Transition overlay must clear on ${path}`);
  };
  if (location.pathname !== "/") throw new Error("Start on the homepage");
  const gate = document.querySelector('a[href="/milky-way"][aria-label^="Enter the Milky Way"]');
  if (!gate) throw new Error("Home must offer the porthole into the Milky Way");
  gate.click();
  await wait(300);
  const overlay = document.querySelector("[data-world-transition] > div");
  if (!overlay || !getComputedStyle(overlay).clipPath.startsWith("circle(")) throw new Error("Entering must grow a circle");
  await arrive("/milky-way");
  for (const slug of ["i-ching", "i-hate-cs-i-thank-cs", "the-matches"]) {
    if (![...document.querySelectorAll(`a[href="/blog/${slug}"]`)].some((a) => a.offsetParent)) throw new Error(`Missing visible star for ${slug}`);
  }
  const earth = [...document.querySelectorAll('a[href="/earth"]')].find((a) => a.offsetParent && a.textContent.includes("Earth"));
  if (!earth) throw new Error("The Milky Way must contain a visible Earth link");
  earth.click();
  await arrive("/earth");
  if (!document.getElementById("cities-heading")) throw new Error("Earth must show poem of city");
  [...document.querySelectorAll('a[href="/milky-way"]')].find((a) => a.textContent.includes("Milky Way")).click();
  await arrive("/milky-way");
  return { status: "PASS", viewport: innerWidth };
})();

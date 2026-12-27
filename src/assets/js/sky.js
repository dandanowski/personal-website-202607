/* Reads the weather at the Giant's Causeway and turns it into a sky.
   Runs in <head>, so the first paint is already the right colours.

   Sets, on <html>:
     data-sky     which colour tokens apply: clear, rain, snow, evening or storm
     data-scene   what is going on. The same names, plus two dry skies that borrow
                  another's colours: "dull" (rain's greys) and "night" (storm's darks)
                  (If the visitor has chosen light or dark it's always "clear" or "night", and no weather is fetched.)
     data-report  the sentence shown in the homepage panel
   and sends a "sky" event, with the scene as its detail, whenever that changes.

   To see any sky without waiting for it, add ?sky=snow (or any scene) to the address. */
(function () {
  var root = document.documentElement;
  var LAT = 55.2408, LON = -6.5116; // the Giant's Causeway
  var FEED = "https://api.open-meteo.com/v1/forecast?latitude=" + LAT + "&longitude=" + LON +
    "&current=temperature_2m,weather_code,cloud_cover,wind_speed_10m,wind_direction_10m&wind_speed_unit=mph";
  var KEY = "causeway-weather", FRESH = 15 * 60 * 1000, PATIENCE = 5000;
  var BORROWS = { dull: "rain", night: "storm" };
  var PREVIEW = { clear: "Clear, 9°, light westerly", rain: "Steady rain, 7°, breezy", snow: "Light snow, 1°, still", evening: "Clear, 12°, light westerly", storm: "Thunderstorm, 6°, gale from the west", dull: "Overcast, 8°, light westerly", night: "Clear, 4°, still" };
  var FIXED = {
    light: { scene: "clear", report: "A calm, clear day at the Giant's Causeway, because you chose light." },
    dark: { scene: "night", report: "A calm, clear night at the Giant's Causeway, because you chose dark." }
  };
  // A visitor can overrule the weather. Same key as theme-ls.js, so the choice holds across both designs.
  var CHOICE = "theme", chosen = null;
  try { chosen = localStorage.getItem(CHOICE); } catch (e) {}
  var ready = false, now = null;
  root.classList.add("js");

  // Screens wider than the drawings get a copy of each on either side (see "wide screens" in
  // causeway.css). Real copies, because the sky's colours don't reach inside an SVG <use>.
  function widen() {
    var wide = matchMedia("(min-width:2400px)");
    function add() {
      if (!wide.matches || document.querySelector(".wing")) return;
      document.querySelectorAll(".rock,.brick,.seam svg").forEach(function (svg) {
        ["west", "east"].forEach(function (side) {
          var copy = svg.cloneNode(true);
          copy.querySelectorAll("defs").forEach(function (d) { d.remove(); }); // the original's are shared
          copy.classList.add("wing", side);
          svg.after(copy);
        });
      });
    }
    add();
    wide.addEventListener("change", add);
  }

  // How high the sun is, in degrees, and whether it's past noon. Worked out here rather than
  // fetched, so day and night are right even when the forecast can't be reached.
  // Good to about a degree, which is plenty for choosing a colour.
  function sun(now) {
    var rad = Math.PI / 180, day = now / 864e5 - 10957.5; // days since noon, 1 Jan 2000
    var g = (357.529 + .98560028 * day) * rad, l = (280.459 + .98564736 * day + 1.915 * Math.sin(g) + .02 * Math.sin(2 * g)) * rad, tilt = 23.44 * rad;
    var rise = Math.atan2(Math.cos(tilt) * Math.sin(l), Math.cos(l)), dec = Math.asin(Math.sin(tilt) * Math.sin(l));
    var hour = ((280.46062 + 360.98564737 * day + LON) * rad - rise) % (2 * Math.PI);
    return { up: Math.asin(Math.sin(LAT * rad) * Math.sin(dec) + Math.cos(LAT * rad) * Math.cos(dec) * Math.cos(hour)) / rad, setting: Math.sin(hour) > 0 };
  }

  // WMO weather codes, as Open-Meteo reports them
  function words(c) {
    var k = c.weather_code, w = c.wind_speed_10m, from = ["north", "north-east", "east", "south-east", "south", "south-west", "west", "north-west"][Math.round(c.wind_direction_10m / 45) % 8];
    var sky = k >= 95 ? "Thunderstorm" : k >= 85 ? "Snow showers" : k >= 80 ? "Showers" : k >= 71 ? (k === 71 || k === 77 ? "Light snow" : "Snow") : k === 66 || k === 67 ? "Freezing rain" : k >= 61 ? (k === 61 ? "Light rain" : k === 65 ? "Heavy rain" : "Steady rain") : k >= 51 ? "Drizzle" : k >= 45 ? "Fog" : ["Clear", "Mostly clear", "Broken cloud", "Overcast"][k] || "Overcast";
    var wind = w < 4 ? "still" : w >= 39 ? "gale from the " + from : (w < 13 ? "light " : w < 25 ? "fresh " : "strong ") + from + "erly";
    return sky + ", " + (Math.round(c.temperature_2m) || 0) + "°, " + wind;
  }
  function scene(c, now) {
    var k = c.weather_code, s = sun(now), dark = s.up < -4;
    if (k >= 95) return "storm";
    if ((k >= 71 && k <= 77) || k === 85 || k === 86) return "snow";
    if (k >= 51) return dark || c.wind_speed_10m >= 39 ? "storm" : "rain";
    if (dark) return "night";
    if (k === 3 || k >= 45) return "dull";
    return s.setting && s.up < 7 ? "evening" : "clear";
  }

  function set(next, report) {
    now = { scene: next, report: report };
    if (FIXED[chosen]) { next = FIXED[chosen].scene; report = FIXED[chosen].report; } // `now` keeps the weather, for switching back
    root.dataset.scene = next; root.dataset.sky = BORROWS[next] || next;
    root.dataset.report = report;
    if (ready) document.dispatchEvent(new CustomEvent("sky", { detail: next }));
  }
  // A change of sky fades the whole page as one picture. Fading each part by itself let the stones lag
  // behind the sections, which can't fade. No support, or less motion wanted: it just changes.
  function turn(next, report) {
    if (now.scene === next && now.report === report) return;
    fade(now.scene !== next && !FIXED[chosen], next, report);
  }
  function fade(worth, next, report) {
    if (ready && worth && !document.hidden && document.startViewTransition && !matchMedia("(prefers-reduced-motion: reduce)").matches) document.startViewTransition(function () { set(next, report); });
    else set(next, report);
  }
  function show(c, now) { (ready ? turn : set)(scene(c, now), "This page is lit by the sky over the Giant's Causeway. " + words(c) + "."); }

  function kept() {
    try { var k = JSON.parse(sessionStorage.getItem(KEY)); return k && Date.now() - k.at < FRESH ? k : null; } catch (e) { return null; }
  }
  function look() {
    if (FIXED[chosen] || PREVIEW[asked]) return;
    var k = kept(); if (k) return show(k.c, Date.now());
    var stop = new AbortController(), timer = setTimeout(function () { stop.abort(); }, PATIENCE);
    fetch(FEED, { signal: stop.signal, referrerPolicy: "no-referrer", credentials: "omit" })
      .then(function (r) { if (!r.ok) throw new Error(r.status); return r.json(); })
      .then(function (d) {
        var c = d.current; if (typeof c.weather_code !== "number" || typeof c.temperature_2m !== "number") throw new Error("No reading");
        try { sessionStorage.setItem(KEY, JSON.stringify({ at: Date.now(), c: c })); } catch (e) {}
        show(c, Date.now());
      })
      .catch(function () { var dark = sun(Date.now()).up < -4; turn(dark ? "night" : "clear", "The weather at the Giant's Causeway isn't available just now, so this is a calm " + (dark ? "night" : "day") + "."); })
      .then(function () { clearTimeout(timer); });
  }

  var asked = (/[?&]sky=(\w+)/.exec(location.search) || [])[1], first = kept();
  if (PREVIEW[asked]) chosen = null; // a preview shows what was asked for, until the switch is used
  if (PREVIEW[asked]) set(asked, "This is a preview, not the real sky. " + PREVIEW[asked] + ".");
  else if (first) show(first.c, Date.now());
  else set(sun(Date.now()).up < -4 ? "night" : "clear", "Checking the sky over the Giant's Causeway…");

  document.addEventListener("DOMContentLoaded", function () {
    ready = true; set(now.scene, now.report);
    var inputs = document.querySelectorAll("#colours input");
    function mark() { inputs.forEach(function (i) { i.checked = i.value === (chosen || "auto"); }); }
    function choose(v) { chosen = FIXED[v] ? v : null; mark(); fade(true, now.scene, now.report); look(); }
    mark();
    inputs.forEach(function (i) { i.addEventListener("change", function () {
      try { if (i.value === "auto") localStorage.removeItem(CHOICE); else localStorage.setItem(CHOICE, i.value); } catch (e) {}
      choose(i.value);
    }); });
    addEventListener("storage", function (e) { if (e.key === CHOICE) choose(e.newValue); });
    widen();
    look();
    setInterval(function () { if (!document.hidden) look(); }, FRESH);
    document.addEventListener("visibilitychange", function () { if (!document.hidden) look(); });
  });
})();

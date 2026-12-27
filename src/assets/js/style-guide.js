/* The style guide. Fills in each value from the live stylesheet, so the page can't
   disagree with the site, and measures contrast rather than quoting it. */
(function () {
  var probe = document.createElement("i"); // lets the browser work out var() and color-mix() for us
  function colour(el, name) {
    el.append(probe); probe.style.color = name === "sky-250" ? Contrast.MUTED : "var(--" + name + ")";
    var c = getComputedStyle(probe).color; probe.remove(); return c;
  }
  function written(el, name) { return getComputedStyle(el).getPropertyValue("--" + name).trim(); }
  function round(r) { return (Math.floor(r * 10) / 10).toFixed(1) + ":1"; } // down, so nothing scrapes a pass

  function value(el, name) {
    var raw = written(el, name), see = /^#(.{6})(..)$/.exec(raw);
    if (name.indexOf("shadow") === 0) return raw;
    if (see) return "#" + see[1].toUpperCase() + " at " + Math.round(parseInt(see[2], 16) / 2.55) + "%";
    return Contrast.hex(colour(el, name)).toUpperCase();
  }
  function lowest(el, name, on) {
    var ink = Contrast.hex(colour(el, name));
    return round(Math.min.apply(null, on.map(function (b) { return Contrast.ratio(ink, Contrast.hex(colour(el, b))); })));
  }
  function put(dd, text, note) {
    dd.textContent = text;
    if (note) { var s = document.createElement("span"); s.textContent = note; dd.append(" ", s); }
  }

  document.querySelectorAll(".sw").forEach(function (sw) {
    var name = sw.dataset.token, on = sw.dataset.on;
    put(sw.closest("div").querySelector("dd"), value(sw, name), on && lowest(sw, name, on.split(" ")));
  });
  function now() { // what depends on the sky you're under
    document.querySelectorAll("[data-for]").forEach(function (d) { d.classList.toggle("now", d.dataset.for === document.documentElement.dataset.sky); });
    document.querySelectorAll(".strata dd").forEach(function (dd) {
      var li = dd.closest("li"), name = dd.dataset.token;
      put(dd, value(li, name), name !== "color-bg-section" && lowest(li, name, ["color-bg-section"]));
    });
  }
  document.addEventListener("sky", now); now();

  // Type: the range each size covers, and what it comes to in this window.
  var root = document.documentElement;
  document.querySelectorAll("[data-value]").forEach(function (p) {
    p.textContent = written(root, p.dataset.value).replace(/"/g, "").replace(/(^|[^\d])\./g, "$10.").replace(/,\s*/g, ", ");
  });
  function sizes() {
    document.querySelectorAll("[data-size]").forEach(function (s) {
      var range = /^clamp\((\d+)px,.*?,(\d+)px\)$/.exec(written(root, s.dataset.size).replace(/\s/g, ""));
      var here = Math.round(parseFloat(getComputedStyle(s.closest("li").querySelector(".say")).fontSize));
      s.textContent = range ? range[1] + " to " + range[2] + "px, " + here + "px here" : here + "px";
    });
  }
  addEventListener("resize", sizes); sizes();
})();

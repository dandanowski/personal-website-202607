/* Measuring colour, for the homepage panel and the style guide.
   Contrast.hex(any CSS colour) gives #rrggbb; Contrast.ratio(a, b) is WCAG's, from two of those.
   Contrast.MUTED is the worst sky muted text can sit on: 250px down the page. Muted text
   is dimmed to suit that, so it must not be used for words any higher. Nothing does: the homepage panel
   can sit higher, so its labels are a darker mix. */
(function () {
  var g = document.createElement("canvas").getContext("2d", { willReadFrequently: true });
  function hex(c) {
    g.fillStyle = c; g.fillRect(0, 0, 1, 1);
    return "#" + [].slice.call(g.getImageData(0, 0, 1, 1).data, 0, 3).map(function (n) { return (n < 16 ? "0" : "") + n.toString(16); }).join("");
  }
  function lum(h) {
    var n = parseInt(h.slice(1), 16);
    return [n >> 16, n >> 8 & 255, n & 255].reduce(function (s, c, i) { c /= 255; c = c <= .04045 ? c / 12.92 : Math.pow((c + .055) / 1.055, 2.4); return s + c * [.2126, .7152, .0722][i]; }, 0);
  }
  function ratio(a, b) { a = lum(a); b = lum(b); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); }
  window.Contrast = { hex: hex, ratio: ratio, MUTED: "color-mix(in srgb,var(--color-bg-page) 27.8%,var(--color-bg-sky))" }; // 250 of the 900px the sky takes to fade
})();

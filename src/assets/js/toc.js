/* Marks where you are in "On this page". Without it, the list is still a list of links. */
(function () {
  var links = [].slice.call(document.querySelectorAll(".toc a")), now = null, waiting = false;
  var places = links.map(function (a) { return document.getElementById(a.hash.slice(1)); });
  function mark() {
    waiting = false;
    var line = innerHeight / 4, at = -1, i, top; // a section counts as reached once its heading is a quarter of the way down
    for (i = 0; i < places.length; i++) {
      if (!places[i]) continue;
      top = places[i].getBoundingClientRect().top;
      if (top <= line) at = i;
      if (top >= 0 && top <= 40) break; // just jumped to, so it wins even if the next heading is close behind
    }
    var next = links[at] || null; // none of them, above the first section
    if (next === now) return;
    if (now) now.removeAttribute("aria-current");
    if (next) next.setAttribute("aria-current", "location");
    now = next;
  }
  function ask() { if (!waiting) { waiting = true; requestAnimationFrame(mark); } }
  addEventListener("scroll", ask, { passive: true }); addEventListener("resize", ask); addEventListener("load", ask); mark();
})();

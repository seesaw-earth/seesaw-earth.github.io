// Shows one language at a time. Choice: ?lang=zh / ?lang=en, then the saved choice, then the browser language.
(function () {
  var root = document.documentElement;
  root.classList.add("js");
  var q = new URLSearchParams(location.search).get("lang");
  var saved = null;
  try { saved = localStorage.getItem("primateflow-lang"); } catch (e) {}
  var nav = (navigator.languages && navigator.languages[0]) || navigator.language || "en";
  var lang = q === "zh" || q === "en" ? q : saved || (/^zh/i.test(nav) ? "zh" : "en");
  function apply(l) {
    root.setAttribute("data-lang", l);
    root.setAttribute("lang", l === "zh" ? "zh-Hans" : "en");
    var t = document.querySelector('meta[name="title-' + l + '"]');
    if (t) document.title = t.content;
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.setAttribute("aria-pressed", b.dataset.l === l ? "true" : "false");
    });
  }
  apply(lang);
  document.addEventListener("DOMContentLoaded", function () {
    apply(lang);
    document.querySelectorAll(".lang button").forEach(function (b) {
      b.addEventListener("click", function () {
        lang = b.dataset.l;
        try { localStorage.setItem("primateflow-lang", lang); } catch (e) {}
        apply(lang);
      });
    });
  });
})();

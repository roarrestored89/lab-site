// Filters the group index in the browser. No requests leave the page.
(function () {
  var data = (window.DC_INDEX || {}).rows || [];
  var q = document.getElementById("q");
  var d = document.getElementById("d");
  var out = document.getElementById("results");
  var count = document.getElementById("count");
  function norm(s) { return String(s).toLowerCase(); }
  function run() {
    var terms = norm(q.value).split(/\s+/).filter(Boolean);
    var dist = d.value;
    var hits = data.filter(function (e) {
      if (dist && e.d !== dist) return false;
      if (!terms.length) return dist !== "";
      var hay = norm(e.k + " " + e.kl + " " + e.f + " " + e.dl);
      return terms.every(function (t) { return hay.indexOf(t) !== -1; });
    });
    out.innerHTML = "";
    hits.slice(0, 200).forEach(function (e) {
      var li = document.createElement("li");
      var name = e.kl + (e.k !== "ALL" ? " (code " + e.k + ")" : "") + ", " + e.dl;
      if (e.shown) {
        var a = document.createElement("a");
        a.href = e.href;
        a.textContent = name;
        li.appendChild(a);
        var m = e.median_months === null ? "median not reached or not estimable"
          : "half ended within " + e.median_months + " months";
        li.appendChild(document.createTextNode(": " + e.n.toLocaleString() + " cases, " + m));
      } else {
        li.appendChild(document.createTextNode(name + (e.why === "subtraction"
          ? ": hidden so that a smaller hidden group cannot be worked out by subtraction. "
          : ": too few cases to show. ")));
        if (e.fallback) {
          var f = document.createElement("a");
          f.href = e.fallback;
          f.textContent = "Same case type, all districts";
          li.appendChild(f);
        }
      }
      out.appendChild(li);
    });
    count.textContent = (terms.length || dist) ? hits.length + " matches" +
      (hits.length > 200 ? ", first 200 shown" : "") : "";
  }
  q.addEventListener("input", run);
  d.addEventListener("change", run);
})();

document.addEventListener("DOMContentLoaded", function () {
  var delay = window.matchMedia("(prefers-reduced-motion: reduce)").matches ? 0 : 250;

  // ---- Salin nomor rekening ----
  var btn = document.getElementById("copyBtn");
  var number = document.getElementById("accNumber");
  btn.addEventListener("click", function () {
    var text = number.dataset.copy || number.textContent.trim();
    var done = function () {
      btn.classList.add("copied");
      btn.innerHTML = '<i class="bi bi-check2"></i> Tersalin';
      setTimeout(function () {
        btn.classList.remove("copied");
        btn.innerHTML = '<i class="bi bi-copy"></i> Salin';
      }, 1800);
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done);
    } else {
      var t = document.createElement("textarea");
      t.value = text; document.body.appendChild(t); t.select();
      document.execCommand("copy"); document.body.removeChild(t); done();
    }
  });

  document.querySelectorAll('a[href$=".html"]').forEach(function (link) {
    link.addEventListener("click", function (event) {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.button !== 0) return;
      event.preventDefault();
      if (window.UKMNavbar) window.UKMNavbar.close();
      document.body.classList.add("keluar");
      window.setTimeout(function () {
        window.location.href = link.href;
      }, delay);
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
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
});
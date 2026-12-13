// İletişim adresi tek yerde: değiştirmek için sadece bu satırı düzenle.
const EMAIL = "demirefkan33@gmail.com";

(function () {
  const root = document.documentElement;
  const saved = localStorage.getItem("gh-lang");
  const lang = saved || ((navigator.language || "tr").toLowerCase().startsWith("tr") ? "tr" : "en");
  setLang(lang);

  function setLang(l) {
    root.dataset.lang = l;
    root.lang = l;
    document.querySelectorAll(".lang").forEach((b) => {
      const label = b.querySelector(".lang-label");
      if (label) label.textContent = l === "tr" ? "EN" : "TR";
      b.setAttribute("aria-label", l === "tr" ? "Switch to English" : "Türkçeye geç");
    });
    const t = document.querySelector("meta[name='title-" + l + "']");
    if (t) document.title = t.content;
  }

  document.querySelectorAll(".lang").forEach((b) =>
    b.addEventListener("click", () => {
      const next = root.dataset.lang === "tr" ? "en" : "tr";
      localStorage.setItem("gh-lang", next);
      setLang(next);
    })
  );

  // E-posta adresini doldur
  const subject = encodeURIComponent("Gece Hasadı Destek");
  document.querySelectorAll("[data-email]").forEach((el) => {
    if (el.tagName === "A") el.href = "mailto:" + EMAIL + "?subject=" + subject;
    if (el.hasAttribute("data-email-text")) el.textContent = EMAIL;
  });

  // Adresi kopyala
  const toast = document.querySelector(".toast");
  document.querySelectorAll("[data-copy]").forEach((b) =>
    b.addEventListener("click", async () => {
      try { await navigator.clipboard.writeText(EMAIL); } catch (_) {}
      if (!toast) return;
      toast.textContent = root.dataset.lang === "tr" ? "Adres kopyalandı" : "Address copied";
      toast.classList.add("show");
      setTimeout(() => toast.classList.remove("show"), 1600);
    })
  );

  const y = document.querySelector("[data-year]");
  if (y) y.textContent = new Date().getFullYear();
})();

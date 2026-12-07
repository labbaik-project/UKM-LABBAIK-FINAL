"use strict";
const SITE = {
  org: {
    name: "UKM Labbaik",
    tagline: "Unit Kegiatan Mahasiswa",
    slogan: "Berkarya · Berkarakter · Berdampak",
    logo: "../halaman_utama/images/logo-labbaik.png",
  },

  nav: [
    { label: "Halaman Utama", href: "../halaman_utama/index.html" },
    { label: "Struktur Organisasi", href: "../halaman_struktur_organisasi/halaman_struktur_organisasi.html" },
    { label: "Keuangan", href: "../halaman_infaq/halaman_infaq.html" },
    { label: "Kompetisi", href: "../halaman_kompetisi/halaman_kompetisi.html" },
    { label: "Galeri", href: "../galeri/halaman_galeri(1).html" },
    { label: "Aspirasi", href: "halaman_aspirasi.html" },
  ],

  footer: {
    address: ["Jl. Mastrip PO BOX 164,", "Jember - Jawa Timur", "Indonesia"],
    socials: [
      { name: "Instagram", handle: "ukmlabbaik", href: "https://instagram.com/ukmlabbaik",
        icon: "../halaman_struktur_organsasi/assets/icon-instagram.svg", rgb: "225, 48, 108" },
      { name: "WhatsApp", handle: "083835371950", href: "https://wa.me/6283835371950",
        icon: "../halaman_struktur_organsasi/assets/icon-message-circle.svg", rgb: "37, 211, 102" },
      { name: "YouTube", handle: "UKM LABBAIK Official", href: "#",
        icon: "../halaman_struktur_organsasi/assets/icon-youtube.svg", rgb: "255, 0, 0" },
      { name: "Email", handle: "ukm.labaik@polije.ac.id", href: "mailto:ukm.labaik@polije.ac.id",
        icon: "../halaman_struktur_organsasi/assets/icon-mail.svg", rgb: "59, 130, 246" },
    ],
    credit: "Development by BaksoTech",
  },
};

document.addEventListener("error", (e) => {
  if (e.target && e.target.tagName === "IMG") e.target.style.visibility = "hidden";
}, true);

function h(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  for (const [key, value] of Object.entries(props)) {
    if (value == null || value === false) continue;
    if (key === "class") node.className = value;
    else if (key.startsWith("on")) node.addEventListener(key.slice(2), value);
    else node.setAttribute(key, value === true ? "" : value);
  }
  node.append(...children.flat().filter((c) => c != null));
  return node;
}

function Header(active) {
  const { org, nav } = SITE;

  const links = nav.map((item) => {
    const isActive = item.label === active;
    return h("li", {}, h("a", {
      class: "nav__link" + (isActive ? " is-active" : ""),
      href: item.href,
      "aria-current": isActive ? "page" : null,
    }, item.label));
  });

  return h("header", { class: "site-header" },
    h("a", { class: "brand", href: nav[0].href },
      h("span", { class: "brand__mark" }, h("img", { src: org.logo, alt: "" })),
      h("span", { class: "brand__text" },
        h("span", { class: "brand__name" }, "UKM Labbaik"),
        h("span", { class: "brand__tag" }, org.tagline))),
    h("nav", { class: "nav", "aria-label": "Navigasi utama" },
      h("span", { class: "nav__bar", "aria-hidden": "true" }),
      h("ul", { class: "nav__list" }, links)));
}

function Hero(title, subtitle) {
  return h("section", { class: "hero" }, h("h1", {}, title), h("p", {}, subtitle));
}

function Footer(active) {
  const { org, nav } = SITE;
  const activeNav = active;
  const f = SITE.footer;

  const address = h("address", {});
  f.address.forEach((line, i) => {
    if (i) address.append(h("br"));
    address.append(line);
  });

  const socials = f.socials.map((s) => h("li", {},
    h("a", {
      class: "social", href: s.href,
      target: s.href.startsWith("http") ? "_blank" : null,
      rel: s.href.startsWith("http") ? "noopener noreferrer" : null,
    },
      h("span", {
        class: "social__icon",
        style: `--brand-bg: rgba(${s.rgb}, .1); --brand-border: rgba(${s.rgb}, .2)`,
      }, h("img", { src: s.icon, alt: "" })),
      h("span", { class: "social__text" },
        h("span", { class: "social__name" }, s.name),
        h("span", { class: "social__handle" }, s.handle)))));

  return h("footer", { class: "footer" },
    h("div", { class: "footer__content" },
      h("div", { class: "footer__brand" },
        h("div", { class: "footer__logo" },
          h("span", { class: "footer__mark" }, h("img", { src: org.logo, alt: "" })),
          h("div", {},
            h("div", { class: "footer__name" }, org.name),
            h("div", { class: "footer__slogan" }, org.slogan))),
        h("div", { class: "footer__address" },
          h("div", { class: "footer__address-label" },
            h("img", { src: "assets/icon-map-pin.svg", alt: "" }), "Alamat"),
          address)),
      h("div", {},
        h("h2", { class: "footer__heading" }, "Navigasi"),
        h("ul", { class: "footer__links" }, nav.map((item) => h("li", {},
          h("a", { href: item.href, "aria-current": item.label === activeNav ? "page" : null }, item.label))))),
      h("div", {},
        h("h2", { class: "footer__heading" }, "Ikuti Kami"),
        h("ul", { class: "socials" }, socials))),
    h("div", { class: "footer__bottom" },
      h("p", { style: "margin:0" }, "© Copyright ", h("strong", {}, org.name), "."),
      h("p", { style: "margin:0" }, f.credit)));
}

function mountPage({ active, hero, content }) {
  document.getElementById("app").replaceChildren(
    Header(active),
    Hero(hero.title, hero.subtitle),
    content,
    Footer(active),
  );
}
const PAGE = {
  hero: {
    title: "ASPIRASI",
    subtitle: "Sampaikan gagasan, saran, atau pertanyaanmu untuk UKM Labbaik yang lebih baik dan berdampak.",
  },
  form: {
    title: "Ingin Menyampaikan?",
    subtitle: "Bagikan aspirasi, saran, atau pertanyaanmu untuk UKM Labbaik.",
    categoryPlaceholder: "Pilih kategori",
    categories: ["Acara", "Anggota UKM", "Fasilitas Masjid", "Kompetisi", "Lainnya"],
    messageLabel: "Apa yang kamu pikirkan?",
    messagePlaceholder: "Apa yang kamu pikirkan?...",
    helper: {
      label: "Pilihan kategori:",
      text: "Fasilitas Masjid, Kompetisi, Anggota UKM, Kegiatan, Dll...",
    },
    emailPlaceholder: "...@gmail.com",
    submitLabel: "Kirim Aspirasi",
  },
  popup: {
    text: "Terimakasih sudah memberikan pendapatmu",
    autoCloseMs: 3500,
    icons: [
      { src: "assets/popup/growth.svg",        l: 13.85, t: 14.01, w: 2.62, h: 7.0,   delay: 0 },
      { src: "assets/popup/leadership.svg",    l: 44.85, t: 13.86, w: 2.78, h: 10.84, delay: 0.6 },
      { src: "assets/popup/collaboration.svg", l: 70.99, t: 8.56,  w: 2.63, h: 5.34,  delay: 1.2 },
      { src: "assets/popup/inclusion.svg",     l: 93.29, t: 31.13, w: 2.63, h: 6.12,  delay: 1.8 },
      { src: "assets/popup/faith.svg",         l: 12.71, t: 50,    w: 3.01, h: 10.84, delay: 2.4 },
      { src: "assets/popup/guidance.svg",      l: 68.9,  t: 81.93, w: 3.09, h: 10.35, delay: 3.0 },
      { src: "assets/popup/message.svg",       l: 36.15, t: 78.6,  w: 2.63, h: 7.0,   delay: 3.6 },
    ],
  },
  submitUrl: "",
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function Field({ label, id, control, className = "" }) {
  const error = h("p", { class: "error", id: id + "-error", role: "alert" });
  const el = h("div", { class: "field " + className },
    h("label", { class: "label", for: id }, label), control, error);
  return {
    el,
    setError(msg) {
      el.classList.toggle("is-invalid", Boolean(msg));
      error.textContent = msg || "";
    },
  };
}

function Select({ id, options, placeholder, onChange }) {
  let value = "";
  let active = -1;

  const valueEl = h("span", { class: "select__value" }, placeholder);
  const btn = h("button", {
    class: "select__btn", type: "button", id,
    "aria-haspopup": "listbox", "aria-expanded": "false", "aria-controls": id + "-list",
  }, valueEl, h("span", { class: "select__chevron", "aria-hidden": "true" }));
  const items = options.map((text, i) =>
    h("li", { class: "select__opt", role: "option", id: `${id}-opt-${i}`, "aria-selected": "false" }, text));
  const list = h("ul", { class: "select__list", id: id + "-list", role: "listbox", hidden: true }, items);
  const root = h("div", { class: "select" }, btn, list);

  const isOpen = () => !list.hidden;

  function highlight(i) {
    active = i;
    items.forEach((li, k) => li.classList.toggle("is-active", k === i));
    if (i >= 0) btn.setAttribute("aria-activedescendant", items[i].id);
    else btn.removeAttribute("aria-activedescendant");
  }

  function setOpen(open) {
    list.hidden = !open;
    root.classList.toggle("is-open", open);
    btn.setAttribute("aria-expanded", String(open));
    highlight(open ? Math.max(options.indexOf(value), 0) : -1);
  }

  function choose(i) {
    value = options[i];
    valueEl.textContent = value;
    items.forEach((li, k) => li.setAttribute("aria-selected", String(k === i)));
    setOpen(false);
    if (onChange) onChange(value);
  }

  btn.addEventListener("click", () => setOpen(!isOpen()));
  items.forEach((li, i) => li.addEventListener("click", () => { choose(i); btn.focus(); }));
  btn.addEventListener("keydown", (e) => {
    if (e.key === "ArrowDown" || e.key === "ArrowUp") {
      e.preventDefault();
      if (!isOpen()) { setOpen(true); return; }
      const step = e.key === "ArrowDown" ? 1 : -1;
      highlight((active + step + options.length) % options.length);
    } else if ((e.key === "Enter" || e.key === " ") && isOpen() && active >= 0) {
      e.preventDefault();
      choose(active);
    } else if (e.key === "Escape" && isOpen()) {
      e.preventDefault();
      setOpen(false);
    } else if (e.key === "Tab") {
      setOpen(false);
    }
  });
  document.addEventListener("click", (e) => { if (!root.contains(e.target)) setOpen(false); });

  return {
    el: root,
    get value() { return value; },
    reset() {
      value = "";
      valueEl.textContent = placeholder;
      items.forEach((li) => li.setAttribute("aria-selected", "false"));
      setOpen(false);
    },
  };
}

function Popup() {
  const p = PAGE.popup;
  const icons = p.icons.map((ic) => h("img", {
    class: "popup__icon", src: ic.src, alt: "",
    style: `left:${ic.l}%;top:${ic.t}%;width:${ic.w}%;height:${ic.h}%;animation-delay:${ic.delay}s`,
  }));
  const overlay = h("div", { class: "overlay", role: "status", "aria-live": "polite", "aria-hidden": "true" },
    h("div", { class: "popup" },
      h("div", { class: "popup__card" }, h("p", { class: "popup__text" }, p.text)),
      icons));

  let timer;
  const close = () => {
    clearTimeout(timer);
    overlay.classList.remove("is-open");
    overlay.setAttribute("aria-hidden", "true");
  };
  overlay.addEventListener("click", close);
  document.addEventListener("keydown", (e) => { if (e.key === "Escape") close(); });

  return {
    el: overlay,
    open() {
      overlay.classList.add("is-open");
      overlay.setAttribute("aria-hidden", "false");
      clearTimeout(timer);
      timer = setTimeout(close, p.autoCloseMs);
    },
  };
}

async function sendAspirasi(data) {
  if (!PAGE.submitUrl) {
    console.info("Mode contoh (submitUrl kosong). Data yang akan dikirim:", data);
    await new Promise((resolve) => setTimeout(resolve, 600));
    return;
  }
  const res = await fetch(PAGE.submitUrl, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(data),
  });
  if (!res.ok) throw new Error("HTTP " + res.status);
}

function AspirasiPage() {
  const f = PAGE.form;
  const popup = Popup();

  const select = Select({
    id: "kategori", options: f.categories, placeholder: f.categoryPlaceholder,
    onChange: () => categoryField.setError(""),
  });
  const categoryField = Field({ label: "Kategori", id: "kategori", control: select.el, className: "field--lead" });

  const message = h("textarea", {
    class: "control", id: "pesan", placeholder: f.messagePlaceholder, rows: "6", maxlength: "2000",
  });
  const messageField = Field({ label: f.messageLabel, id: "pesan", control: message });
  message.addEventListener("input", () => messageField.setError(""));

  const helper = h("div", { class: "helper" },
    h("p", { class: "helper__label" }, f.helper.label),
    h("p", { class: "helper__text" }, f.helper.text));

  const email = h("input", {
    class: "control", id: "email", type: "email", placeholder: f.emailPlaceholder, autocomplete: "email",
  });
  const emailField = Field({ label: "Email", id: "email", control: email });
  emailField.el.hidden = true;
  email.addEventListener("input", () => emailField.setError(""));

  const radio = (value, label, checked) => h("label", { class: "radio" },
    h("input", { type: "radio", name: "identity", value, checked }), h("span", {}, label));
  const identity = h("div", { class: "identity", role: "radiogroup", "aria-labelledby": "identity-label" },
    h("span", { class: "label", id: "identity-label" }, "Identitas"),
    h("div", { class: "radios" }, radio("anonim", "Anonim", true), radio("identitas", "Dengan identitas", false)),
    emailField.el);

  const submit = h("button", { class: "submit", type: "submit" }, f.submitLabel);
  const status = h("p", { class: "form__status", role: "alert" });

  const form = h("form", { class: "form", novalidate: true },
    h("div", { class: "fields" }, categoryField.el, messageField.el, helper),
    identity, submit, status);

  const isAnonymous = () => form.elements.identity.value === "anonim";

  form.addEventListener("change", (e) => {
    if (e.target.name !== "identity") return;
    emailField.el.hidden = isAnonymous();
    emailField.setError("");
    if (!isAnonymous()) email.focus();
  });

  function resetForm() {
    form.reset();
    select.reset();
    [categoryField, messageField, emailField].forEach((x) => x.setError(""));
    emailField.el.hidden = true;
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    status.textContent = "";

    const anonymous = isAnonymous();
    const data = {
      category: select.value,
      message: message.value.trim(),
      anonymous,
      email: anonymous ? null : email.value.trim(),
    };

    const errors = {};
    if (!data.category) errors.category = "Pilih kategori terlebih dahulu.";
    if (!data.message) errors.message = "Tuliskan pesanmu terlebih dahulu.";
    if (!anonymous && !EMAIL_RE.test(data.email)) errors.email = "Masukkan alamat email yang valid.";

    categoryField.setError(errors.category);
    messageField.setError(errors.message);
    emailField.setError(errors.email);

    const firstInvalid = errors.category ? "kategori" : errors.message ? "pesan" : errors.email ? "email" : null;
    if (firstInvalid) { document.getElementById(firstInvalid).focus(); return; }

    submit.disabled = true;
    submit.textContent = "Mengirim...";
    try {
      await sendAspirasi({ ...data, submittedAt: new Date().toISOString() });
      resetForm();
      popup.open();
    } catch (err) {
      status.textContent = "Aspirasi belum terkirim. Coba lagi beberapa saat lagi.";
    } finally {
      submit.disabled = false;
      submit.textContent = f.submitLabel;
    }
  });

  const card = h("div", { class: "form-card" },
    h("div", {}, h("h2", { class: "form-card__title" }, f.title), h("p", { class: "form-card__sub" }, f.subtitle)),
    form);

  return { content: h("main", { class: "aspirasi" }, card), popup };
}

function start() {
  const page = AspirasiPage();
  mountPage({ active: "Aspirasi", hero: PAGE.hero, content: page.content });
  document.body.append(page.popup.el); // pop-up berada di luar #app agar menutupi seluruh layar
}

if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", start);
else start();

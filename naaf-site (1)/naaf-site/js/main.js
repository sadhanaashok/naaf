/* ===== EDIT THESE: your real contact details (used on every page) ===== */
const WA  = "919940820120";             // WhatsApp number: country code first, digits only
const EM  = "info.narayanaagrofoods@gmail.com";   // email that receives enquiries
const PH1 = "+91 81223 42211";     // office phone (display text)
const PH2 = "+91 99408 20120";          // mobile / WhatsApp (display text)
/* Optional: paste a Formspree form URL (https://formspree.io/f/xxxx) to get enquiries
   emailed automatically with no action from the visitor. Leave "" to use Gmail/email app. */
const FORM_ENDPOINT = "";
/* ====================================================================== */

const enc = encodeURIComponent;
const mobile = /Android|iPhone|iPad|iPod/i.test(navigator.userAgent);
const gmail  = (s, b) => "https://mail.google.com/mail/?view=cm&fs=1&to=" + enc(EM) + "&su=" + enc(s) + "&body=" + enc(b || "");
const mailto = (s, b) => "mailto:" + EM + "?subject=" + enc(s) + "&body=" + enc(b || "");
// Phones open the email app; computers open Gmail in a new tab (works without a mail app installed).
const mailURL = (s, b) => (mobile ? mailto(s, b) : gmail(s, b));
const waLink = "https://wa.me/" + WA + "?text=" + enc("Hello, I’d like to enquire about your products.");

document.querySelectorAll("[data-fill]").forEach(e => {
  e.textContent = { em: EM, ph1: PH1, ph2: PH2 }[e.dataset.fill];
});
document.querySelectorAll("[data-wa]").forEach(a => {
  a.href = waLink; a.target = "_blank"; a.rel = "noopener";
});
document.querySelectorAll("[data-mail]").forEach(a => {
  a.href = mailURL(a.dataset.mail);
  if (!mobile) { a.target = "_blank"; a.rel = "noopener"; }
});

// Product filter tabs
const tabs = document.querySelectorAll("#tabs button");
tabs.forEach(b => b.addEventListener("click", () => {
  tabs.forEach(x => x.classList.remove("on"));
  b.classList.add("on");
  document.querySelectorAll("#pg .card").forEach(c => {
    c.style.display = !b.dataset.c || c.dataset.c === b.dataset.c ? "" : "none";
  });
}));

// Enquiry forms
document.querySelectorAll("form.enq").forEach(f => f.addEventListener("submit", async e => {
  e.preventDefault();
  const d = Object.fromEntries(new FormData(f));
  const subject = "Enquiry from " + d.name + " – " + d.company;
  const body = "New website enquiry\n\nName: " + d.name + "\nCompany: " + d.company + "\nEmail: " + d.email +
    "\nPhone: " + d.phone + "\nProduct: " + d.product + "\nQuantity: " + (d.qty || "-") + "\n\nDetails:\n" + (d.msg || "-");
  const o = f.querySelector(".ok");
  o.style.display = "block";

  if (FORM_ENDPOINT) {
    try {
      const r = await fetch(FORM_ENDPOINT, {
        method: "POST",
        headers: { "Content-Type": "application/json", Accept: "application/json" },
        body: JSON.stringify({ ...d, _subject: subject })
      });
      if (r.ok) { o.textContent = "Thank you! Your enquiry has been sent. Our team will contact you shortly."; f.reset(); return; }
    } catch (x) { /* fall through to the email options below */ }
  }

  // Fallback: open an email draft and show manual options
  window.open(mailURL(subject, body), mobile ? "_self" : "_blank");
  o.textContent = "Your email draft should have opened. Didn’t work? Use: ";
  const add = (txt, href, newTab) => {
    const a = document.createElement("a");
    a.textContent = txt; a.href = href; a.style.fontWeight = "600"; a.style.marginRight = "12px";
    if (newTab) { a.target = "_blank"; a.rel = "noopener"; }
    o.appendChild(a);
  };
  add("Open in Gmail", gmail(subject, body), true);
  add("Open in email app", mailto(subject, body), false);
  const c = document.createElement("a");
  c.textContent = "Copy details"; c.href = "#"; c.style.fontWeight = "600";
  c.onclick = ev => { ev.preventDefault(); navigator.clipboard.writeText("To: " + EM + "\nSubject: " + subject + "\n\n" + body).then(() => c.textContent = "Copied ✓"); };
  o.appendChild(c);
}));

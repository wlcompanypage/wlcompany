/* =========================================================
   WL COMPANY — Landing Page Scripts
========================================================= */

/* -----------------------------------------------------
   1. CONFIGURACIÓN — EDITA AQUÍ TU NÚMERO DE WHATSAPP
   Formato: código de país + número, SIN signos ni espacios.
   Ejemplo para +1 (829) 432-9384 -> "18294329384"
----------------------------------------------------- */
const WHATSAPP_NUMBER = "18294329384"; // <-- tu número principal de WhatsApp
const WHATSAPP_NUMBER_2 = "12674088233"; // segundo número (sección de contacto)

const DEFAULT_MESSAGE =
  "Hola WL Company 👋, quiero información sobre sus servicios de páginas web.";

/* Construye un link de WhatsApp con mensaje precargado */
function buildWhatsAppLink(number, message){
  const encoded = encodeURIComponent(message);
  return `https://wa.me/${number}?text=${encoded}`;
}

/* -----------------------------------------------------
   2. Asignar links de WhatsApp a todos los botones/íconos
----------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {

  const defaultLink = buildWhatsAppLink(WHATSAPP_NUMBER, DEFAULT_MESSAGE);

  const heroBtn = document.getElementById("hero-whatsapp");
  const bannerBtn = document.getElementById("banner-whatsapp");
  const floatBtn = document.getElementById("float-whatsapp");
  const footerBtn = document.getElementById("footer-whatsapp");
  const contactBtn1 = document.getElementById("contact-whatsapp-1");
  const contactBtn2 = document.getElementById("contact-whatsapp-2");

  if (heroBtn) heroBtn.href = defaultLink;
  if (bannerBtn) bannerBtn.href = defaultLink;
  if (floatBtn) floatBtn.href = defaultLink;
  if (footerBtn) footerBtn.href = defaultLink;
  if (contactBtn1) contactBtn1.href = buildWhatsAppLink(WHATSAPP_NUMBER, DEFAULT_MESSAGE);
  if (contactBtn2) contactBtn2.href = buildWhatsAppLink(WHATSAPP_NUMBER_2, DEFAULT_MESSAGE);

  /* -----------------------------------------------------
     3. Botones "Solicitar servicio" dentro de cada tarjeta
  ----------------------------------------------------- */
  document.querySelectorAll(".service-cta").forEach(btn => {
    btn.addEventListener("click", () => {
      const service = btn.getAttribute("data-service") || "este servicio";
      const message = `Hola WL Company 👋, estoy interesado/a en el servicio de "${service}". ¿Podrían darme más información?`;
      window.open(buildWhatsAppLink(WHATSAPP_NUMBER, message), "_blank", "noopener");
    });
  });

  /* -----------------------------------------------------
     4. Formulario de contacto -> envía todo a WhatsApp
  ----------------------------------------------------- */
  const form = document.getElementById("contact-form");
  if (form){
    form.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("cf-name").value.trim();
      const service = document.getElementById("cf-service").value;
      const message = document.getElementById("cf-message").value.trim();

      let text = `Hola WL Company 👋, mi nombre es ${name}.`;
      text += ` Estoy interesado/a en: ${service}.`;
      if (message) text += ` Detalles: ${message}`;

      window.open(buildWhatsAppLink(WHATSAPP_NUMBER, text), "_blank", "noopener");
      form.reset();
    });
  }

  /* -----------------------------------------------------
     5. Menú móvil
  ----------------------------------------------------- */
  const navToggle = document.getElementById("nav-toggle");
  const mainNav = document.getElementById("main-nav");
  if (navToggle && mainNav){
    navToggle.addEventListener("click", () => {
      const isOpen = mainNav.classList.toggle("is-open");
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });
  }

  /* -----------------------------------------------------
     6. Año automático en el footer
  ----------------------------------------------------- */
  const yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* -----------------------------------------------------
     7. Animación de aparición al hacer scroll
  ----------------------------------------------------- */
  const revealEls = document.querySelectorAll(".reveal");
  if ("IntersectionObserver" in window){
    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting){
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15 });

    revealEls.forEach(el => observer.observe(el));
  } else {
    revealEls.forEach(el => el.classList.add("is-visible"));
  }

});
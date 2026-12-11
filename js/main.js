/* =========================================================
   Portafolio profesional · Interacciones
   - Menú móvil
   - Modales de proyectos (<dialog>)
   - Validación del formulario de contacto
   ========================================================= */

// Correo al que llegarán los mensajes del formulario (cámbialo por el tuyo)
const CONTACT_EMAIL = "hernandezazai847@gmail.com";

/* ---------- Menú móvil ---------- */
const toggle = document.querySelector(".nav__toggle");
const menu = document.getElementById("nav-menu");

function setMenu(open) {
  toggle.setAttribute("aria-expanded", String(open));
  toggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
  menu.classList.toggle("is-open", open);
}

toggle.addEventListener("click", () => {
  setMenu(toggle.getAttribute("aria-expanded") !== "true");
});

menu.querySelectorAll("a").forEach((link) =>
  link.addEventListener("click", () => setMenu(false))
);

/* ---------- Modales ---------- */
document.querySelectorAll("[data-modal]").forEach((btn) => {
  btn.addEventListener("click", () => {
    const dialog = document.getElementById(btn.dataset.modal);
    if (dialog) dialog.showModal();
  });
});

document.querySelectorAll("dialog.modal").forEach((dialog) => {
  dialog.querySelector(".modal__close").addEventListener("click", () => dialog.close());
  // Cerrar al hacer clic fuera del contenido
  dialog.addEventListener("click", (e) => {
    if (e.target === dialog) dialog.close();
  });
});

/* ---------- Validación del formulario ---------- */
const form = document.getElementById("contact-form");
const statusEl = document.getElementById("form-status");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const rules = {
  name: (v) => (v.trim().length >= 3 ? "" : "Escribe tu nombre (mínimo 3 caracteres)."),
  email: (v) => (EMAIL_RE.test(v.trim()) ? "" : "Introduce un correo electrónico válido."),
  message: (v) => (v.trim().length >= 10 ? "" : "El mensaje debe tener al menos 10 caracteres."),
};

function validateField(field) {
  const error = rules[field.name](field.value);
  const errorEl = document.getElementById(`${field.name}-error`);
  errorEl.textContent = error;
  field.classList.toggle("is-invalid", Boolean(error));
  field.setAttribute("aria-invalid", String(Boolean(error)));
  return !error;
}

Object.keys(rules).forEach((name) => {
  const field = form.elements[name];
  field.addEventListener("blur", () => validateField(field));
  field.addEventListener("input", () => {
    if (field.classList.contains("is-invalid")) validateField(field);
  });
});

form.addEventListener("submit", (e) => {
  e.preventDefault();
  statusEl.textContent = "";

  const fields = Object.keys(rules).map((n) => form.elements[n]);
  const results = fields.map(validateField);
  const firstInvalid = fields[results.indexOf(false)];

  if (firstInvalid) {
    firstInvalid.focus();
    return;
  }

  // Sin backend: se abre el cliente de correo con el mensaje prellenado.
  const { name, email, message } = form.elements;
  const subject = encodeURIComponent(`Contacto desde portafolio: ${name.value.trim()}`);
  const body = encodeURIComponent(`${message.value.trim()}\n\n— ${name.value.trim()} (${email.value.trim()})`);
  window.location.href = `mailto:${CONTACT_EMAIL}?subject=${subject}&body=${body}`;

  statusEl.textContent = "¡Gracias! Se abrió tu cliente de correo para enviar el mensaje.";
  form.reset();
});

/* ---------- Año del footer ---------- */
document.getElementById("year").textContent = new Date().getFullYear();

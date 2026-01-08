// ====== TurnosFácil (WCAG 2.2) - Validaciones accesibles ======

function setText(id, text) {
  const el = document.getElementById(id);
  if (!el) return;
  el.textContent = text;
}

function markInvalid(input, isInvalid) {
  if (!input) return;
  input.setAttribute("aria-invalid", isInvalid ? "true" : "false");
}

// ===================== LOGIN =====================
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");
  if (!form) return; // Solo corre en login.html

  const correo = document.getElementById("correo");
  const clave = document.getElementById("clave");
  const msg = document.getElementById("formMsg");

  form.addEventListener("submit", (e) => {
    e.preventDefault();

    // Limpieza
    setText("correoError", "");
    setText("claveError", "");
    if (msg) msg.textContent = "";
    markInvalid(correo, false);
    markInvalid(clave, false);

    let ok = true;

    // Validación correo
    const correoVal = (correo.value || "").trim();
    const correoRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!correoVal) {
      ok = false;
      setText("correoError", "Escribe tu correo.");
      markInvalid(correo, true);
    } else if (!correoRegex.test(correoVal)) {
      ok = false;
      setText("correoError", "El correo no tiene un formato válido.");
      markInvalid(correo, true);
    }

    // Validación clave
    const claveVal = (clave.value || "").trim();
    if (!claveVal) {
      ok = false;
      setText("claveError", "Escribe tu contraseña.");
      markInvalid(clave, true);
    } else if (claveVal.length < 6) {
      ok = false;
      setText("claveError", "La contraseña debe tener al menos 6 caracteres.");
      markInvalid(clave, true);
    }

    if (!ok) {
      if (msg) msg.textContent = "Revisa los campos marcados. Hay errores por corregir.";
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    if (msg) msg.textContent = "Ingreso correcto. Redirigiendo al panel de turnos...";
    setTimeout(() => {
      window.location.href = "./dashboard.html";
    }, 800);
  });
});

// ===================== DASHBOARD (RESERVA) =====================
document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("turnoForm");
  if (!form) return; // Solo corre en dashboard.html

  const esp = document.getElementById("especialidad");
  const fecha = document.getElementById("fecha");
  const hora = document.getElementById("hora");

  const msg = document.getElementById("turnoMsg");
  const confirmBox = document.getElementById("confirmBox");
  const confirmText = document.getElementById("confirmText");

  // ✅ PASO 6.4: bloquear fechas pasadas (min = hoy)
  const today = new Date();
  const yyyy = today.getFullYear();
  const mm = String(today.getMonth() + 1).padStart(2, "0");
  const dd = String(today.getDate()).padStart(2, "0");
  const minDate = `${yyyy}-${mm}-${dd}`;
  fecha.min = minDate;

  function setErr(id, text) {
    const el = document.getElementById(id);
    if (el) el.textContent = text;
  }

  function clearErrors() {
    setErr("espError", "");
    setErr("fechaError", "");
    setErr("horaError", "");
    if (msg) msg.textContent = "";

    [esp, fecha, hora].forEach((i) => i && i.setAttribute("aria-invalid", "false"));
  }

  function invalid(input, id, text) {
    setErr(id, text);
    input.setAttribute("aria-invalid", "true");
  }

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    clearErrors();

    let ok = true;

    // Especialidad
    if (!esp.value) {
      ok = false;
      invalid(esp, "espError", "Selecciona una especialidad.");
    }

    // Fecha (✅ incluye bloqueo de pasado)
    if (!fecha.value) {
      ok = false;
      invalid(fecha, "fechaError", "Selecciona una fecha.");
    } else if (fecha.value < fecha.min) {
      ok = false;
      invalid(fecha, "fechaError", "No puedes elegir una fecha anterior a hoy.");
    }

    // Hora
    if (!hora.value) {
      ok = false;
      invalid(hora, "horaError", "Selecciona una hora.");
    }

    if (!ok) {
      if (msg) msg.textContent = "Faltan datos. Revisa los campos marcados.";
      const firstInvalid = form.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      return;
    }

    // Confirmación simulada
    const resumen = `Especialidad: ${esp.value} | Fecha: ${fecha.value} | Hora: ${hora.value}`;
    if (msg) msg.textContent = "Turno registrado correctamente.";

    if (confirmText) confirmText.textContent = `Tu turno fue agendado. ${resumen}`;
    if (confirmBox) confirmBox.hidden = false;

    form.style.display = "none";
    confirmBox.scrollIntoView({ behavior: "smooth" });
  });
});

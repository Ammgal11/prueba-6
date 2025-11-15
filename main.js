// ======================================================
// 1. MENSAJE GLOBAL
// ======================================================
console.log("JS funcionando correctamente en todas las páginas ✔");


// ======================================================
// 2. BOTÓN DEL HERO (solo en index.html si existe)
// ======================================================
const botonHero = document.querySelector(".hero .btn");

if (botonHero) {
  console.log("Botón del hero detectado ✔");

  botonHero.addEventListener("click", () => {
    console.log("Alguien hizo clic en Contáctame ✨");
  });
}


// ======================================================
// 3. VALIDACIÓN DEL FORMULARIO DE CONTACTO
// ======================================================
const form = document.querySelector(".form-contacto");

if (form) {
  console.log("Formulario detectado ✔");

  const mensajeForm = document.getElementById("form-mensaje");

  form.addEventListener("submit", function (event) {
    // Siempre frenamos primero para validar
    event.preventDefault();

    // Limpiar mensajes previos
    if (mensajeForm) {
      mensajeForm.textContent = "";
      mensajeForm.classList.remove("form-mensaje--error", "form-mensaje--ok");
    }

    // Quitar errores antiguos
    const campos = form.querySelectorAll(".campo");
    campos.forEach(campo => campo.classList.remove("error"));

    // Obtener inputs
    const nombreInput = form.querySelector("#nombre");
    const emailInput = form.querySelector("#email");
    const mensajeInput = form.querySelector("#mensaje");

    const nombre = nombreInput.value.trim();
    const email = emailInput.value.trim();
    const mensaje = mensajeInput.value.trim();

    let hayError = false;

    // Validar nombre
    if (!nombre) {
      marcarError(nombreInput);
      hayError = true;
    }

    // Validar email básico
    if (!email || !email.includes("@") || !email.includes(".")) {
      marcarError(emailInput);
      hayError = true;
    }

    // Validar mensaje
    if (!mensaje) {
      marcarError(mensajeInput);
      hayError = true;
    }

    if (hayError) {
      if (mensajeForm) {
        mensajeForm.textContent = "Por favor, revisa los campos marcados en rojo.";
        mensajeForm.classList.add("form-mensaje--error");
      }
      console.log("Errores detectados ❌");
      return; // NO se envía
    }

    // Si no hay errores:
    if (mensajeForm) {
      mensajeForm.textContent = "Enviando tu mensaje… ¡gracias por confiar en mí! ✨";
      mensajeForm.classList.add("form-mensaje--ok");
    }
    console.log("Formulario válido y enviándose ✔");

    // Ahora sí enviamos de verdad a Formspree
    form.submit();
  });
}

// Función auxiliar para marcar error
function marcarError(input) {
  const campo = input.closest(".campo");
  if (campo) {
    campo.classList.add("error");
    console.log(`Error en campo: ${input.id}`);
  }
}


// ======================================================
// 4. SCROLL REVEAL (animar secciones al hacer scroll)
// ======================================================
const elementosReveal = document.querySelectorAll(".reveal");

function checkReveal() {
  const alturaVentana = window.innerHeight;

  elementosReveal.forEach(elemento => {
    const rect = elemento.getBoundingClientRect();
    const distanciaAlTop = rect.top;

    if (distanciaAlTop < alturaVentana - 80) {
      elemento.classList.add("visible");
    }
  });
}

if (elementosReveal.length > 0) {
  window.addEventListener("scroll", checkReveal);
  window.addEventListener("load", checkReveal);
}


// ======================================================
// 5. MENÚ HAMBURGUESA PARA MÓVIL
// ======================================================
const nav = document.querySelector("nav");
const botonMenu = document.querySelector(".menu-toggle");
const enlacesMenu = document.querySelectorAll(".menu a");

if (nav && botonMenu) {
  botonMenu.addEventListener("click", () => {
    nav.classList.toggle("menu-abierto");
  });

  // Cerrar menú al hacer clic en un enlace
  enlacesMenu.forEach(enlace => {
    enlace.addEventListener("click", () => {
      nav.classList.remove("menu-abierto");
    });
  });
}

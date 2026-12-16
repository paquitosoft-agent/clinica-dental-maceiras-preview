/* Clínica Dental Maceiras — prototipo: interacción mínima sin backend */
(function () {
  "use strict";

  /* ── Navegación móvil ── */
  var navToggle = document.getElementById("navToggle");
  var siteNav = document.getElementById("siteNav");

  if (navToggle && siteNav) {
    navToggle.addEventListener("click", function () {
      var open = siteNav.classList.toggle("open");
      navToggle.setAttribute("aria-expanded", open ? "true" : "false");
      document.body.classList.toggle("nav-open", open);
    });

    // Cerrar el menú al pulsar un enlace
    siteNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        siteNav.classList.remove("open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.classList.remove("nav-open");
      }
    });
  }

  /* ── Formulario → WhatsApp (cero backend) ── */
  var form = document.getElementById("contactForm");
  if (form) {
    var summary = form.querySelector(".form-error-summary");

    // Teléfono español: opcional prefijo +34, 9 dígitos empezando por 6/7/8/9
    var PHONE_RE = /^(\+34|34)?[6789]\d{8}$/;

    function setInvalid(row, hasError) {
      row.classList.toggle("invalid", hasError);
    }

    function validate() {
      var errors = [];
      var name = form.querySelector("#fNombre");
      var phone = form.querySelector("#fTelefono");
      var nameRow = name.closest(".form-row");
      var phoneRow = phone.closest(".form-row");

      setInvalid(nameRow, false);
      setInvalid(phoneRow, false);

      if (name.value.trim().length < 2) {
        setInvalid(nameRow, true);
        errors.push({ id: "fNombre", msg: "Escribe tu nombre." });
      }
      if (!PHONE_RE.test(phone.value.trim().replace(/[\s-]/g, ""))) {
        setInvalid(phoneRow, true);
        errors.push({ id: "fTelefono", msg: "Escribe un teléfono válido (ej.: 600 123 456)." });
      }
      return errors;
    }

    function showSummary(errors) {
      if (!summary) return;
      summary.innerHTML = "";
      summary.setAttribute("role", "alert");
      summary.setAttribute("tabindex", "-1");
      var h = document.createElement("h3");
      h.textContent = "Revisa el formulario:";
      var ul = document.createElement("ul");
      errors.forEach(function (err) {
        var li = document.createElement("li");
        var a = document.createElement("a");
        a.href = "#" + err.id;
        a.textContent = err.msg;
        li.appendChild(a);
        ul.appendChild(li);
      });
      summary.appendChild(h);
      summary.appendChild(ul);
      summary.style.display = "block";
      summary.focus();
    }

    function clearSummary() {
      if (summary) {
        summary.style.display = "none";
        summary.innerHTML = "";
      }
    }

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var errors = validate();
      if (errors.length) {
        showSummary(errors);
        return;
      }
      clearSummary();

      // Componer el mensaje y abrir WhatsApp del centro elegido
      var name = form.querySelector("#fNombre").value.trim();
      var phone = form.querySelector("#fTelefono").value.trim();
      var center = form.querySelector("#fCentro").value;
      var message = form.querySelector("#fMensaje").value.trim();

      var text = "Hola, soy " + name + " (tel. " + phone + ").";
      if (message) text += " " + message;
      text += " ¿Me podéis confirmar cita en " + center + "?";

      // Números de la clínica (verificados): A Coruña y Carral
      var target = center === "Carral" ? "34981672165" : "34981256337";
      var url = "https://wa.me/" + target + "?text=" + encodeURIComponent(text);
      window.open(url, "_blank", "noopener");
    });
  }
})();

"use strict";

// Visor de fotos: al pulsar una foto se abre en grande dentro de un modal de Bootstrap.
// Sin JavaScript, el enlace sigue funcionando y abre la imagen directamente.
const modalElement = document.querySelector("#visorFoto");

if (modalElement && window.bootstrap) {
  const modal = new bootstrap.Modal(modalElement);
  const modalImg = modalElement.querySelector("img");
  const modalTitle = modalElement.querySelector(".modal-title");

  document.querySelectorAll("a.js-foto").forEach((link) => {
    link.addEventListener("click", (event) => {
      event.preventDefault();
      const img = link.querySelector("img");
      const caption = link.closest("figure")?.querySelector("figcaption")?.textContent.trim() ?? img.alt;
      modalImg.src = link.href;
      modalImg.alt = img.alt;
      modalTitle.textContent = caption;
      modal.show();
    });
  });

  // Al cerrar se vacía la imagen para que no se vea la anterior al abrir otra.
  modalElement.addEventListener("hidden.bs.modal", () => {
    modalImg.removeAttribute("src");
  });
}

// Año actual en el pie.
const year = document.querySelector("#anioActual");
if (year) {
  year.textContent = new Date().getFullYear();
}

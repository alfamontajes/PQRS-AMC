const formPQRS = document.getElementById("formPQRS");
const mensaje = document.getElementById("mensaje");
const archivo = document.getElementById("archivo");

const aviso = document.createElement("p");
aviso.className = "aviso-formulario";
formPQRS.appendChild(aviso);

formPQRS.addEventListener("submit", function (event) {
  aviso.textContent = "";
  aviso.classList.remove("aviso-error", "aviso-ok");

  const nombre = document.getElementById("nombre").value.trim();
  const correo = document.getElementById("correo").value.trim();
  const telefono = document.getElementById("telefono").value.trim();
  const tipo = document.getElementById("tipo").value.trim();
  const textoMensaje = mensaje.value.trim();

  if (nombre.length < 3) {
    event.preventDefault();
    mostrarAviso("Por favor ingrese un nombre válido.", "error");
    return;
  }

  if (!validarCorreo(correo)) {
    event.preventDefault();
    mostrarAviso("Por favor ingrese un correo electrónico válido.", "error");
    return;
  }

  if (telefono.length < 7) {
    event.preventDefault();
    mostrarAviso("Por favor ingrese un teléfono válido.", "error");
    return;
  }

  if (tipo === "") {
    event.preventDefault();
    mostrarAviso("Por favor seleccione el tipo de solicitud.", "error");
    return;
  }

  if (textoMensaje.length < 20) {
    event.preventDefault();
    mostrarAviso("Por favor describa mejor su solicitud. Mínimo 20 caracteres.", "error");
    return;
  }

  if (textoMensaje.length > 1000) {
    event.preventDefault();
    mostrarAviso("La descripción no debe superar los 1000 caracteres.", "error");
    return;
  }

  if (archivo && archivo.files.length > 0) {
    const archivoSeleccionado = archivo.files[0];

    const pesoMaximo = 5 * 1024 * 1024;

    const formatosPermitidos = [
      "application/pdf",
      "image/jpeg",
      "image/png",
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ];

    if (archivoSeleccionado.size > pesoMaximo) {
      event.preventDefault();
      mostrarAviso("El archivo adjunto no debe superar los 5 MB.", "error");
      return;
    }

    if (!formatosPermitidos.includes(archivoSeleccionado.type)) {
      event.preventDefault();
      mostrarAviso("Formato no permitido. Adjunte PDF, JPG, PNG, DOC o DOCX.", "error");
      return;
    }
  }

  mostrarAviso("Enviando PQRS, por favor espere...", "ok");
});

function validarCorreo(correo) {
  const expresion = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return expresion.test(correo);
}

function mostrarAviso(texto, tipo) {
  aviso.textContent = texto;

  if (tipo === "error") {
    aviso.classList.add("aviso-error");
  }

  if (tipo === "ok") {
    aviso.classList.add("aviso-ok");
  }
}
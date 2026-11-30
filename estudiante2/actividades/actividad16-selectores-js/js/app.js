// ===============================================
//  U4 - Selectores en JavaScript
//  Sitio de ejemplo: Explorando el Sistema Solar
// ===============================================

// Elemento donde mostramos los resultados
const resultado = document.getElementById("resultado");

// -----------------------------------------------
// 1) getElementById
//    Devuelve UN solo elemento (el que tiene ese id)
//    o null si no existe.
// -----------------------------------------------
const titulo = document.getElementById("titulo");
const btnTitulo = document.getElementById("btnTitulo");

btnTitulo.addEventListener("click", function () {
  if (titulo.textContent === "Explorando el Sistema Solar") {
    titulo.textContent = "¡Bienvenido al espacio!";
    titulo.style.color = "#ffd54f";
  } else {
    titulo.textContent = "Explorando el Sistema Solar";
    titulo.style.color = "";
  }
  resultado.textContent = "getElementById('titulo') cambió el texto del <h1>.";
});

// -----------------------------------------------
// 2) getElementsByClassName
//    Devuelve una HTMLCollection (colección VIVA)
//    con todos los elementos que tienen esa clase.
// -----------------------------------------------
const btnResaltar = document.getElementById("btnResaltar");

btnResaltar.addEventListener("click", function () {
  const planetas = document.getElementsByClassName("planeta");

  for (let i = 0; i < planetas.length; i++) {
    planetas[i].classList.toggle("resaltado");
  }
  resultado.textContent =
    "getElementsByClassName('planeta') encontró " + planetas.length + " planetas.";
});

// Se pueden combinar varias clases separándolas por espacio
const btnGaseosos = document.getElementById("btnGaseosos");

btnGaseosos.addEventListener("click", function () {
  const gaseosos = document.getElementsByClassName("planeta gaseoso");

  for (const planeta of gaseosos) {
    planeta.classList.toggle("oculto");
  }
  resultado.textContent =
    "getElementsByClassName('planeta gaseoso') mostró/ocultó " + gaseosos.length + " planetas.";
});

// -----------------------------------------------
// 3) getElementsByTagName
//    Devuelve una HTMLCollection con todas las
//    etiquetas de ese tipo (p, h2, article, etc.).
//    También puede usarse sobre un elemento padre.
// -----------------------------------------------
const btnParrafos = document.getElementById("btnParrafos");

btnParrafos.addEventListener("click", function () {
  const todosLosParrafos = document.getElementsByTagName("p");

  // Buscamos solo dentro de la sección de planetas
  const seccion = document.getElementById("planetas");
  const nombres = seccion.getElementsByTagName("h2");

  let lista = [];
  for (let i = 0; i < nombres.length; i++) {
    lista.push(nombres[i].textContent);
  }

  resultado.textContent =
    "getElementsByTagName('p') encontró " + todosLosParrafos.length +
    " párrafos. Planetas (h2): " + lista.join(", ") + ".";
});

// -----------------------------------------------
// 4) getElementsByName
//    Devuelve una NodeList con los elementos que
//    tienen ese atributo name (muy usado en formularios).
// -----------------------------------------------
const btnVotar = document.getElementById("btnVotar");
const mensaje = document.getElementById("mensaje");

btnVotar.addEventListener("click", function () {
  const nombre = document.getElementsByName("nombre")[0].value;
  const opciones = document.getElementsByName("planeta");

  let elegido = "";
  opciones.forEach(function (opcion) {
    if (opcion.checked) {
      elegido = opcion.value;
    }
  });

  if (nombre === "" || elegido === "") {
    mensaje.style.color = "#ff8a80";
    mensaje.textContent = "Escribe tu nombre y elige un planeta.";
    return;
  }

  mensaje.style.color = "#7CFC9A";
  mensaje.textContent = "Gracias " + nombre + ", votaste por " + elegido + ".";
});

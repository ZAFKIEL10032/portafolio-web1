/* =========================================================
   script.js — Perfil profesional de Michael Saylor
   Programación Web · Univalle

   Cada bloque está marcado según el punto del informe:
   [DOM 1] Cambiar el contenido
   [DOM 2] Modificar los estilos CSS
   [DOM 3] Agregar o quitar clases
   [DOM 4] Consultar y modificar atributos
   [DOM 5] Escuchar eventos (3 formas)
           · Forma 1: atributo HTML en línea   -> onclick="..."      (referencias.html)
           · Forma 2: propiedad del elemento   -> elemento.onclick = (todas las páginas)
           · Forma 3: método addEventListener  -> elemento.addEventListener("click", ...)
   [DOM 6] Crear, insertar y eliminar elementos
   ========================================================= */

// Cada página tiene <body data-pagina="..."> para saber qué código ejecutar
const pagina = document.body.dataset.pagina;


/* =========================================================
   PARTE COMÚN (se ejecuta en las 6 páginas)
   ========================================================= */

// [DOM 3] + [DOM 4] Marcar en el menú el enlace de la página actual
document.querySelectorAll("[data-link]").forEach(function (enlace) {
  if (enlace.getAttribute("data-link") === pagina) {   // consultar atributo
    enlace.classList.add("active");                     // agregar clase
    enlace.setAttribute("aria-current", "page");        // modificar atributo
  }
});

// [DOM 5 · forma 2] Evento con la propiedad onclick: cambiar tema claro/oscuro
const btnTema = document.getElementById("btn-tema");
btnTema.onclick = function () {
  document.body.classList.toggle("tema-claro");                    // [DOM 3] quitar/poner clase
  const claro = document.body.classList.contains("tema-claro");
  btnTema.innerHTML = claro ? '<i class="bi bi-moon-stars"></i>'   // [DOM 1] cambiar contenido
                            : '<i class="bi bi-sun"></i>';
  btnTema.setAttribute("title", claro ? "Cambiar a tema oscuro"    // [DOM 4] modificar atributo
                                      : "Cambiar a tema claro");
  try { localStorage.setItem("tema", claro ? "claro" : "oscuro"); } catch (e) { /* sin almacenamiento */ }
};
try { if (localStorage.getItem("tema") === "claro") btnTema.onclick(); } catch (e) { /* sin almacenamiento */ }

// [DOM 2] Barra de progreso de lectura: su ancho cambia con el scroll
const barra = document.getElementById("barra-progreso");
const btnSubir = document.getElementById("btn-subir");

window.onscroll = function () {                         // [DOM 5 · forma 2]
  const total = document.documentElement.scrollHeight - window.innerHeight;
  const porcentaje = total > 0 ? (window.scrollY / total) * 100 : 0;
  barra.style.width = porcentaje + "%";                 // [DOM 2] modificar estilo
  btnSubir.classList.toggle("visible", window.scrollY > 300);   // [DOM 3]
};
btnSubir.onclick = function () {                        // [DOM 5 · forma 2]
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// [DOM 4] Los enlaces externos se abren en otra pestaña
document.querySelectorAll('a[href^="http"]').forEach(function (a) {
  a.setAttribute("target", "_blank");
  a.setAttribute("rel", "noopener");
});

// [DOM 3] Si una foto no existe, se muestra un respaldo con iniciales
document.querySelectorAll(".foto-marco img").forEach(function (img) {
  function sinFoto() { img.parentElement.classList.add("sin-foto"); }
  if (img.complete && img.naturalWidth === 0) sinFoto();
  img.addEventListener("error", sinFoto);               // [DOM 5 · forma 3]
});

// [DOM 1] Año actual en el pie de página
document.getElementById("anio").textContent = new Date().getFullYear();

// [DOM 3] Animación de aparición: agrega la clase .mostrar al entrar en pantalla
const observador = new IntersectionObserver(function (entradas) {
  entradas.forEach(function (entrada) {
    if (entrada.isIntersecting) {
      entrada.target.classList.add("mostrar");
      observador.unobserve(entrada.target);
    }
  });
}, { threshold: 0.12 });
document.querySelectorAll(".revelar").forEach(function (el) { observador.observe(el); });

// [DOM 2] Luz que sigue al mouse dentro de las tarjetas (.tarjeta-brillo)
// style.setProperty cambia variables CSS que usa el degradado de la tarjeta
document.addEventListener("mousemove", function (evento) {          // [DOM 5 · forma 3]
  const tarjeta = evento.target.closest(".tarjeta-brillo");
  if (!tarjeta) return;
  const caja = tarjeta.getBoundingClientRect();
  tarjeta.style.setProperty("--x", (evento.clientX - caja.left) + "px");
  tarjeta.style.setProperty("--y", (evento.clientY - caja.top) + "px");
});


/* =========================================================
   PÁGINA 1 · DATOS PERSONALES, FOTOGRAFÍA Y CONTACTO
   ========================================================= */
if (pagina === "inicio") {

  // [DOM 1] Texto que rota cada 2,5 segundos con textContent
  const roles = ["empresario", "fundador de Strategy", "inventor", "autor de The Mobile Wave", "filántropo"];
  const rol = document.getElementById("rol");
  let indiceRol = 0;
  setInterval(function () {
    rol.classList.add("saliendo");                       // [DOM 3]
    setTimeout(function () {
      indiceRol = (indiceRol + 1) % roles.length;
      rol.textContent = roles[indiceRol];                // [DOM 1] cambiar contenido
      rol.classList.remove("saliendo");                  // [DOM 3]
    }, 350);
  }, 2500);

  // [DOM 4] Leer la fecha de nacimiento desde un atributo data-* y calcular la edad
  const celdaFecha = document.getElementById("fecha-nacimiento");
  const nacimiento = new Date(celdaFecha.getAttribute("data-fecha") + "T00:00:00");
  const hoy = new Date();
  let edad = hoy.getFullYear() - nacimiento.getFullYear();
  const yaCumplio = hoy.getMonth() > nacimiento.getMonth() ||
                   (hoy.getMonth() === nacimiento.getMonth() && hoy.getDate() >= nacimiento.getDate());
  if (!yaCumplio) edad--;
  document.getElementById("edad").textContent = edad + " años";        // [DOM 1]
  document.querySelector('.contador[data-meta="61"]').setAttribute("data-meta", edad); // [DOM 4]

  // [DOM 1] + [DOM 4] Contadores animados: leen la meta desde data-meta
  document.querySelectorAll(".contador").forEach(function (contador) {
    const meta = Number(contador.getAttribute("data-meta"));
    const conMiles = contador.getAttribute("data-formato") === "miles";
    const duracion = 1600;
    const inicio = performance.now();
    function paso(ahora) {
      const avance = Math.min((ahora - inicio) / duracion, 1);
      const valor = Math.floor(meta * (1 - Math.pow(1 - avance, 3)));
      contador.textContent = conMiles ? valor.toLocaleString("es-BO") : valor;
      if (avance < 1) requestAnimationFrame(paso);
    }
    requestAnimationFrame(paso);
  });

  // [DOM 2] + [DOM 4] Líneas de las tarjetas de cifras: el ancho sale de data-llenado
  document.querySelectorAll(".cifra-linea span").forEach(function (linea) {
    setTimeout(function () {
      linea.style.width = linea.getAttribute("data-llenado") + "%";
    }, 400);
  });

  // [DOM 5 · forma 3] Evento "input": contador de caracteres del mensaje
  const mensaje = document.getElementById("mensaje");
  const contadorCaracteres = document.getElementById("contador-caracteres");
  mensaje.addEventListener("input", function () {
    contadorCaracteres.textContent = mensaje.value.length;                    // [DOM 1]
    contadorCaracteres.style.color = mensaje.value.length > 250 ? "#f7931a" : ""; // [DOM 2]
  });

  // [DOM 5 · forma 3] Evento "submit": validar formulario
  const form = document.getElementById("form-contacto");
  form.addEventListener("submit", function (evento) {
    evento.preventDefault();
    const nombre = document.getElementById("nombre");
    const correo = document.getElementById("correo");
    let valido = true;

    [nombre, correo, mensaje].forEach(function (campo) {
      const vacio = campo.value.trim() === "";
      const correoMalo = campo === correo && !/^\S+@\S+\.\S+$/.test(campo.value);
      if (vacio || correoMalo) {
        campo.classList.add("is-invalid");               // [DOM 3]
        valido = false;
      } else {
        campo.classList.remove("is-invalid");            // [DOM 3]
      }
    });

    if (valido) {
      mostrarMensaje("¡Gracias, " + nombre.value.trim() + "! Tu mensaje sobre «" +
                     document.getElementById("asunto").value + "» fue registrado (demostración).", "success");
      form.reset();
      contadorCaracteres.textContent = "0";
    } else {
      mostrarMensaje("Revisa los campos marcados en rojo.", "danger");
    }
  });

  // [DOM 6] Crear, insertar y eliminar un mensaje de alerta
  function mostrarMensaje(texto, tipo) {
    const zona = document.getElementById("zona-mensajes");
    zona.innerHTML = "";                                       // eliminar mensajes anteriores
    const alerta = document.createElement("div");              // crear
    alerta.className = "alert alert-" + tipo + " mt-3";
    alerta.setAttribute("role", "alert");
    alerta.textContent = texto;
    zona.appendChild(alerta);                                  // insertar
    setTimeout(function () { alerta.remove(); }, 5000);        // eliminar
  }
}


/* =========================================================
   PÁGINA 2 · PERFIL PROFESIONAL
   ========================================================= */
if (pagina === "perfil") {

  // [DOM 2] + [DOM 4] Barras de progreso: el ancho se calcula con el año de inicio
  const anioActual = new Date().getFullYear();
  const maximo = anioActual - 1989;
  document.querySelectorAll(".progress-bar").forEach(function (barraArea) {
    const anios = anioActual - Number(barraArea.getAttribute("data-inicio"));
    setTimeout(function () {
      barraArea.style.width = (anios / maximo) * 100 + "%";   // [DOM 2] modificar estilo
    }, 300);
    barraArea.setAttribute("aria-valuenow", anios);           // [DOM 4]
  });
  document.querySelectorAll(".anios-area").forEach(function (etiqueta) {
    etiqueta.textContent = (anioActual - Number(etiqueta.dataset.anioInicio)) + " años"; // [DOM 1]
  });

  // [DOM 5 · forma 3] Botón "Leer más": mostrar/ocultar párrafo
  const btnLeer = document.getElementById("btn-leer-mas");
  const extra = document.getElementById("parrafo-extra");
  btnLeer.addEventListener("click", function () {
    const oculto = extra.classList.toggle("d-none");          // [DOM 3]
    btnLeer.innerHTML = oculto ? 'Leer más <i class="bi bi-chevron-down ms-1"></i>'   // [DOM 1]
                               : 'Leer menos <i class="bi bi-chevron-up ms-1"></i>';
  });

  // [DOM 5 · forma 3] Eventos "mouseenter" y "mouseleave" sobre las competencias
  const descripcion = document.getElementById("descripcion-badge");
  document.querySelectorAll(".nube-badges .badge").forEach(function (badge) {
    badge.addEventListener("mouseenter", function () {
      descripcion.textContent = badge.getAttribute("data-desc");   // [DOM 4] + [DOM 1]
      descripcion.style.color = "var(--texto)";                    // [DOM 2]
    });
    badge.addEventListener("mouseleave", function () {
      descripcion.style.color = "";                                // [DOM 2]
    });
  });
}


/* =========================================================
   PÁGINA 3 · EXPERIENCIA LABORAL
   ========================================================= */
if (pagina === "experiencia") {

  // [DOM 3] Filtros de la línea de tiempo: agregar y quitar clases
  const botones = document.querySelectorAll("#filtros .btn");
  const hitos = document.querySelectorAll(".hito");
  const cantidad = document.getElementById("cantidad-hitos");

  // [DOM 6] Crear una etiqueta de categoría para cada hito e insertarla junto al año
  const etiquetas = {
    empresa:     { texto: "Empresa",   icono: "bi-building" },
    liderazgo:   { texto: "Cargo",     icono: "bi-person-badge" },
    bitcoin:     { texto: "Bitcoin",   icono: "bi-currency-bitcoin" },
    filantropia: { texto: "Educación", icono: "bi-book" }
  };
  hitos.forEach(function (hito) {
    const datos = etiquetas[hito.dataset.categoria];
    const anio = hito.querySelector(".anio");
    const cabecera = document.createElement("div");          // crear
    cabecera.className = "hito-cabecera";
    const chip = document.createElement("span");
    chip.className = "hito-chip";
    chip.innerHTML = '<i class="bi ' + datos.icono + '"></i>';
    chip.append(datos.texto);
    anio.before(cabecera);                                   // insertar antes del año
    cabecera.append(anio, chip);                             // mover el año dentro y añadir la etiqueta
  });

  botones.forEach(function (boton) {
    boton.addEventListener("click", function () {              // [DOM 5 · forma 3]
      botones.forEach(function (b) { b.classList.remove("activo"); });   // quitar clase
      boton.classList.add("activo");                                     // agregar clase

      const filtro = boton.getAttribute("data-filtro");                  // [DOM 4]
      let visibles = 0;
      hitos.forEach(function (hito) {
        const coincide = filtro === "todos" || hito.dataset.categoria === filtro;
        hito.classList.toggle("oculto", !coincide);                      // [DOM 3]
        if (coincide) { hito.classList.add("mostrar"); visibles++; }
      });
      cantidad.textContent = visibles;                                   // [DOM 1]
    });
  });

  // [DOM 3] Resaltar filas de la tabla al hacer clic
  document.querySelectorAll("#tabla-cargos tbody tr").forEach(function (fila) {
    fila.addEventListener("click", function () {
      fila.classList.toggle("fila-marcada");
    });
  });
}


/* =========================================================
   PÁGINA 4 · FORMACIÓN ACADÉMICA
   ========================================================= */
if (pagina === "formacion") {

  // [DOM 4] Consultar atributos data-* y modificar el atributo data-seleccionado
  const tarjetas = document.querySelectorAll(".tarjeta-titulo");
  const detalleAnio = document.getElementById("detalle-anio");
  const detalleTitulo = document.getElementById("detalle-titulo");
  const detalleTexto = document.getElementById("detalle-texto");

  tarjetas.forEach(function (tarjeta) {
    tarjeta.addEventListener("click", function () {            // [DOM 5 · forma 3]
      tarjetas.forEach(function (t) { t.setAttribute("data-seleccionado", "false"); });
      tarjeta.setAttribute("data-seleccionado", "true");       // modificar atributo (CSS lo detecta)

      // consultar atributos y [DOM 1] cambiar el contenido del panel
      detalleAnio.textContent = tarjeta.getAttribute("data-anio");
      detalleTitulo.textContent = tarjeta.getAttribute("data-titulo");
      detalleTexto.textContent = tarjeta.getAttribute("data-detalle");

      document.getElementById("panel-detalle").scrollIntoView({ behavior: "smooth", block: "center" });
    });
  });
}


/* =========================================================
   PÁGINA 5 · PROYECTOS
   ========================================================= */
if (pagina === "proyectos") {

  const grilla = document.getElementById("grilla-proyectos");
  const total = document.getElementById("total-proyectos");
  const sinProyectos = document.getElementById("sin-proyectos");

  // [DOM 1] Actualizar el contador y la numeración (01, 02, ...) de las tarjetas
  function actualizarTotal() {
    const n = grilla.children.length;
    total.textContent = n;
    grilla.querySelectorAll(".proyecto-num").forEach(function (num, i) {
      num.textContent = String(i + 1).padStart(2, "0");
    });
    sinProyectos.classList.toggle("d-none", n > 0);            // [DOM 3]
  }
  actualizarTotal();

  // [DOM 6] Crear e insertar una tarjeta nueva desde el formulario del modal
  const formProyecto = document.getElementById("form-proyecto");
  formProyecto.addEventListener("submit", function (evento) {  // [DOM 5 · forma 3]
    evento.preventDefault();

    const nombre = document.getElementById("p-nombre").value.trim();
    const desc = document.getElementById("p-desc").value.trim();
    const anio = document.getElementById("p-anio").value.trim() || "Nuevo";
    const select = document.getElementById("p-icono");
    const opcion = select.options[select.selectedIndex];
    const icono = select.value;
    const categoria = opcion.getAttribute("data-categoria");   // [DOM 4]
    const color = opcion.getAttribute("data-color");           // [DOM 4]
    if (!nombre || !desc) return;

    // 1) Crear los elementos uno por uno
    const columna = document.createElement("div");
    columna.className = "col-md-6 col-lg-4";

    const tarjeta = document.createElement("div");
    tarjeta.className = "panel tarjeta-proyecto tarjeta-brillo";

    const cabecera = document.createElement("div");
    cabecera.className = "proyecto-cabecera " + color;
    const numero = document.createElement("span");
    numero.className = "proyecto-num";
    const i = document.createElement("i");
    i.className = "bi " + icono;
    cabecera.append(numero, i);

    const cuerpo = document.createElement("div");
    cuerpo.className = "proyecto-cuerpo";

    const chips = document.createElement("div");
    chips.className = "d-flex gap-2 mb-3";
    const chipCategoria = document.createElement("span");
    chipCategoria.className = "chip";
    chipCategoria.textContent = categoria;
    const chipAnio = document.createElement("span");
    chipAnio.className = "chip chip-neutro";
    chipAnio.textContent = anio;
    chips.append(chipCategoria, chipAnio);

    const titulo = document.createElement("h3");
    titulo.className = "h5";
    titulo.textContent = nombre;

    const parrafo = document.createElement("p");
    parrafo.className = "texto-suave";
    parrafo.textContent = desc;

    const pie = document.createElement("div");
    pie.className = "proyecto-pie";
    pie.innerHTML = '<span class="estado"><span class="punto"></span>Nuevo</span>' +
                    '<button class="btn-eliminar"><i class="bi bi-trash3"></i> Quitar</button>';

    // 2) Insertar en el árbol del DOM
    cuerpo.append(chips, titulo, parrafo, pie);
    tarjeta.append(cabecera, cuerpo);
    columna.appendChild(tarjeta);
    grilla.prepend(columna);                                   // insertar al inicio

    actualizarTotal();
    formProyecto.reset();
    bootstrap.Modal.getInstance(document.getElementById("modal-proyecto")).hide();
  });

  // [DOM 6] Eliminar tarjetas (delegación de eventos sobre la grilla)
  grilla.addEventListener("click", function (evento) {
    const boton = evento.target.closest(".btn-eliminar");
    if (!boton) return;
    const columna = boton.closest(".col-md-6");
    columna.classList.add("saliendo-tarjeta");                 // [DOM 3] animación de salida
    setTimeout(function () {
      columna.remove();                                        // eliminar del DOM
      actualizarTotal();
    }, 300);
  });
}


/* =========================================================
   PÁGINA 6 · REFERENCIAS LABORALES
   ========================================================= */

// [DOM 5 · forma 1] Esta función se llama desde el atributo onclick del HTML:
// <button onclick="copiarContacto(this)">
function copiarContacto(boton) {
  const contacto = boton.getAttribute("data-contacto");        // [DOM 4]
  function confirmar() {
    boton.classList.add("copiado");                            // [DOM 3]
    boton.innerHTML = '<i class="bi bi-check2"></i> Copiado';  // [DOM 1]
    setTimeout(function () {
      boton.classList.remove("copiado");
      boton.innerHTML = '<i class="bi bi-clipboard"></i> Copiar';
    }, 1800);
  }
  if (navigator.clipboard) {
    navigator.clipboard.writeText(contacto).then(confirmar, confirmar);
  } else {
    confirmar();
  }
}

if (pagina === "referencias") {
  // [DOM 5 · forma 3] Evento "input" en el buscador: filtrar filas
  const buscador = document.getElementById("buscar-ref");
  const filas = document.querySelectorAll("#cuerpo-referencias tr");
  const sinResultados = document.getElementById("sin-resultados");

  buscador.addEventListener("input", function () {
    const texto = buscador.value.toLowerCase();
    let visibles = 0;
    filas.forEach(function (fila) {
      const coincide = fila.textContent.toLowerCase().includes(texto);
      fila.style.display = coincide ? "" : "none";            // [DOM 2] modificar estilo
      if (coincide) visibles++;
    });
    sinResultados.classList.toggle("d-none", visibles > 0);   // [DOM 3]
  });
}


/* =========================================================
   PÁGINA 7 · STRATEGY (proyecto principal)
   ========================================================= */
if (pagina === "strategy") {

  const TOTAL_BTC = 849327;            // al 1 de noviembre de 2026
  const PRECIO_PROMEDIO = 75451;       // USD por BTC
  const COSTO_TOTAL = TOTAL_BTC * PRECIO_PROMEDIO;   // ≈ 64 080 millones de USD
  const LIMITE_BTC = 21000000;

  // [DOM 1] Contador animado de la tesorería
  const contador = document.querySelector(".contador");
  const inicioAnim = performance.now();
  function animar(ahora) {
    const avance = Math.min((ahora - inicioAnim) / 1800, 1);
    const valor = Math.floor(TOTAL_BTC * (1 - Math.pow(1 - avance, 3)));
    contador.textContent = valor.toLocaleString("es-BO");
    if (avance < 1) requestAnimationFrame(animar);
  }
  requestAnimationFrame(animar);

  // [DOM 1] + [DOM 2] Porcentaje del suministro total y ancho de la barra
  const porcentaje = (TOTAL_BTC / LIMITE_BTC) * 100;
  document.getElementById("porcentaje-suministro").textContent = porcentaje.toLocaleString("es-BO", { maximumFractionDigits: 2 }) + " %";
  setTimeout(function () {
    // se multiplica x10 para que la barra se note (escala visual: 10 % = barra llena)
    document.getElementById("barra-suministro").style.width = Math.min(porcentaje * 10, 100) + "%";
  }, 400);

  // [DOM 6] Crear las barras del gráfico a partir de las filas de la tabla
  const grafico = document.getElementById("grafico-btc");
  const info = document.getElementById("grafico-info");
  const filas = document.querySelectorAll("#tabla-btc tbody tr");
  const maximo = TOTAL_BTC;

  filas.forEach(function (fila, indice) {
    const btc = Number(fila.getAttribute("data-btc"));          // [DOM 4] consultar atributo
    const etiqueta = fila.cells[0].textContent.replace(" (1.ª compra)", "");

    const barraG = document.createElement("div");              // crear
    barraG.className = "barra-grafico";
    barraG.setAttribute("title", etiqueta + ": " + btc.toLocaleString("es-BO") + " BTC"); // [DOM 4]
    const texto = document.createElement("span");
    texto.textContent = etiqueta.replace(/20(\d\d)$/, "'$1");   // ej.: "Dic '24"
    barraG.appendChild(texto);
    grafico.appendChild(barraG);                               // insertar

    // [DOM 2] la altura se anima después de insertarla
    setTimeout(function () {
      barraG.style.height = (btc / maximo) * 100 + "%";
    }, 300 + indice * 120);

    // [DOM 5 · forma 3] al pasar el mouse por la barra se resalta la fila y se cambia el texto
    function activar() {
      filas.forEach(function (f) { f.classList.remove("fila-activa"); });
      grafico.querySelectorAll(".barra-grafico").forEach(function (b) { b.classList.remove("activa"); });
      fila.classList.add("fila-activa");                       // [DOM 3]
      barraG.classList.add("activa");
      info.textContent = etiqueta + ": " + btc.toLocaleString("es-BO") + " BTC (" +
                         ((btc / LIMITE_BTC) * 100).toLocaleString("es-BO", { maximumFractionDigits: 2 }) + " % del límite)";   // [DOM 1]
    }
    barraG.addEventListener("mouseenter", activar);
    fila.addEventListener("mouseenter", activar);
  });

  // [DOM 3] + [DOM 4] Escalera de prioridad: resalta el instrumento de la pestaña activa
  const escalones = document.querySelectorAll("#escalera li");
  function resaltar(instrumento) {
    escalones.forEach(function (li) {
      li.classList.toggle("resaltado", li.getAttribute("data-instrumento") === instrumento);
    });
  }
  document.querySelectorAll("#pestanas .nav-link").forEach(function (pestana) {
    // "shown.bs.tab" es el evento que Bootstrap dispara al cambiar de pestaña
    pestana.addEventListener("shown.bs.tab", function () {
      resaltar(pestana.getAttribute("data-instrumento"));
    });
  });
  resaltar("mstr");

  // Calculadora: los dos controles se sincronizan
  const inputPrecio = document.getElementById("precio-btc");
  const rango = document.getElementById("rango-btc");
  const rValor = document.getElementById("r-valor");
  const rGanancia = document.getElementById("r-ganancia");
  const rMensaje = document.getElementById("r-mensaje");
  const caja = document.getElementById("caja-resultado");

  function formatoMiles(numero) {
    return (numero / 1e9).toLocaleString("es-BO", { maximumFractionDigits: 2 }) + " mil M USD";
  }

  function calcular(precio) {
    const valor = TOTAL_BTC * precio;
    const diferencia = valor - COSTO_TOTAL;
    rValor.textContent = formatoMiles(valor);                                 // [DOM 1]
    rGanancia.textContent = (diferencia >= 0 ? "+" : "−") + formatoMiles(Math.abs(diferencia));
    rGanancia.style.color = diferencia >= 0 ? "#3ddc84" : "#ff6b6b";          // [DOM 2]
    caja.classList.toggle("positivo", diferencia >= 0);                       // [DOM 3]
    caja.classList.toggle("negativo", diferencia < 0);
    const puntoEquilibrio = Math.round(COSTO_TOTAL / TOTAL_BTC);
    rMensaje.textContent = diferencia >= 0
      ? "En ganancia: el precio supera su costo promedio (≈ " + puntoEquilibrio.toLocaleString("es-BO") + " USD)."
      : "En pérdida: el precio está debajo de su costo promedio (≈ " + puntoEquilibrio.toLocaleString("es-BO") + " USD).";
  }

  // [DOM 5 · forma 3] evento "input" en el control deslizante
  rango.addEventListener("input", function () {
    inputPrecio.value = rango.value;
    calcular(Number(rango.value));
  });
  // [DOM 5 · forma 2] evento con propiedad oninput en la caja de texto
  inputPrecio.oninput = function () {
    const precio = Number(inputPrecio.value);
    if (precio > 0) {
      rango.value = precio;
      calcular(precio);
    }
  };
  calcular(Number(inputPrecio.value));
}

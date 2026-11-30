// =====================================================
//  CriptoExplorer - Selectores del DOM en JavaScript
//  Programación Web - Dariel Isaias Medero Diaz
// =====================================================

// -----------------------------------------------------
// 0) Consola de selectores: registra cada búsqueda
// -----------------------------------------------------
const consolaLista = document.getElementById("consolaLista");

function registrar(metodo, argumento, resultado) {
  const cantidad = resultado === null ? "null"
                 : resultado.length === undefined ? "1 elemento"
                 : resultado.length + " elementos";
  const li = document.createElement("li");
  li.innerHTML = '<span class="metodo">' + metodo + '</span>("' + argumento +
                 '") → <span class="cantidad">' + cantidad + "</span>";
  consolaLista.prepend(li);
  return resultado;
}

// -----------------------------------------------------
// 1) getElementById: selecciona UN elemento por su id
// -----------------------------------------------------
const contador = registrar("getElementById", "contador", document.getElementById("contador"));
const reloj    = registrar("getElementById", "reloj",    document.getElementById("reloj"));
const btnTema  = registrar("getElementById", "btnTema",  document.getElementById("btnTema"));
const modal    = registrar("getElementById", "modal",    document.getElementById("modal"));

btnTema.addEventListener("click", function () {
  document.body.classList.toggle("claro");
  const claro = document.body.classList.contains("claro");
  btnTema.textContent = claro ? "☾ Tema oscuro" : "☀ Tema claro";
});

// Reloj en vivo: se reescriben los mismos elementos cada segundo
setInterval(function () {
  reloj.textContent = new Date().toLocaleTimeString("es-BO");
  document.getElementById("totalElementos").textContent = todas.length;
}, 1000);

// Ventana de detalle: se abre y se llena usando sus ids
function abrirDetalle(tarjeta) {
  document.getElementById("modalTitulo").textContent =
    tarjeta.dataset.nombre + " (" + tarjeta.dataset.simbolo + ")";
  document.getElementById("modalTexto").textContent =
    "Lanzada en " + tarjeta.dataset.anio + ". Consenso: " +
    tarjeta.getElementsByClassName("etiqueta")[0].textContent +
    ". Precio simulado: " + tarjeta.getElementsByClassName("precio")[0].textContent;
  modal.classList.add("abierto");
}
document.getElementById("btnCerrar").onclick = () => modal.classList.remove("abierto");

// -----------------------------------------------------
// 2) getElementsByClassName: colección VIVA por clase
// -----------------------------------------------------
const monedas = registrar("getElementsByClassName", "moneda", document.getElementsByClassName("moneda"));
const chips   = registrar("getElementsByClassName", "chip",   document.getElementsByClassName("chip"));
const historial = {};   // últimos precios de cada moneda para el minigráfico

function actualizarContador() {
  let visibles = 0;
  for (let i = 0; i < monedas.length; i++) {
    if (!monedas[i].classList.contains("oculto")) visibles++;
  }
  contador.textContent = visibles;
}

// Prepara una tarjeta: color del logo, precio inicial y clic
function prepararTarjeta(tarjeta) {
  tarjeta.getElementsByClassName("logo")[0].style.background = tarjeta.dataset.color;
  tarjeta.getElementsByClassName("spark")[0].style.stroke = tarjeta.dataset.color;
  historial[tarjeta.dataset.simbolo] = [Number(tarjeta.dataset.precio)];
  tarjeta.addEventListener("click", () => abrirDetalle(tarjeta));
}
for (const tarjeta of monedas) prepararTarjeta(tarjeta);

// Filtros: resalta la clase elegida y atenúa las demás
for (const chip of chips) {
  chip.addEventListener("click", function () {
    for (const c of chips) c.classList.remove("activo");
    chip.classList.add("activo");

    const filtro = chip.dataset.filtro;
    const elegidas = filtro === "todas" ? []
                   : registrar("getElementsByClassName", filtro, document.getElementsByClassName(filtro));
    for (const m of monedas) {
      m.classList.remove("resaltado");
      m.classList.toggle("atenuado", filtro !== "todas");
    }
    for (const m of elegidas) {
      m.classList.remove("atenuado");
      m.classList.add("resaltado");
    }
  });
}

// Buscador: oculta las tarjetas cuyo nombre no coincide
document.getElementById("buscador").addEventListener("input", function () {
  const texto = this.value.toLowerCase();
  for (const m of monedas) {
    const nombre = (m.dataset.nombre + m.dataset.simbolo).toLowerCase();
    m.classList.toggle("oculto", !nombre.includes(texto));
  }
  actualizarContador();
});

// Precios en vivo: se recorren TODAS las tarjetas con clase "moneda"
function formatear(valor) {
  return "$" + valor.toLocaleString("en-US", { maximumFractionDigits: valor < 1 ? 4 : 2 });
}
function actualizarPrecios() {
  for (const m of monedas) {
    const simbolo = m.dataset.simbolo;
    const anterior = Number(m.dataset.precio);
    const nuevo = anterior * (1 + (Math.random() - 0.5) * 0.02);
    m.dataset.precio = nuevo;

    const precio = m.getElementsByClassName("precio")[0];
    const variacion = m.getElementsByClassName("variacion")[0];
    const inicial = historial[simbolo][0];
    const cambio = (nuevo - inicial) / inicial * 100;

    precio.textContent = formatear(nuevo);
    variacion.textContent = (cambio >= 0 ? "▲ " : "▼ ") + cambio.toFixed(2) + " %";
    variacion.className = "variacion " + (cambio >= 0 ? "positiva" : "negativa");
    precio.classList.remove("flash-verde", "flash-rojo");
    void precio.offsetWidth;   // reinicia la animación
    precio.classList.add(nuevo >= anterior ? "flash-verde" : "flash-rojo");

    historial[simbolo].push(nuevo);
    if (historial[simbolo].length > 25) historial[simbolo].splice(1, 1);
    dibujarMinigrafico(m, historial[simbolo]);

    // El ticker tiene DOS copias de cada símbolo: la colección trae ambas
    for (const t of document.getElementsByClassName("tick-" + simbolo)) {
      t.getElementsByTagName("span")[0].textContent = formatear(nuevo);
    }
  }
}
function dibujarMinigrafico(tarjeta, datos) {
  const min = Math.min(...datos), max = Math.max(...datos);
  const puntos = datos.map((v, i) =>
    (i / (datos.length - 1 || 1)) * 100 + "," + (38 - ((v - min) / (max - min || 1)) * 36));
  tarjeta.getElementsByTagName("polyline")[0].setAttribute("points", puntos.join(" "));
}

// Agregar una moneda: la colección "monedas" se actualiza sola
document.getElementById("btnAgregar").addEventListener("click", function () {
  if (document.getElementById("avalanche")) return;   // ya existe
  const nueva = monedas[monedas.length - 1].cloneNode(true);
  nueva.id = "avalanche";
  nueva.className = "moneda pos entrada";
  Object.assign(nueva.dataset, { nombre: "Avalanche", simbolo: "AVAX", precio: 30, anio: 2020, color: "#e84142" });
  nueva.getElementsByTagName("h3")[0].textContent = "Avalanche";
  nueva.getElementsByTagName("small")[0].textContent = "AVAX · 2020";
  nueva.getElementsByClassName("logo")[0].textContent = "A";
  nueva.getElementsByClassName("etiqueta")[0].textContent = "Proof of Stake";
  document.getElementById("grillaMonedas").appendChild(nueva);
  prepararTarjeta(nueva);
  crearTicker();
  llenarTabla();
  actualizarContador();          // monedas.length ahora vale 10
  registrar("getElementsByClassName", "moneda", monedas);
});

// -----------------------------------------------------
// 3) getElementsByTagName: colección por nombre de etiqueta
// -----------------------------------------------------
// a) Índice: un enlace por cada <section> usando su <h2>
const secciones = registrar("getElementsByTagName", "section", document.getElementsByTagName("section"));
const indice = document.getElementById("indice");
for (const sec of secciones) {
  const enlace = document.createElement("a");
  enlace.href = "#" + sec.id;
  enlace.textContent = sec.getElementsByTagName("h2")[0].textContent;
  indice.appendChild(enlace);
}

// b) Ticker: se arma a partir de las tarjetas (dos copias para el bucle)
function crearTicker() {
  let html = "";
  for (const m of monedas) {
    html += '<span class="tick tick-' + m.dataset.simbolo + '"><b>' + m.dataset.simbolo +
            "</b><span>" + formatear(Number(m.dataset.precio)) + "</span></span>";
  }
  document.getElementById("tickerPista").innerHTML = html + html;
}

// c) Tabla: se llena con las tarjetas y se ordena moviendo sus <tr>
const tabla = document.getElementById("tablaMonedas");
function llenarTabla() {
  const cuerpo = tabla.getElementsByTagName("tbody")[0];
  cuerpo.innerHTML = "";
  for (const m of monedas) {
    const tipo = m.classList.contains("pow") ? "pow" : "pos";
    cuerpo.innerHTML += '<tr class="fila-' + tipo + '"><td>' + m.dataset.nombre + "</td><td>" +
      m.dataset.simbolo + "</td><td>" + m.dataset.anio + "</td><td>" +
      m.getElementsByClassName("etiqueta")[0].textContent + "</td></tr>";
  }
}
const encabezados = registrar("getElementsByTagName", "th", tabla.getElementsByTagName("th"));
for (let col = 0; col < encabezados.length; col++) {
  encabezados[col].addEventListener("click", function () {
    const cuerpo = tabla.getElementsByTagName("tbody")[0];
    const filas = Array.from(registrar("getElementsByTagName", "tr", cuerpo.getElementsByTagName("tr")));
    filas.sort((a, b) => a.getElementsByTagName("td")[col].textContent
                 .localeCompare(b.getElementsByTagName("td")[col].textContent, "es", { numeric: true }));
    for (const fila of filas) cuerpo.appendChild(fila);   // appendChild mueve la fila al final
  });
}

// d) Línea de tiempo: cada <li> aparece en cascada
document.getElementById("btnRevelar").addEventListener("click", function () {
  const items = registrar("getElementsByTagName", "li",
                          document.getElementById("listaDatos").getElementsByTagName("li"));
  for (let i = 0; i < items.length; i++) {
    if (!items[i].dataset.listo) {
      items[i].innerHTML = "<b>" + items[i].dataset.anio + "</b>" + items[i].innerHTML;
      items[i].dataset.listo = "si";
    }
    setTimeout(() => items[i].classList.add("visible"), i * 350);
  }
});

// e) Contar TODAS las etiquetas de la página con el comodín "*"
const todas = registrar("getElementsByTagName", "*", document.getElementsByTagName("*"));

// -----------------------------------------------------
// 4) getElementsByName: elementos por su atributo name
// -----------------------------------------------------
const grupos = ["pregunta1", "pregunta2", "stake"];

// Barra de progreso: cuenta cuántos grupos tienen algo marcado
function grupoRespondido(nombre) {
  for (const op of document.getElementsByName(nombre)) if (op.checked) return true;
  return false;
}
document.getElementById("formQuiz").addEventListener("change", function () {
  const respondidas = grupos.filter(grupoRespondido).length;
  document.getElementById("progreso").style.width = (respondidas / grupos.length * 100) + "%";
});

// Revisión: pinta de verde o rojo cada opción del grupo
function revisarGrupo(nombre, correctas) {
  const opciones = registrar("getElementsByName", nombre, document.getElementsByName(nombre));
  let bien = true;
  for (const op of opciones) {
    const debeMarcarse = correctas.includes(op.value);
    if (op.checked !== debeMarcarse) bien = false;
    op.parentElement.classList.toggle("correcta", debeMarcarse);
    op.parentElement.classList.toggle("incorrecta", op.checked && !debeMarcarse);
  }
  return bien ? 1 : 0;
}
document.getElementById("btnRevisar").addEventListener("click", function () {
  const puntos = revisarGrupo("pregunta1", ["satoshi"]) +
                 revisarGrupo("pregunta2", ["satoshi"]) +
                 revisarGrupo("stake", ["ethereum", "hyperliquid", "solana"]);
  document.getElementById("resultadoQuiz").textContent =
    puntos === 3 ? "★ ¡Perfecto! 3 de 3 ★" : "Obtuviste " + puntos + " de 3";
  if (puntos === 3) lanzarConfeti();
});
function lanzarConfeti() {
  const colores = ["#f7931a", "#50e3c2", "#627eea", "#16c784", "#e6007a"];
  for (let i = 0; i < 80; i++) {
    const c = document.createElement("div");
    c.className = "confeti";
    c.style.left = Math.random() * 100 + "vw";
    c.style.background = colores[i % colores.length];
    c.style.animationDelay = Math.random() * 0.6 + "s";
    document.body.appendChild(c);
    setTimeout(() => c.remove(), 3200);
  }
}

// -----------------------------------------------------
// Estado inicial
// -----------------------------------------------------
crearTicker();
llenarTabla();
actualizarPrecios();
setInterval(actualizarPrecios, 1500);
actualizarContador();
document.getElementById("totalElementos").textContent = todas.length;   // colección viva

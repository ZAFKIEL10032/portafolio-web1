/* =========================================================
   DevJourney · JavaScript del portafolio
   Todo es JavaScript propio (sin librerías extra).
   Bootstrap solo se usa para el menú móvil y el modal.
   ========================================================= */

// Información de cada unidad: nombre, color e ícono
const UNIDADES = {
  1: { nombre: "Fundamentos de la web", corto: "Fundamentos", color: "var(--u1)", icono: "bi-globe2" },
  2: { nombre: "HTML y CSS", corto: "HTML y CSS", color: "var(--u2)", icono: "bi-filetype-html" },
  3: { nombre: "Bootstrap", corto: "Bootstrap", color: "var(--u3)", icono: "bi-bootstrap" },
  4: { nombre: "JavaScript y DOM", corto: "JavaScript", color: "var(--u4)", icono: "bi-filetype-js" },
  5: { nombre: "Git y GitHub", corto: "Git", color: "var(--u5)", icono: "bi-git" }
};

// Color de cada etiqueta de tecnología
const COLOR_TEC = {
  HTML: "var(--u2)", CSS: "var(--u1)", Bootstrap: "var(--u3)", JavaScript: "var(--u4)",
  Git: "var(--u5)", GitHub: "var(--u5)", Investigación: "var(--texto-2)", Infografía: "var(--u3)", Redes: "var(--u1)"
};

const TIPOS = {
  sitio: { texto: "Sitio web", icono: "bi-window" },
  documento: { texto: "Documento", icono: "bi-file-earmark-text" },
  enlace: { texto: "Repositorio", icono: "bi-github" }
};

const MESES = ["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"];

/* ---------- Utilidades ---------- */
const $ = (sel, ctx = document) => ctx.querySelector(sel);
const $$ = (sel, ctx = document) => [...ctx.querySelectorAll(sel)];

function formatearFecha(iso) {
  const [a, m, d] = iso.split("-").map(Number);
  return `${d} ${MESES[m - 1]} ${a}`;
}

// Quita tildes y pasa a minúsculas para que el buscador encuentre "practica" y "práctica"
function normalizar(texto) {
  return texto.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

function escaparHTML(texto) {
  const div = document.createElement("div");
  div.textContent = texto;
  return div.innerHTML;
}

/* ---------- 1. Tema claro / oscuro (se recuerda en el navegador) ---------- */
function iniciarTema() {
  const raiz = document.documentElement;
  let guardado = null;
  try { guardado = localStorage.getItem("dj-tema"); } catch (e) { /* sin almacenamiento */ }
  if (guardado) raiz.setAttribute("data-tema", guardado);

  const boton = $("#btnTema");
  if (!boton) return;
  const pintarIcono = () => {
    const claro = raiz.getAttribute("data-tema") === "claro";
    boton.innerHTML = claro ? '<i class="bi bi-moon-stars"></i>' : '<i class="bi bi-sun"></i>';
    boton.setAttribute("aria-label", claro ? "Cambiar a tema oscuro" : "Cambiar a tema claro");
  };
  pintarIcono();
  boton.addEventListener("click", () => {
    const nuevo = raiz.getAttribute("data-tema") === "claro" ? "oscuro" : "claro";
    raiz.setAttribute("data-tema", nuevo);
    try { localStorage.setItem("dj-tema", nuevo); } catch (e) { /* sin almacenamiento */ }
    pintarIcono();
  });
}

/* ---------- 2. Progreso de lectura y botón "subir" ---------- */
function iniciarScroll() {
  const barra = $(".progreso-lectura");
  const subir = $(".subir");
  const alHacerScroll = () => {
    const alto = document.documentElement.scrollHeight - innerHeight;
    const porcentaje = alto > 0 ? (scrollY / alto) * 100 : 0;
    if (barra) barra.style.width = porcentaje + "%";
    if (subir) subir.classList.toggle("mostrar", scrollY > 600);
  };
  addEventListener("scroll", alHacerScroll, { passive: true });
  alHacerScroll();
  if (subir) subir.addEventListener("click", () => scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- 3. Animación al aparecer en pantalla ---------- */
let observadorRevelar = null;
function observarRevelar(elementos) {
  if (!("IntersectionObserver" in window)) {
    elementos.forEach((el) => el.classList.add("visible"));
    return;
  }
  if (!observadorRevelar) {
    observadorRevelar = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("visible");
          observadorRevelar.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });
  }
  elementos.forEach((el) => observadorRevelar.observe(el));
}

/* ---------- 4. Contadores animados ---------- */
function animarContador(el) {
  const final = Number(el.dataset.contar) || 0;
  const duracion = 1400;
  const inicio = performance.now();
  const paso = (ahora) => {
    const t = Math.min((ahora - inicio) / duracion, 1);
    const suave = 1 - Math.pow(1 - t, 3); // ease-out
    el.textContent = Math.round(final * suave);
    if (t < 1) requestAnimationFrame(paso);
  };
  requestAnimationFrame(paso);
}
function iniciarContadores() {
  const contadores = $$("[data-contar]");
  if (!contadores.length) return;
  if (!("IntersectionObserver" in window)) { contadores.forEach(animarContador); return; }
  const obs = new IntersectionObserver((entradas) => {
    entradas.forEach((e) => {
      if (e.isIntersecting) { animarContador(e.target); obs.unobserve(e.target); }
    });
  }, { threshold: 0.6 });
  contadores.forEach((c) => obs.observe(c));
}

/* ---------- 5. Efecto máquina de escribir ---------- */
function iniciarTipeo() {
  const el = $("[data-tipeo]");
  if (!el) return;
  const frases = JSON.parse(el.dataset.tipeo);
  let f = 0, letra = 0, borrando = false;
  const escribir = () => {
    const frase = frases[f];
    el.textContent = frase.slice(0, letra);
    if (!borrando && letra < frase.length) { letra++; setTimeout(escribir, 75); }
    else if (!borrando) { borrando = true; setTimeout(escribir, 1800); }
    else if (letra > 0) { letra--; setTimeout(escribir, 35); }
    else { borrando = false; f = (f + 1) % frases.length; setTimeout(escribir, 300); }
  };
  escribir();
}

/* ---------- 6. Tarjetas con inclinación 3D y brillo que sigue al mouse ---------- */
function iniciarInclinacion() {
  $$("[data-inclinar]").forEach((tarjeta) => {
    tarjeta.addEventListener("mousemove", (ev) => {
      const r = tarjeta.getBoundingClientRect();
      const x = (ev.clientX - r.left) / r.width;
      const y = (ev.clientY - r.top) / r.height;
      tarjeta.style.setProperty("--mx", x * 100 + "%");
      tarjeta.style.setProperty("--my", y * 100 + "%");
      tarjeta.style.transform = `perspective(900px) rotateX(${(0.5 - y) * 6}deg) rotateY(${(x - 0.5) * 8}deg) translateY(-4px)`;
    });
    tarjeta.addEventListener("mouseleave", () => { tarjeta.style.transform = ""; });
  });
}

/* ---------- 7. Página principal: estadísticas calculadas con los datos ---------- */
function llenarEstadisticas() {
  const datos = window.PORTAFOLIO || {};
  const todas = Object.values(datos).flatMap((e) => e.actividades || []);
  const valores = {
    actividades: todas.length,
    sitios: todas.filter((a) => a.tipo === "sitio").length,
    unidades: Object.keys(UNIDADES).length,
    integrantes: Object.keys(datos).length || 2
  };
  $$("[data-stat]").forEach((el) => { el.dataset.contar = valores[el.dataset.stat] ?? 0; });
  // Cantidad de actividades de cada estudiante en su tarjeta
  $$("[data-total-de]").forEach((el) => {
    const est = datos[el.dataset.totalDe];
    el.textContent = est ? est.actividades.length : 0;
  });
}

/* ---------- 8. Página del estudiante: dibuja perfil y actividades ---------- */
function crearTarjeta(act) {
  const u = UNIDADES[act.unidad];
  const tipo = TIPOS[act.tipo] || TIPOS.sitio;
  const vista = act.vista.startsWith("http") ? act.vista : act.carpeta + act.vista;
  const chips = act.tecnologias.map((t) => `<span class="chip" style="--c:${COLOR_TEC[t] || "var(--violeta)"}">${t}</span>`).join("");
  const grupal = act.grupal ? `<span class="chip" style="--c:var(--texto-2)"><i class="bi bi-people"></i>${escaparHTML(act.grupal)}</span>` : "";
  const textoBuscar = normalizar([act.titulo, act.descripcion, act.tecnologias.join(" "), u.nombre, tipo.texto].join(" "));

  const art = document.createElement("article");
  art.className = "actividad vidrio revelar";
  art.style.setProperty("--c", u.color);
  art.dataset.unidad = act.unidad;
  art.dataset.texto = textoBuscar;
  art.id = "act-" + act.num;
  art.innerHTML = `
    <span class="marca-num" aria-hidden="true">${act.num}</span>
    <div class="miniatura" data-ampliar="${act.captura}" role="button" tabindex="0" aria-label="Ampliar captura de ${escaparHTML(act.titulo)}">
      <div class="barrita"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i>
        <span>${escaparHTML(act.vista.startsWith("http") ? act.vista.replace(/^https?:\/\//, "") : act.carpeta.replace("actividades/", "") + act.vista)}</span></div>
      <div class="foto">
        <img src="${act.captura}" alt="Captura de pantalla: ${escaparHTML(act.titulo)}" loading="lazy">
        <span class="tipo"><i class="bi ${tipo.icono}"></i> ${tipo.texto}</span>
        <span class="lupa"><i class="bi bi-arrows-angle-expand"></i></span>
      </div>
    </div>
    <div class="d-flex flex-column position-relative">
      <span class="numero-act">Actividad ${act.num} · Unidad ${act.unidad}</span>
      <h3>${escaparHTML(act.titulo)}</h3>
      <p>${escaparHTML(act.descripcion)}</p>
      <div class="meta mb-3">${chips}${grupal}
        <span class="fecha ms-1"><i class="bi bi-calendar3"></i> ${formatearFecha(act.fecha)}</span>
      </div>
      <div class="acciones mt-auto">
        <a class="btn-dj btn-dj-primario btn-dj-sm" href="${vista}" target="_blank" rel="noopener">
          <i class="bi bi-eye"></i> Vista previa</a>
        <button class="btn-dj btn-dj-borde btn-dj-sm" type="button" data-detalle="${act.num}">
          <i class="bi bi-info-circle"></i> Detalles</button>
      </div>
    </div>`;
  return art;
}

function iniciarPaginaEstudiante() {
  const contenedor = $("#listaActividades");
  if (!contenedor) return;
  const clave = contenedor.dataset.estudiante;
  const datos = (window.PORTAFOLIO || {})[clave];
  if (!datos) return;
  const actividades = [...datos.actividades].sort((a, b) => a.unidad - b.unidad || a.fecha.localeCompare(b.fecha));

  // Contadores del perfil
  const conteo = { total: actividades.length, sitios: actividades.filter((a) => a.tipo === "sitio").length, docs: actividades.filter((a) => a.tipo === "documento").length };
  $$("[data-perfil]").forEach((el) => { el.dataset.contar = conteo[el.dataset.perfil] ?? 0; });

  // Anillo: porcentaje de unidades con al menos un trabajo
  const anillo = $("#anilloValor");
  if (anillo) {
    const conTrabajo = Object.keys(UNIDADES).filter((n) => actividades.some((a) => a.unidad == n)).length;
    const pct = Math.round((conTrabajo / Object.keys(UNIDADES).length) * 100);
    const largo = 2 * Math.PI * 52;
    anillo.style.strokeDasharray = largo;
    anillo.style.strokeDashoffset = largo;
    setTimeout(() => { anillo.style.strokeDashoffset = largo * (1 - pct / 100); }, 400);
    $("#anilloTexto").dataset.contar = pct;
  }

  // Barras de progreso por unidad
  const barras = $("#barrasUnidades");
  if (barras) {
    const max = Math.max(1, ...Object.keys(UNIDADES).map((n) => actividades.filter((a) => a.unidad == n).length));
    barras.innerHTML = Object.entries(UNIDADES).map(([n, u]) => {
      const cant = actividades.filter((a) => a.unidad == n).length;
      return `<div class="barra-unidad" style="--c:${u.color}">
        <div class="fila"><span>U${n} · ${u.nombre}</span><span class="texto-2">${cant} act.</span></div>
        <div class="pista"><div class="relleno" data-ancho="${(cant / max) * 100}"></div></div></div>`;
    }).join("");
    setTimeout(() => $$(".relleno", barras).forEach((r) => { r.style.width = r.dataset.ancho + "%"; }), 300);
  }

  // Botones de filtro
  const filtros = $("#filtros");
  filtros.innerHTML = `<button class="filtro activo" data-filtro="todas">Todas <span class="opacity-75">(${actividades.length})</span></button>` +
    Object.entries(UNIDADES).map(([n, u]) => {
      const cant = actividades.filter((a) => a.unidad == n).length;
      return cant ? `<button class="filtro" style="--c:${u.color}" data-filtro="${n}">U${n} ${u.corto} <span class="opacity-75">(${cant})</span></button>` : "";
    }).join("");

  // Bloques por unidad con su línea de tiempo
  Object.entries(UNIDADES).forEach(([n, u]) => {
    const deLaUnidad = actividades.filter((a) => a.unidad == n);
    if (!deLaUnidad.length) return;
    const bloque = document.createElement("section");
    bloque.className = "bloque-unidad";
    bloque.dataset.bloque = n;
    bloque.style.setProperty("--c", u.color);
    bloque.innerHTML = `<div class="cabecera-unidad revelar"><span class="num">U${n}</span>
      <div><h2>${u.nombre}</h2><small>${deLaUnidad.length} actividad${deLaUnidad.length > 1 ? "es" : ""}</small></div>
      <i class="bi ${u.icono} ms-auto fs-3" style="color:${u.color}"></i></div><div class="linea"></div>`;
    const linea = $(".linea", bloque);
    deLaUnidad.forEach((act) => linea.appendChild(crearTarjeta(act)));
    contenedor.appendChild(bloque);
  });
  observarRevelar($$(".revelar", contenedor));

  // Filtrar por unidad y por texto al mismo tiempo
  let unidadActiva = "todas";
  const buscador = $("#buscador");
  const contador = $("#contadorResultados");
  const sinResultados = $("#sinResultados");
  const aplicarFiltros = () => {
    const consulta = normalizar(buscador.value.trim());
    let visibles = 0;
    $$(".actividad", contenedor).forEach((tarjeta) => {
      const okUnidad = unidadActiva === "todas" || tarjeta.dataset.unidad === unidadActiva;
      const okTexto = !consulta || tarjeta.dataset.texto.includes(consulta);
      const mostrar = okUnidad && okTexto;
      tarjeta.classList.toggle("oculta", !mostrar);
      if (mostrar) { visibles++; tarjeta.classList.add("visible"); }
    });
    $$(".bloque-unidad", contenedor).forEach((b) => {
      b.style.display = $$(".actividad:not(.oculta)", b).length ? "" : "none";
    });
    contador.textContent = `${visibles} de ${actividades.length}`;
    sinResultados.style.display = visibles ? "none" : "block";
  };
  filtros.addEventListener("click", (ev) => {
    const boton = ev.target.closest(".filtro");
    if (!boton) return;
    $$(".filtro", filtros).forEach((b) => b.classList.remove("activo"));
    boton.classList.add("activo");
    unidadActiva = boton.dataset.filtro;
    aplicarFiltros();
  });
  buscador.addEventListener("input", aplicarFiltros);
  aplicarFiltros();

  // Modal de detalles
  const modalEl = $("#modalDetalle");
  const modal = window.bootstrap ? new bootstrap.Modal(modalEl) : null;
  contenedor.addEventListener("click", (ev) => {
    const boton = ev.target.closest("[data-detalle]");
    if (!boton) return;
    const act = actividades.find((a) => a.num === boton.dataset.detalle);
    llenarModal(act);
    if (modal) modal.show();
  });
  modalEl.addEventListener("hidden.bs.modal", () => { $("#modalVista").innerHTML = ""; });
}

function llenarModal(act) {
  const u = UNIDADES[act.unidad];
  const vista = act.vista.startsWith("http") ? act.vista : act.carpeta + act.vista;
  $("#modalTitulo").textContent = act.titulo;
  $("#modalSub").innerHTML = `<span class="chip" style="--c:${u.color}">U${act.unidad} · ${u.nombre}</span>
    <span class="fecha texto-3 small ms-2"><i class="bi bi-calendar3"></i> ${formatearFecha(act.fecha)}</span>`;
  $("#modalDescripcion").textContent = act.descripcion;
  $("#modalPuntos").innerHTML = (act.detalle || []).map((d) => `<li>${escaparHTML(d)}</li>`).join("");

  // Vista previa embebida: los repositorios de GitHub no se pueden mostrar en un iframe
  const zona = $("#modalVista");
  if (act.tipo === "enlace") {
    zona.innerHTML = `<div class="vidrio p-4 text-center"><i class="bi bi-github fs-1"></i>
      <p class="texto-2 mt-2 mb-3">Este trabajo vive en GitHub. Ábrelo en una pestaña nueva para ver el repositorio.</p>
      <a class="btn-dj btn-dj-primario" href="${vista}" target="_blank" rel="noopener"><i class="bi bi-box-arrow-up-right"></i> Abrir repositorio</a></div>`;
  } else {
    zona.innerHTML = `<div class="marco-vista"><div class="barra-nav"><i style="background:#ff5f57"></i><i style="background:#febc2e"></i><i style="background:#28c840"></i>
      <span class="url">${escaparHTML(vista)}</span></div>
      <iframe src="${vista}" title="Vista previa de ${escaparHTML(act.titulo)}" loading="lazy"></iframe></div>`;
  }

  // Archivos y enlaces extra
  const enlaces = [{ texto: "Abrir en pestaña nueva", url: vista, icono: "bi-box-arrow-up-right" }, ...(act.extras || [])];
  $("#modalEnlaces").innerHTML = enlaces.map((e) =>
    `<a class="btn-dj btn-dj-borde btn-dj-sm" href="${e.url}" target="_blank" rel="noopener"><i class="bi ${e.icono || "bi-link-45deg"}"></i> ${escaparHTML(e.texto)}</a>`).join("");

  // Capturas adicionales
  const galeria = $("#modalGaleria");
  galeria.innerHTML = (act.galeria || []).map((g) =>
    `<div class="col-sm-6"><img src="${g.src}" alt="${escaparHTML(g.texto)}" data-ampliar="${g.src}" loading="lazy"><small class="texto-3 d-block mt-1">${escaparHTML(g.texto)}</small></div>`).join("");
  galeria.parentElement.style.display = (act.galeria || []).length ? "" : "none";
}

/* ---------- 9. Visor de imágenes ampliadas ---------- */
function iniciarVisor() {
  const visor = $("#visor");
  if (!visor) return;
  const img = $("img", visor);
  const abrir = (src) => { img.src = src; visor.classList.add("abierto"); };
  document.addEventListener("click", (ev) => {
    const el = ev.target.closest("[data-ampliar]");
    if (el) abrir(el.dataset.ampliar);
  });
  document.addEventListener("keydown", (ev) => {
    if (ev.key === "Escape") visor.classList.remove("abierto");
    if (ev.key === "Enter" && document.activeElement.matches(".miniatura[data-ampliar]")) abrir(document.activeElement.dataset.ampliar);
  });
  visor.addEventListener("click", () => visor.classList.remove("abierto"));
}

/* ---------- 10. Marcar el enlace activo del menú y cerrar menú móvil ---------- */
function iniciarMenu() {
  const enlaces = $$(".navbar-dj .nav-link[href^='#']");
  const secciones = enlaces.map((a) => $(a.getAttribute("href"))).filter(Boolean);
  if (secciones.length && "IntersectionObserver" in window) {
    const obs = new IntersectionObserver((entradas) => {
      entradas.forEach((e) => {
        if (e.isIntersecting) {
          enlaces.forEach((a) => a.classList.toggle("active", a.getAttribute("href") === "#" + e.target.id));
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    secciones.forEach((s) => obs.observe(s));
  }
  const colapso = $("#menuPrincipal");
  $$(".navbar-dj .nav-link").forEach((a) => a.addEventListener("click", () => {
    if (colapso && colapso.classList.contains("show") && window.bootstrap) bootstrap.Collapse.getOrCreateInstance(colapso).hide();
  }));
}

/* ---------- 11. Partículas conectadas en el fondo (canvas) ---------- */
function iniciarParticulas() {
  const lienzo = $("#particulas");
  if (!lienzo || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const ctx = lienzo.getContext("2d");
  let puntos = [], ancho = 0, alto = 0, color = "#ff3b3b";
  const mouse = { x: -999, y: -999 };

  const leerColor = () => { color = getComputedStyle(document.documentElement).getPropertyValue("--violeta").trim() || color; };
  const ajustar = () => {
    const dpr = Math.min(devicePixelRatio || 1, 2);
    ancho = innerWidth; alto = innerHeight;
    lienzo.width = ancho * dpr; lienzo.height = alto * dpr;
    lienzo.style.width = ancho + "px"; lienzo.style.height = alto + "px";
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    const cantidad = Math.min(70, Math.floor((ancho * alto) / 22000));
    puntos = Array.from({ length: cantidad }, () => ({
      x: Math.random() * ancho, y: Math.random() * alto,
      vx: (Math.random() - 0.5) * 0.35, vy: (Math.random() - 0.5) * 0.35, r: Math.random() * 1.6 + 0.6
    }));
  };
  const dibujar = () => {
    ctx.clearRect(0, 0, ancho, alto);
    for (const p of puntos) {
      p.x += p.vx; p.y += p.vy;
      if (p.x < 0 || p.x > ancho) p.vx *= -1;
      if (p.y < 0 || p.y > alto) p.vy *= -1;
    }
    ctx.fillStyle = color;
    ctx.strokeStyle = color;
    for (let i = 0; i < puntos.length; i++) {
      const a = puntos[i];
      ctx.globalAlpha = 0.8;
      ctx.beginPath(); ctx.arc(a.x, a.y, a.r, 0, Math.PI * 2); ctx.fill();
      for (let j = i + 1; j < puntos.length; j++) {
        const b = puntos[j];
        const d = Math.hypot(a.x - b.x, a.y - b.y);
        if (d < 130) {
          ctx.globalAlpha = (1 - d / 130) * 0.25;
          ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(b.x, b.y); ctx.stroke();
        }
      }
      const dm = Math.hypot(a.x - mouse.x, a.y - mouse.y);
      if (dm < 170) {
        ctx.globalAlpha = (1 - dm / 170) * 0.5;
        ctx.beginPath(); ctx.moveTo(a.x, a.y); ctx.lineTo(mouse.x, mouse.y); ctx.stroke();
      }
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(dibujar);
  };
  addEventListener("resize", ajustar);
  addEventListener("mousemove", (e) => { mouse.x = e.clientX; mouse.y = e.clientY; });
  // Si se cambia el tema, el color de las partículas se actualiza
  new MutationObserver(leerColor).observe(document.documentElement, { attributes: true, attributeFilter: ["data-tema"] });
  leerColor(); ajustar(); dibujar();
}

/* ---------- 12. Luz que sigue al cursor y foco dentro de las tarjetas ---------- */
function iniciarLuzCursor() {
  const luz = $(".luz-cursor");
  addEventListener("mousemove", (e) => {
    if (luz) { luz.style.left = e.clientX + "px"; luz.style.top = e.clientY + "px"; }
    const tarjeta = e.target.closest && e.target.closest(".actividad");
    if (tarjeta) {
      const r = tarjeta.getBoundingClientRect();
      tarjeta.style.setProperty("--mx", e.clientX - r.left + "px");
      tarjeta.style.setProperty("--my", e.clientY - r.top + "px");
    }
  }, { passive: true });
}

/* ---------- 13. Navbar compacta al bajar ---------- */
function iniciarNavbarCompacta() {
  const nav = $(".navbar-dj");
  if (!nav) return;
  const revisar = () => nav.classList.toggle("compacta", scrollY > 40);
  addEventListener("scroll", revisar, { passive: true });
  revisar();
}

/* ---------- Arranque ---------- */
document.addEventListener("DOMContentLoaded", () => {
  iniciarTema();
  iniciarScroll();
  iniciarMenu();
  llenarEstadisticas();
  iniciarPaginaEstudiante();
  iniciarContadores();
  iniciarTipeo();
  iniciarInclinacion();
  iniciarVisor();
  iniciarParticulas();
  iniciarLuzCursor();
  iniciarNavbarCompacta();
  observarRevelar($$(".revelar"));
  const anio = $("#anio");
  if (anio) anio.textContent = new Date().getFullYear();
});

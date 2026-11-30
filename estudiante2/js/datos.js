/* =========================================================
   Datos de las actividades de Kevin Rossel Figueroa (Estudiante 2)

   ¿Cómo agrego una actividad?
   1. Crea su carpeta en actividades/  (ej. actividades/actividad23-nueva/)
      y pon dentro el index.html de la práctica y su carpeta img/.
   2. Guarda una captura en img/capturas/ (ej. img/capturas/actividad23.jpg, 1280x800).
   3. Copia uno de los bloques { ... } de abajo, pégalo al final de la lista
      y cambia los campos:
        num, unidad (1-5), tipo ("sitio" | "documento" | "enlace"), fecha (AAAA-MM-DD),
        titulo, tecnologias, descripcion, detalle, carpeta, vista, captura.
   La página se arma sola: filtros, buscador, contadores y barras por unidad.
   ========================================================= */
window.PORTAFOLIO = window.PORTAFOLIO || {};

window.PORTAFOLIO.estudiante2 = {
  nombre: "Kevin Rossel Figueroa",
  actividades: [
    /* ---------------- Unidad 1 · Fundamentos de la web ---------------- */
    {
      num: "01", unidad: 1, tipo: "documento", fecha: "2026-08-10",
      titulo: "Internet y la web",
      tecnologias: ["Investigación", "Redes"],
      descripcion: "Práctico inicial de la materia: obtuve la dirección IP de varios sitios conocidos, revisé ejemplos de sistemas web y clasifiqué páginas según su propósito.",
      detalle: [
        "Direcciones IP de páginas como YouTube, Google, Canva, ChatGPT, DuckDuckGo, Coursera, Twitch y Spotify",
        "Diferencia entre una página web y un sistema web, con ejemplos",
        "Navegadores web y sus características",
        "Clasificación de páginas web por tipo y finalidad"
      ],
      carpeta: "actividades/actividad01-internet-web/", vista: "docs/internet-y-web.pdf",
      captura: "img/capturas/actividad01.jpg"
    },
    {
      num: "02", unidad: 1, tipo: "documento", fecha: "2026-08-13",
      titulo: "Tipos de hosting: VPS y Cloud",
      tecnologias: ["Investigación", "Infografía"],
      grupal: "Trabajo en grupo",
      descripcion: "Informe grupal sobre hosting VPS y Cloud Hosting: características, ventajas, desventajas, proveedores y precios, acompañado de una infografía comparativa.",
      detalle: [
        "Comparación entre hosting VPS y Cloud Hosting",
        "Ventajas, desventajas y casos de uso de cada uno",
        "Proveedores reales y precios de adquisición",
        "Infografía vertical con el resumen del tema"
      ],
      carpeta: "actividades/actividad02-tipos-hosting/", vista: "docs/informe-vps-cloud-hosting.pdf",
      captura: "img/capturas/actividad02.jpg",
      galeria: [{ src: "actividades/actividad02-tipos-hosting/img/infografia-hosting.jpg", texto: "Infografía: VPS vs Cloud Hosting" }]
    },
    {
      num: "03", unidad: 1, tipo: "documento", fecha: "2026-08-21",
      titulo: "Lenguajes de programación del frontend",
      tecnologias: ["Investigación", "HTML", "CSS", "JavaScript"],
      descripcion: "Investigación sobre los lenguajes que se usan del lado del cliente: qué es cada uno, sus características, ventajas y desventajas.",
      detalle: [
        "HTML como lenguaje de marcado y no de programación: etiquetas y estructura",
        "Novedades de HTML5: elementos semánticos y soporte de video y audio",
        "CSS y JavaScript dentro del frontend",
        "Ventajas y desventajas de cada lenguaje"
      ],
      carpeta: "actividades/actividad03-lenguajes-programacion/", vista: "docs/lenguajes-de-programacion.pdf",
      captura: "img/capturas/actividad03.jpg"
    },
    {
      num: "05", unidad: 1, tipo: "documento", fecha: "2026-09-03",
      titulo: "Resolución de cuestionarios: servidores y servicios de red",
      tecnologias: ["Investigación", "Redes"],
      descripcion: "Documento de 19 páginas con la resolución de los cuestionarios sobre servidores y servicios de red vistos en la Unidad 1.",
      detalle: [
        "Servidor VPN: túnel cifrado, acceso remoto seguro y protección en redes públicas",
        "Preguntas resueltas sobre los distintos tipos de servidores",
        "Servicios de red y su función dentro de una infraestructura",
        "Formato de informe académico con carátula institucional"
      ],
      carpeta: "actividades/actividad05-resolucion-cuestionarios/", vista: "docs/resolucion-de-cuestionarios.pdf",
      captura: "img/capturas/actividad05.jpg"
    },

    /* ---------------- Unidad 2 · HTML y CSS ---------------- */
    {
      num: "04", unidad: 2, tipo: "sitio", fecha: "2026-08-31",
      titulo: "HTML práctica 1: etiquetas básicas",
      tecnologias: ["HTML"],
      descripcion: "Primera práctica de HTML puro: encabezados, listas e imágenes para reconocer cómo se estructura una página sin usar CSS.",
      detalle: [
        "Encabezados h1 y h2 para jerarquizar el contenido",
        "Listas ordenadas y desordenadas",
        "Inserción de imágenes locales y por URL con el atributo width",
        "Enlace que abre una imagen en su tamaño original"
      ],
      carpeta: "actividades/actividad04-html-practica1/", vista: "index.html",
      captura: "img/capturas/actividad04.jpg"
    },
    {
      num: "06", unidad: 2, tipo: "sitio", fecha: "2026-09-11",
      titulo: "Práctica de tablas y formularios",
      tecnologias: ["HTML"],
      descripcion: "Página de ejemplos con tablas y formularios en HTML, trabajando los distintos tipos de campo que ofrece el lenguaje.",
      detalle: [
        "Tablas con encabezado, filas y celdas",
        "Formulario con campos de texto, select y textarea",
        "Uso de etiquetas y atributos propios de los formularios",
        "Organización del contenido bajo un título principal"
      ],
      carpeta: "actividades/actividad06-table-forms/", vista: "index.html",
      captura: "img/capturas/actividad06.jpg",
      galeria: [{ src: "actividades/actividad06-table-forms/img/captura-original.png", texto: "Captura entregada en Teams" }]
    },
    {
      num: "07", unidad: 2, tipo: "sitio", fecha: "2026-09-14",
      titulo: "CSS y la etiqueta style",
      tecnologias: ["HTML", "CSS"],
      descripcion: "Práctica sobre las formas de incluir CSS en HTML y los selectores básicos, aplicando estilos con la etiqueta style dentro del documento.",
      detalle: [
        "Selector por nombre de etiqueta (table, input)",
        "Selector por identificador con el símbolo # y el atributo id",
        "Colores con rgb() y nombres de color",
        "Estilos aplicados a una tabla y a un formulario de la misma página"
      ],
      carpeta: "actividades/actividad07-css-style/", vista: "index.html",
      captura: "img/capturas/actividad07.jpg",
      extras: [{ texto: "Apuntes de clase (PDF)", url: "actividades/actividad07-css-style/docs/apuntes-doctype.pdf", icono: "bi-file-earmark-pdf" }],
      galeria: [{ src: "actividades/actividad07-css-style/img/captura-original.png", texto: "Captura entregada en Teams" }]
    },
    {
      num: "08", unidad: 2, tipo: "documento", fecha: "2026-09-14",
      titulo: "Auditoría HTML: Banco Nacional de Bolivia",
      tecnologias: ["HTML", "Investigación"],
      descripcion: "Auditoría del código HTML del sitio del Banco Nacional de Bolivia, revisando cómo está construida la página de una empresa real.",
      detalle: [
        "Revisión de la estructura HTML del sitio del BNB",
        "Identificación de etiquetas y elementos utilizados",
        "Observaciones sobre el marcado de la página",
        "Informe de 6 páginas con capturas del análisis"
      ],
      carpeta: "actividades/actividad08-auditoria-html/", vista: "docs/auditoria-banco-nacional-bolivia.pdf",
      captura: "img/capturas/actividad08.jpg"
    },
    {
      num: "09", unidad: 2, tipo: "sitio", fecha: "2026-09-17",
      titulo: "CSS en archivo externo y más reglas",
      tecnologias: ["HTML", "CSS"],
      descripcion: "Práctica que separa los estilos del HTML: las reglas viven en hojas .css externas enlazadas con link, sobre una tabla de productos con imágenes.",
      detalle: [
        "Hojas de estilo externas (estilos.css y estilo2.css) enlazadas con la etiqueta link",
        "Tabla de productos con columnas de descripción e imagen",
        "Imágenes locales en formato .webp y .jpg",
        "Más reglas y selectores de CSS aplicados al mismo documento"
      ],
      carpeta: "actividades/actividad09-css-archivo-externo/", vista: "index.html",
      captura: "img/capturas/actividad09.jpg",
      galeria: [{ src: "actividades/actividad09-css-archivo-externo/img/captura-original.png", texto: "Captura entregada en Teams" }]
    },
    {
      num: "10", unidad: 2, tipo: "sitio", fecha: "2026-09-18",
      titulo: "Modelo de cajas",
      tecnologias: ["HTML", "CSS"],
      descripcion: "Ejemplos del modelo de cajas de CSS: cómo el contenido, el padding, el borde y el margen forman cada caja de la página.",
      detalle: [
        "Caja de texto con sus propiedades de contenido y espaciado",
        "Uso de padding, borde y margen sobre un mismo bloque",
        "Lista y contenido propio dentro de la caja",
        "Imagen local acompañando el ejemplo"
      ],
      carpeta: "actividades/actividad10-modelo-cajas/", vista: "index.html",
      captura: "img/capturas/actividad10.jpg"
    },
    {
      num: "11", unidad: 2, tipo: "documento", fecha: "2026-09-23",
      titulo: "Color, tipografía e iconografía en HTML y CSS",
      tecnologias: ["Investigación", "HTML", "CSS"],
      descripcion: "Investigación de 23 páginas sobre el uso del color, la tipografía y la iconografía en la web, acompañada de tres ejemplos funcionales en HTML y CSS.",
      detalle: [
        "El color en CSS: propiedades color y background-color, y el modelo aditivo RGB",
        "Tipografía web: familias, pesos y pilas de respaldo (font stack)",
        "Iconografía con librerías de íconos y su integración en la página",
        "Tres ejemplos prácticos: color, tipografía e iconografía"
      ],
      carpeta: "actividades/actividad11-color-tipografia-iconografia/", vista: "docs/investigacion-color-tipografia-iconografia.pdf",
      captura: "img/capturas/actividad11.jpg",
      extras: [
        { texto: "Ejemplo 1: color", url: "actividades/actividad11-color-tipografia-iconografia/ejemplos/01-color.html", icono: "bi-palette" },
        { texto: "Ejemplo 2: tipografía", url: "actividades/actividad11-color-tipografia-iconografia/ejemplos/02-tipografia.html", icono: "bi-fonts" },
        { texto: "Ejemplo 3: iconografía", url: "actividades/actividad11-color-tipografia-iconografia/ejemplos/03-iconografia.html", icono: "bi-emoji-smile" }
      ]
    },

    /* ---------------- Unidad 3 · Bootstrap ---------------- */
    {
      num: "12", unidad: 3, tipo: "sitio", fecha: "2026-10-09",
      titulo: "Bootstrap 1: primeros componentes",
      tecnologias: ["HTML", "CSS", "Bootstrap"],
      descripcion: "Primer contacto con Bootstrap: se enlaza el framework a la página y se prueban sus componentes y utilidades sobre una plantilla de ejemplo.",
      detalle: [
        "Enlace de Bootstrap a la página (CSS y bundle de JavaScript)",
        "Componentes de ejemplo sobre la plantilla base del framework",
        "Botones y secciones con las clases utilitarias de Bootstrap",
        "Imágenes locales insertadas dentro del diseño"
      ],
      carpeta: "actividades/actividad12-bootstrap1/", vista: "index.html",
      captura: "img/capturas/actividad12.jpg"
    },
    {
      num: "13", unidad: 3, tipo: "sitio", fecha: "2026-10-12",
      titulo: "Bootstrap en local",
      tecnologias: ["HTML", "CSS", "Bootstrap"],
      descripcion: "Práctica de instalación de Bootstrap en local: el framework se descarga y se enlaza desde las carpetas css/ y js/ del propio proyecto, sin depender de un CDN. La entrega quedó con el enlazado y las imágenes, pero sin contenido visible en el body.",
      detalle: [
        "Descarga de Bootstrap 5 y copia dentro del proyecto (css/ y js/)",
        "Enlace de bootstrap.min.css con la etiqueta link",
        "Carga de bootstrap.bundle.min.js con la etiqueta script y el atributo src",
        "Script propio embebido para probar JavaScript en la misma página",
        "9 imágenes de lugares de Bolivia listas en img/, pero el body quedó vacío: la captura muestra lo que sí se entregó"
      ],
      carpeta: "actividades/actividad13-bootstrap-local-ia/", vista: "index.html",
      captura: "img/capturas/actividad13.jpg"
    },
    {
      num: "14", unidad: 3, tipo: "sitio", fecha: "2026-10-15",
      titulo: "Álbum de recetas con Bootstrap",
      tecnologias: ["HTML", "CSS", "Bootstrap"],
      descripcion: "Sitio de un álbum de recetas del mundo armado con los componentes de Bootstrap: barra de navegación, portada y una grilla de tarjetas con nueve platos.",
      detalle: [
        "Navbar con botón desplegable para pantallas pequeñas",
        "Portada con título, descripción y botones de acción",
        "Grilla de tarjetas con imagen, nombre y datos de cada receta",
        "Bootstrap cargado en local desde las carpetas css/ y js/"
      ],
      carpeta: "actividades/actividad14-bootstrap-examples/", vista: "index.html",
      captura: "img/capturas/actividad14.jpg"
    },
    {
      num: "15", unidad: 3, tipo: "enlace", fecha: "2026-10-16",
      titulo: "Infografía de Bootstrap",
      tecnologias: ["Bootstrap", "Infografía"],
      descripcion: "Infografía sobre Bootstrap elaborada en Canva, con el resumen visual de qué es el framework y cómo se usa.",
      detalle: [
        "Infografía diseñada en Canva",
        "Resumen visual de las características de Bootstrap",
        "Entrega mediante el enlace público al diseño"
      ],
      carpeta: "actividades/actividad15-infografia-bootstrap/", vista: "https://canva.link/4903dc4mqd6jeuk",
      captura: "img/capturas/actividad15.jpg",
      extras: [{ texto: "Documento entregado (PDF)", url: "actividades/actividad15-infografia-bootstrap/docs/enlace-infografia.pdf", icono: "bi-file-earmark-pdf" }]
    },

    /* ---------------- Unidad 4 · JavaScript y DOM ---------------- */
    {
      num: "16", unidad: 4, tipo: "sitio", fecha: "2026-10-23",
      titulo: "Selectores en JavaScript: Explorando el Sistema Solar",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      descripcion: "Sitio sobre el sistema solar que sirve de laboratorio para los selectores del DOM: cada botón aplica un selector distinto y muestra el resultado en pantalla.",
      detalle: [
        "getElementById para seleccionar un único elemento por su id",
        "getElementsByClassName y getElementsByTagName para colecciones de elementos",
        "querySelector y querySelectorAll vistos en clase",
        "Botones que cambian texto y estilos de los planetas al hacer clic"
      ],
      carpeta: "actividades/actividad16-selectores-js/", vista: "index.html",
      captura: "img/capturas/actividad16.jpg",
      extras: [{ texto: "Informe (PDF)", url: "actividades/actividad16-selectores-js/docs/informe-selectores-js.pdf", icono: "bi-file-earmark-pdf" }]
    },
    {
      num: "17", unidad: 4, tipo: "sitio", fecha: "2026-11-05",
      titulo: "Manipulando el DOM: sitio de datos personales",
      tecnologias: ["HTML", "CSS", "JavaScript", "Bootstrap"],
      descripcion: "Sitio personal de varias páginas (perfil, formación, experiencia, proyectos y referencias) donde JavaScript manipula el DOM para dar vida a la interfaz.",
      detalle: [
        "Páginas enlazadas: perfil, formación, experiencia, proyectos y referencias",
        "Manipulación del DOM con JavaScript sobre los elementos de la página",
        "Bootstrap y Bootstrap Icons cargados en local desde vendor/",
        "Imágenes propias en formato SVG dentro del proyecto"
      ],
      carpeta: "actividades/actividad17-manipulando-dom/", vista: "index.html",
      captura: "img/capturas/actividad17.jpg",
      extras: [
        { texto: "Informe (PDF)", url: "actividades/actividad17-manipulando-dom/docs/informe-manipulando-el-dom.pdf", icono: "bi-file-earmark-pdf" },
        { texto: "Sitio publicado", url: "https://kevinrosselfigueroa.rf.gd/?i=1", icono: "bi-globe" }
      ]
    },
    {
      num: "18", unidad: 4, tipo: "documento", fecha: "2026-11-09",
      titulo: "Mapa mental: consumo de APIs",
      tecnologias: ["JavaScript", "Investigación"],
      descripcion: "Mapa mental sobre el consumo de APIs desde JavaScript, con los conceptos de la unidad organizados de forma visual.",
      detalle: [
        "Mapa mental con los conceptos del consumo de APIs",
        "Organización visual de los temas de la Unidad 4",
        "Entregado como imagen de alta resolución"
      ],
      carpeta: "actividades/actividad18-mapas-mentales-apis/", vista: "docs/mapa-mental-consumo-apis.pdf",
      captura: "img/capturas/actividad18.jpg",
      galeria: [{ src: "actividades/actividad18-mapas-mentales-apis/img/mapa-mental-apis.jpeg", texto: "Mapa mental: consumo de APIs" }]
    },

    /* ---------------- Unidad 5 · Git y GitHub ---------------- */
    {
      num: "19", unidad: 5, tipo: "documento", fecha: "2026-11-16",
      titulo: "Sistemas de control de versiones",
      tecnologias: ["Git", "GitHub", "Infografía"],
      descripcion: "Infografía sobre Git como sistema de control de versiones distribuido, más las capturas de mis cuentas de GitHub y GitLab ya configuradas.",
      detalle: [
        "Qué es Git, su año de creación y la diferencia entre Git y GitHub",
        "Características: distribuido, rápido, ramas ligeras, integridad y software libre",
        "Flujo de un cambio: working dir, staging, repositorio local y remoto",
        "Comandos básicos y flujo de trabajo en equipo con ramas y pull requests"
      ],
      carpeta: "actividades/actividad19-control-versiones/", vista: "docs/infografia-git.pdf",
      captura: "img/capturas/actividad19.jpg",
      galeria: [
        { src: "actividades/actividad19-control-versiones/img/cuenta-github.png", texto: "Mi cuenta de GitHub" },
        { src: "actividades/actividad19-control-versiones/img/cuenta-gitlab.png", texto: "Mi cuenta de GitLab" }
      ]
    },
    {
      num: "20", unidad: 5, tipo: "enlace", fecha: "2026-11-20",
      titulo: "Repositorio en GitHub",
      tecnologias: ["Git", "GitHub"],
      descripcion: "Creación de un repositorio público en GitHub y subida del proyecto de la Unidad 4 con sus commits, siguiendo el flujo init, add, commit y push.",
      detalle: [
        "Inicialización de Git en el directorio del proyecto",
        "Tres commits con sus respectivas descripciones",
        "Repositorio público creado en mi cuenta de GitHub",
        "Subida del proyecto con git push y captura del repositorio"
      ],
      carpeta: "actividades/actividad20-repositorio-github/", vista: "https://github.com/rosselfigueroak/repositorioKEVIN",
      captura: "img/capturas/actividad20.jpg",
      extras: [{ texto: "Entrega con la captura (PDF)", url: "actividades/actividad20-repositorio-github/docs/link-del-repositorio.pdf", icono: "bi-file-earmark-pdf" }]
    },
    {
      num: "21", unidad: 5, tipo: "sitio", fecha: "2026-11-23",
      titulo: "Trabajo colaborativo: taller El Pistón",
      tecnologias: ["HTML", "CSS", "JavaScript", "GitHub"],
      grupal: "Con Dariel Medero",
      descripcion: "Sitio de servicios de un taller mecánico hecho en pareja con ramas y pull requests. Creé el repositorio, la página principal y el servicio 1, Mantenimiento de autos, en la rama feat/detalleservicio1.",
      detalle: [
        "Creación del repositorio y de la página principal (index, style.css, script.js)",
        "Invitación a mi compañero como colaborador",
        "Página de Mantenimiento de autos en la rama feat/detalleservicio1",
        "Unión de ramas con pull requests hacia main"
      ],
      carpeta: "actividades/actividad21-trabajo-colaborativo/", vista: "mantenimiento.html",
      captura: "img/capturas/actividad21.jpg",
      extras: [
        { texto: "Página principal", url: "actividades/actividad21-trabajo-colaborativo/index.html", icono: "bi-house" },
        { texto: "Repositorio", url: "https://github.com/rosselfigueroak/taller-mecanico", icono: "bi-github" }
      ]
    },
    {
      num: "22", unidad: 5, tipo: "documento", fecha: "2026-11-27",
      titulo: "Alternativas a Git y GitHub",
      tecnologias: ["Git", "Investigación"],
      descripcion: "Investigación de 33 páginas sobre otros sistemas de control de versiones y plataformas de alojamiento de código distintas de Git y GitHub.",
      detalle: [
        "Sistemas de control de versiones distribuidos alternativos a Git",
        "Sistemas centralizados y sus diferencias con los distribuidos",
        "Plataformas de alojamiento de código además de GitHub",
        "Documento con formato académico, índice y referencias"
      ],
      carpeta: "actividades/actividad22-alternativas-git/", vista: "docs/alternativas-a-git.pdf",
      captura: "img/capturas/actividad22.jpg"
    }
  ]
};

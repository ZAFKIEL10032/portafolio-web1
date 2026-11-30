/* =========================================================
   Datos de las actividades de Dariel Isaias Medero Diaz (Estudiante 1)
   Para agregar una actividad: copia un bloque { ... } y cambia los campos.
     num         → número de la actividad (coincide con la carpeta)
     unidad      → 1 a 5
     tipo        → "sitio" | "documento" | "enlace"
     carpeta     → carpeta dentro de actividades/
     vista       → archivo que abre el botón "Vista previa" (o un enlace https)
     captura     → imagen de la tarjeta (img/capturas/)
   ========================================================= */
window.PORTAFOLIO = window.PORTAFOLIO || {};

window.PORTAFOLIO.estudiante1 = {
  nombre: "Dariel Isaias Medero Diaz",
  actividades: [
    /* ---------------- Unidad 1 · Fundamentos de la web ---------------- */
    {
      num: "01", unidad: 1, tipo: "documento", fecha: "2026-08-10",
      titulo: "Internet y la web",
      tecnologias: ["Investigación", "Redes"],
      descripcion: "Investigación sobre páginas web, sistemas web y navegadores: obtuve la dirección IP de 15 sitios conocidos con consultas DNS, analicé ejemplos de sistemas web y clasifiqué páginas por tipo.",
      detalle: [
        "Resolución DNS desde la terminal para obtener la IP de 15 páginas web",
        "Ejemplos de sistemas web y su diferencia con una página web",
        "Navegadores web poco conocidos y sus características",
        "Tipos de páginas: redes sociales, noticias, educativas, ecommerce, corporativas y foros"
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
      extras: [{ texto: "Infografía", url: "actividades/actividad02-tipos-hosting/img/infografia-hosting.jpg", icono: "bi-image" }],
      galeria: [{ src: "actividades/actividad02-tipos-hosting/img/infografia-hosting.jpg", texto: "Infografía: VPS vs Cloud Hosting" }]
    },
    {
      num: "03", unidad: 1, tipo: "documento", fecha: "2026-08-24",
      titulo: "Servidores de autenticación",
      tecnologias: ["Investigación", "Redes"],
      grupal: "Con Maycolt Laime",
      descripcion: "Informe técnico y exposición sobre servidores de autenticación: el modelo AAA, protocolos como RADIUS y LDAP, y la instalación paso a paso de FreeRADIUS en Ubuntu.",
      detalle: [
        "Definición de servidor de autenticación y modelo AAA",
        "Protocolos RADIUS, LDAP y su funcionamiento",
        "Instalación y prueba de FreeRADIUS en Ubuntu (radtest)",
        "Seguridad, ventajas y desventajas; presentación para la exposición"
      ],
      carpeta: "actividades/actividad03-servidores-autenticacion/", vista: "docs/informe-servidores-autenticacion.pdf",
      captura: "img/capturas/actividad03.jpg",
      extras: [{ texto: "Presentación", url: "actividades/actividad03-servidores-autenticacion/docs/presentacion-servidores-autenticacion.pdf", icono: "bi-easel" }]
    },
    {
      num: "04", unidad: 1, tipo: "documento", fecha: "2026-09-03",
      titulo: "Resolución de cuestionarios: servidores de red",
      tecnologias: ["Investigación", "Redes"],
      descripcion: "Respuestas a los cuestionarios de la unidad sobre distintos tipos de servidores: VPN, almacenamiento, FTP, proxy, virtualización, DHCP, correo y bases de datos.",
      detalle: [
        "Qué es cada servidor y para qué sirve",
        "Protocolos que utiliza cada tipo de servidor",
        "Ejemplos de software y casos de uso reales"
      ],
      carpeta: "actividades/actividad04-cuestionarios-servidores/", vista: "docs/cuestionarios-servidores-de-red.pdf",
      captura: "img/capturas/actividad04.jpg"
    },

    /* ---------------- Unidad 2 · HTML y CSS ---------------- */
    {
      num: "05", unidad: 2, tipo: "sitio", fecha: "2026-08-31",
      titulo: "HTML práctica 1: etiquetas básicas",
      tecnologias: ["HTML"],
      descripcion: "Mi primera página en HTML: párrafos, títulos h1 a h3, listas ordenadas y desordenadas, imágenes locales y externas, y enlaces a otros sitios.",
      detalle: [
        "Estructura básica de un documento HTML5",
        "Encabezados h1, h2 y h3 y párrafos",
        "Listas ordenadas (ol) y desordenadas (ul)",
        "Imágenes con <img> y enlaces con <a>"
      ],
      carpeta: "actividades/actividad05-html-practica1/", vista: "index.html",
      captura: "img/capturas/actividad05.jpg"
    },
    {
      num: "06", unidad: 2, tipo: "sitio", fecha: "2026-09-11",
      titulo: "Tablas y formularios",
      tecnologias: ["HTML"],
      descripcion: "Práctica de tablas con celdas combinadas (rowspan y colspan) y un formulario de registro con distintos tipos de campos.",
      detalle: [
        "Tabla con celdas combinadas usando rowspan y colspan",
        "Formulario con campos de texto, área de texto y lista desplegable",
        "Campos de contraseña y correo electrónico",
        "Botones para enviar y limpiar el formulario"
      ],
      carpeta: "actividades/actividad06-tablas-formularios/", vista: "index.html",
      captura: "img/capturas/actividad06.jpg",
      galeria: [{ src: "actividades/actividad06-tablas-formularios/img/captura-original.png", texto: "Captura original: código y resultado" }]
    },
    {
      num: "07", unidad: 2, tipo: "sitio", fecha: "2026-09-14",
      titulo: "CSS y la etiqueta style",
      tecnologias: ["HTML", "CSS"],
      descripcion: "Primer contacto con CSS incluido en el HTML: una tabla de poemas estilizada con selectores de etiqueta, de id y de clase, más estilos para campos de formulario.",
      detalle: [
        "CSS interno con la etiqueta <style>",
        "Selectores por etiqueta, por id (#poema1) y por clase (.mirada)",
        "Colores de fondo, bordes y tipografías",
        "Estilos aplicados a inputs y tablas"
      ],
      carpeta: "actividades/actividad07-css-style/", vista: "index.html",
      captura: "img/capturas/actividad07.jpg"
    },
    {
      num: "08", unidad: 2, tipo: "sitio", fecha: "2026-09-17",
      titulo: "CSS en archivo externo",
      tecnologias: ["HTML", "CSS"],
      descripcion: "Catálogo de procesadores en una tabla, con los estilos separados en un archivo CSS externo y una segunda hoja de estilos dentro de una subcarpeta.",
      detalle: [
        "Vinculación de hojas de estilo con <link>",
        "Organización de los estilos en carpetas",
        "Colores, fuentes y bordes por celda",
        "Tabla de productos con imagen y descripción"
      ],
      carpeta: "actividades/actividad08-css-externo/", vista: "index.html",
      captura: "img/capturas/actividad08.jpg",
      galeria: [{ src: "actividades/actividad08-css-externo/img/captura-original.png", texto: "Captura original: estilos y resultado" }],
      extras: [{ texto: "Ver estilos.css", url: "actividades/actividad08-css-externo/css/estilos.css", icono: "bi-filetype-css" }]
    },
    {
      num: "09", unidad: 2, tipo: "sitio", fecha: "2026-09-18",
      titulo: "Modelo de cajas",
      tecnologias: ["HTML", "CSS"],
      descripcion: "Ejemplos del modelo de cajas de CSS: cajas anidadas donde se ven claramente margin, padding, border y width.",
      detalle: [
        "Cajas anidadas con bordes de colores para ver cada capa",
        "Uso de margin, padding, border y width",
        "Posicionamiento de cajas una al lado de otra"
      ],
      carpeta: "actividades/actividad09-modelo-cajas/", vista: "index.html",
      captura: "img/capturas/actividad09.jpg"
    },
    {
      num: "10", unidad: 2, tipo: "documento", fecha: "2026-09-23",
      titulo: "Color, tipografía e iconografía en HTML y CSS",
      tecnologias: ["Investigación", "CSS"],
      descripcion: "Investigación sobre los tres elementos del diseño visual web: cómo usar el color, la tipografía y los íconos con HTML y CSS, con ejemplos visuales y explicación del código.",
      detalle: [
        "Formas de definir color en CSS: HEX, RGB/RGBA, HSL/HSLA, variables y degradados",
        "Tipografía: conceptos y formas de uso en CSS",
        "Iconografía: conceptos y formas de insertar íconos",
        "Ejemplos visuales con la comprensión del código"
      ],
      carpeta: "actividades/actividad10-color-tipografia/", vista: "docs/investigacion-color-tipografia-iconografia.pdf",
      captura: "img/capturas/actividad10.jpg"
    },

    /* ---------------- Unidad 3 · Bootstrap ---------------- */
    {
      num: "11", unidad: 3, tipo: "sitio", fecha: "2026-10-09",
      titulo: "Bootstrap 1: botones, grilla y cards",
      tecnologias: ["HTML", "Bootstrap"],
      descripcion: "Primera página con Bootstrap: comparación de botones con y sin el framework y una grilla de tres columnas con cards de videojuegos.",
      detalle: [
        "Clases de botones de Bootstrap (btn-primary, btn-danger)",
        "Sistema de grillas: container, row y col",
        "Componente card con imagen, título, texto y botón",
        "Bootstrap enlazado en local (css/ y js/)"
      ],
      carpeta: "actividades/actividad11-bootstrap1/", vista: "index.html",
      captura: "img/capturas/actividad11.jpg",
      galeria: [{ src: "actividades/actividad11-bootstrap1/img/captura-original.png", texto: "Captura original: código y resultado" }]
    },
    {
      num: "12", unidad: 3, tipo: "sitio", fecha: "2026-10-12",
      titulo: "Sitio del Sistema Solar con Bootstrap en local",
      tecnologias: ["HTML", "Bootstrap"],
      descripcion: "Sitio temático del Sistema Solar con Bootstrap descargado en local: navbar fija, carrusel de imágenes y cards con información de cada planeta.",
      detalle: [
        "Bootstrap 5 descargado y enlazado de forma local",
        "Menú de navegación hacia cada sección",
        "Carrusel con el Sol y los planetas",
        "Grilla de cards con datos de cada planeta"
      ],
      carpeta: "actividades/actividad12-sistema-solar/", vista: "index.html",
      captura: "img/capturas/actividad12.jpg"
    },
    {
      num: "13", unidad: 3, tipo: "sitio", fecha: "2026-10-15",
      titulo: "Álbum: destinos de Bolivia",
      tecnologias: ["HTML", "Bootstrap"],
      descripcion: "Adaptación del ejemplo Album de Bootstrap 5.3 con nueve destinos turísticos de Bolivia, desde el Salar de Uyuni hasta el Illimani.",
      detalle: [
        "Basado en los ejemplos oficiales de Bootstrap",
        "Navbar con panel desplegable de información",
        "Grilla responsiva de 9 cards con imagen y botones",
        "Recursos organizados en assets/css, assets/js y assets/img"
      ],
      carpeta: "actividades/actividad13-album-bolivia/", vista: "index.html",
      captura: "img/capturas/actividad13.jpg"
    },
    {
      num: "14", unidad: 3, tipo: "documento", fecha: "2026-10-16",
      titulo: "Infografías de Bootstrap",
      tecnologias: ["Bootstrap", "Infografía"],
      descripcion: "Cuatro infografías que resumen la unidad: formas de usar Bootstrap, responsividad y grillas, componentes listos para usar y la anatomía de una página.",
      detalle: [
        "Bootstrap por CDN o descargado: ventajas de cada forma",
        "Responsividad, sistema de 12 columnas y breakpoints",
        "Componentes: navbar, botones, cards, alertas, modal y carrusel",
        "Ejemplo de cómo se arma una página completa"
      ],
      carpeta: "actividades/actividad14-infografias-bootstrap/", vista: "docs/infografia_1.pdf",
      captura: "img/capturas/actividad14.jpg",
      extras: [
        { texto: "Infografía 2", url: "actividades/actividad14-infografias-bootstrap/docs/infografia_2.pdf", icono: "bi-file-earmark-pdf" },
        { texto: "Infografía 3", url: "actividades/actividad14-infografias-bootstrap/docs/infografia_3.pdf", icono: "bi-file-earmark-pdf" },
        { texto: "Infografía 4", url: "actividades/actividad14-infografias-bootstrap/docs/infografia_4.pdf", icono: "bi-file-earmark-pdf" }
      ]
    },

    /* ---------------- Unidad 4 · JavaScript y DOM ---------------- */
    {
      num: "15", unidad: 4, tipo: "sitio", fecha: "2026-10-23",
      titulo: "Selectores del DOM: CriptoExplorer",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      descripcion: "Sitio interactivo de criptomonedas que muestra en vivo cómo funcionan getElementById, getElementsByClassName, getElementsByTagName y getElementsByName, con su informe de investigación.",
      detalle: [
        "Uso de los cuatro selectores clásicos del DOM",
        "Precios simulados que se actualizan cada 1,5 segundos",
        "Filtros por tipo de consenso y tema claro/oscuro",
        "Informe de 19 páginas explicando cada selector"
      ],
      carpeta: "actividades/actividad15-selectores-js/", vista: "index.html",
      captura: "img/capturas/actividad15.jpg",
      extras: [{ texto: "Informe (PDF)", url: "actividades/actividad15-selectores-js/docs/informe-selectores-js.pdf", icono: "bi-file-earmark-pdf" }]
    },
    {
      num: "16", unidad: 4, tipo: "sitio", fecha: "2026-11-05",
      titulo: "Manipulando el DOM: perfil profesional",
      tecnologias: ["HTML", "CSS", "JavaScript"],
      descripcion: "Sitio de perfil profesional de Michael Saylor con 7 páginas, donde JavaScript cambia contenido, estilos, clases y atributos, escucha eventos y crea elementos.",
      detalle: [
        "7 páginas: datos, perfil, experiencia, formación, Strategy, proyectos y referencias",
        "Seis técnicas del DOM marcadas en el código ([DOM 1] a [DOM 6])",
        "Pestañas, gráfico y calculadora en la página de Strategy",
        "Publicado en Internet en un hosting gratuito"
      ],
      carpeta: "actividades/actividad16-dom-saylor/", vista: "index.html",
      captura: "img/capturas/actividad16.jpg",
      extras: [{ texto: "Sitio publicado", url: "http://michael-saylor-tareaunivalle.ct.ws/", icono: "bi-globe" }]
    },

    /* ---------------- Unidad 5 · Git y GitHub ---------------- */
    {
      num: "17", unidad: 5, tipo: "documento", fecha: "2026-11-16",
      titulo: "Sistemas de control de versiones",
      tecnologias: ["Git", "Infografía"],
      descripcion: "Infografía sobre Git: qué es, su historia, características, comandos básicos y la diferencia entre Git y GitHub, junto con la creación de mis cuentas en GitHub y GitLab.",
      detalle: [
        "Qué es un sistema de control de versiones distribuido",
        "Comandos básicos y flujo de trabajo",
        "Git no es lo mismo que GitHub",
        "Perfiles creados en GitHub y GitLab"
      ],
      carpeta: "actividades/actividad17-control-versiones/", vista: "docs/infografia-git.pdf",
      captura: "img/capturas/actividad17.jpg",
      galeria: [
        { src: "actividades/actividad17-control-versiones/img/perfil-github.png", texto: "Perfil en GitHub" },
        { src: "actividades/actividad17-control-versiones/img/perfil-gitlab.png", texto: "Perfil en GitLab" }
      ]
    },
    {
      num: "18", unidad: 5, tipo: "enlace", fecha: "2026-11-20",
      titulo: "Repositorio en GitHub",
      tecnologias: ["Git", "GitHub"],
      descripcion: "Subí el proyecto de Manipulando el DOM a un repositorio público: inicialicé Git, hice tres commits con descripción y lo publiqué con push.",
      detalle: [
        "git init, git add y git commit (3 commits)",
        "Creación de un repositorio público en GitHub",
        "git remote add origin y git push",
        "Capturas de los comandos y del repositorio"
      ],
      carpeta: "actividades/actividad18-repositorio-github/", vista: "https://github.com/ZAFKIEL10032/Proyecto-Saylor",
      captura: "img/capturas/actividad18.jpg",
      galeria: [
        { src: "actividades/actividad18-repositorio-github/img/comandos-git-1.png", texto: "Comandos de Git (1)" },
        { src: "actividades/actividad18-repositorio-github/img/comandos-git-2.png", texto: "Comandos de Git (2)" },
        { src: "actividades/actividad18-repositorio-github/img/repositorio-github.png", texto: "Repositorio en GitHub" }
      ]
    },
    {
      num: "19", unidad: 5, tipo: "sitio", fecha: "2026-11-23",
      titulo: "Trabajo colaborativo: taller El Pistón",
      tecnologias: ["HTML", "CSS", "JavaScript", "GitHub"],
      grupal: "Con Kevin Rossel",
      descripcion: "Sitio de servicios de un taller mecánico hecho en pareja con ramas y pull requests. Yo desarrollé la página del servicio 2, Lavado y detallado, en la rama feat/detalleservicio2.",
      detalle: [
        "Trabajo como colaborador en el repositorio de mi compañero",
        "git clone, rama propia y pull request hacia main",
        "Página de Lavado y detallado con sus propios CSS y JS",
        "Página principal con menú y descripción de los 2 servicios"
      ],
      carpeta: "actividades/actividad19-trabajo-colaborativo/", vista: "index.html",
      captura: "img/capturas/actividad19.jpg",
      extras: [
        { texto: "Mi página: Lavado", url: "actividades/actividad19-trabajo-colaborativo/lavado.html", icono: "bi-droplet" },
        { texto: "Repositorio", url: "https://github.com/rosselfigueroak/taller-mecanico", icono: "bi-github" }
      ]
    },
    {
      num: "20", unidad: 5, tipo: "documento", fecha: "2026-11-27",
      titulo: "Alternativas a Git y GitHub",
      tecnologias: ["Investigación", "Git"],
      descripcion: "Investigación en formato APA sobre otros sistemas de control de versiones y plataformas para alojar repositorios, con capturas de registro e instalación.",
      detalle: [
        "Distribuidos: Mercurial, Bazaar y Fossil",
        "Centralizados: Subversion, Perforce y TFVC",
        "Plataformas: GitLab, Bitbucket, Codeberg, Gitea y Forgejo",
        "Tablas de ventajas y desventajas de cada alternativa"
      ],
      carpeta: "actividades/actividad20-alternativas-git/", vista: "docs/investigacion-alternativas-git-github.pdf",
      captura: "img/capturas/actividad20.jpg"
    }
  ]
};

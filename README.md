# DevJourney · Portafolio de Desarrollo Web I

Portafolio digital con todos los trabajos, prácticas y actividades realizadas durante el semestre en la asignatura **Desarrollo Web I** (Universidad del Valle, Santa Cruz, 2026). El sitio muestra el avance de aprendizaje de cada integrante, desde los primeros ejercicios con HTML hasta JavaScript y el uso de Git y GitHub.

🔗 **Sitio publicado:** https://zafkiel10032.github.io/portafolio-web1/
📁 **Repositorio:** https://github.com/ZAFKIEL10032/portafolio-web1

## Integrantes

| Estudiante | Nombre | Página | GitHub |
|---|---|---|---|
| 1 | Dariel Isaias Medero Diaz | [`estudiante1/`](estudiante1/index.html) | [ZAFKIEL10032](https://github.com/ZAFKIEL10032) |
| 2 | Kevin Rossel Figueroa | [`estudiante2/`](estudiante2/index.html) | [rosselfigueroak](https://github.com/rosselfigueroak) |

## Tecnologías

- **HTML5** y **CSS3** (estilos propios en `assets/css/estilos.css`)
- **Bootstrap 5.3** y **Bootstrap Icons** en local (`assets/vendor/`)
- **JavaScript** propio, sin librerías extra (`assets/js/main.js`)
- Fuentes en local: Inter, Space Grotesk y JetBrains Mono (`assets/fonts/`)
- **Git** y **GitHub Pages** para el control de versiones y la publicación

## Funcionalidades

- Página principal con portada animada (efecto máquina de escribir), contadores, recorrido por las 5 unidades y tarjetas de los integrantes.
- Página individual por estudiante con:
  - perfil, contadores y barras de avance por unidad;
  - **filtros por unidad** y **buscador** en tiempo real;
  - línea de tiempo con una tarjeta por actividad: **título, descripción, captura de pantalla y botón de vista previa** que abre el trabajo real;
  - **modal de detalles** con la vista previa embebida, lo que se hizo y capturas extra.
- Tema **oscuro / claro** que se recuerda en el navegador (`localStorage`).
- Diseño **responsivo** (celular, tablet y escritorio) y animaciones al hacer scroll.

## Estructura del proyecto

```
portafolio-web1/
├── index.html                 ← página principal del grupo
├── README.md
├── assets/
│   ├── css/estilos.css        ← estilos propios
│   ├── js/main.js             ← JavaScript compartido
│   ├── fonts/                 ← fuentes en local
│   ├── img/                   ← favicon
│   └── vendor/                ← Bootstrap y Bootstrap Icons en local
├── estudiante1/
│   ├── index.html             ← portafolio de Dariel
│   ├── js/datos.js            ← lista de actividades (título, descripción, captura, vista previa…)
│   ├── img/capturas/          ← capturas de cada actividad
│   └── actividades/
│       ├── actividad01-internet-web/
│       ├── actividad05-html-practica1/
│       │   ├── index.html
│       │   └── img/
│       ├── actividad08-css-externo/
│       │   ├── index.html
│       │   ├── css/estilos.css
│       │   └── img/
│       └── … (20 actividades)
└── estudiante2/
    ├── index.html             ← portafolio de Kevin
    ├── js/datos.js
    ├── img/capturas/
    └── actividades/
```

## Cómo agregar una actividad

1. Crear la carpeta en `estudianteX/actividades/actividadNN-nombre/` con su `index.html` (y `img/`, `css/` si los usa).
2. Guardar la captura en `estudianteX/img/capturas/actividadNN.jpg` (1280×800).
3. Agregar un bloque en `estudianteX/js/datos.js` (hay instrucciones dentro del archivo).

La página se actualiza sola: filtros, buscador, contadores y barras de avance.

## Trabajo colaborativo con Git

- Un solo repositorio para el grupo; cada integrante trabaja en **su propia rama** y con **sus propios commits**:
  - `feat/estudiante1` → Dariel
  - `feat/estudiante2` → Kevin
- Los cambios se unen a `main` mediante **pull requests**.
- GitHub Pages publica el sitio desde la rama `main`.

```bash
git checkout main
git pull origin main
git checkout -b feat/estudiante1
git add estudiante1/
git commit -m "Agrega actividades de la unidad 3"
git push origin feat/estudiante1
```

## Ver el sitio en local

Abrir `index.html` en el navegador o usar la extensión *Live Server* de VS Code.
# DevJourney · Portafolio de Desarrollo Web I

Portafolio digital con todos los trabajos, prácticas y actividades realizadas durante el semestre en la asignatura **Desarrollo Web I** (Universidad del Valle, Santa Cruz, 2026). El sitio muestra el avance de aprendizaje de cada integrante, desde los primeros ejercicios con HTML hasta JavaScript y el uso de Git y GitHub.

**Sitio publicado:** https://zafkiel10032.github.io/portafolio-web1/
**Repositorio:** https://github.com/ZAFKIEL10032/portafolio-web1

## Integrantes

| Estudiante | Nombre | Página | GitHub |
|---|---|---|---|
| 1 | Dariel Isaias Medero Diaz | [`estudiante1/`](estudiante1/index.html) | [ZAFKIEL10032](https://github.com/ZAFKIEL10032) |
| 2 | Kevin Rossel Figueroa | [`estudiante2/`](estudiante2/index.html) | [rosselfigueroak](https://github.com/rosselfigueroak) |

## Tecnologías

- **HTML5** y **CSS3** (estilos propios en `assets/css/estilos.css`)
- **Bootstrap 5.3** y **Bootstrap Icons** en local (`assets/vendor/`)
- **JavaScript** propio, sin librerías extra (`assets/js/main.js`)
- Fuentes en local: Inter, Space Grotesk y JetBrains Mono (`assets/fonts/`)
- **Git** y **GitHub Pages** para el control de versiones y la publicación

## Funcionalidades

- Página principal con portada animada (efecto máquina de escribir), contadores, recorrido por las 5 unidades y tarjetas de los integrantes.
- Página individual por estudiante con:
  - perfil, contadores y barras de avance por unidad;
  - **filtros por unidad** y **buscador** en tiempo real;
  - línea de tiempo con una tarjeta por actividad: **título, descripción, captura de pantalla y botón de vista previa** que abre el trabajo real;
  - **modal de detalles** con la vista previa embebida, lo que se hizo y capturas extra.
- Tema **oscuro / claro** que se recuerda en el navegador (`localStorage`).
- Diseño **responsivo** (celular, tablet y escritorio) y animaciones al hacer scroll.

## Estructura del proyecto

```
portafolio-web1/
├── index.html                 ← página principal del grupo
├── README.md
├── assets/
│   ├── css/estilos.css        ← estilos propios
│   ├── js/main.js             ← JavaScript compartido
│   ├── fonts/                 ← fuentes en local
│   ├── img/                   ← favicon
│   └── vendor/                ← Bootstrap y Bootstrap Icons en local
├── estudiante1/
│   ├── index.html             ← portafolio de Dariel
│   ├── js/datos.js            ← lista de actividades (título, descripción, captura, vista previa…)
│   ├── img/capturas/          ← capturas de cada actividad
│   └── actividades/
│       ├── actividad01-internet-web/
│       ├── actividad05-html-practica1/
│       │   ├── index.html
│       │   └── img/
│       ├── actividad08-css-externo/
│       │   ├── index.html
│       │   ├── css/estilos.css
│       │   └── img/
│       └── … (20 actividades)
└── estudiante2/
    ├── index.html             ← portafolio de Kevin
    ├── js/datos.js
    ├── img/capturas/
    └── actividades/
```

## Cómo agregar una actividad

1. Crear la carpeta en `estudianteX/actividades/actividadNN-nombre/` con su `index.html` (y `img/`, `css/` si los usa).
2. Guardar la captura en `estudianteX/img/capturas/actividadNN.jpg` (1280×800).
3. Agregar un bloque en `estudianteX/js/datos.js` (hay instrucciones dentro del archivo).

La página se actualiza sola: filtros, buscador, contadores y barras de avance.

## Trabajo colaborativo con Git

- Un solo repositorio para el grupo; cada integrante trabaja en **su propia rama** y con **sus propios commits**:
  - `feat/estudiante1` → Dariel
  - `feat/estudiante2` → Kevin
- Los cambios se unen a `main` mediante **pull requests**.
- GitHub Pages publica el sitio desde la rama `main`.

```bash
git checkout main
git pull origin main
git checkout -b feat/estudiante1
git add estudiante1/
git commit -m "Agrega actividades de la unidad 3"
git push origin feat/estudiante1
```

## Ver el sitio en local

Abrir `index.html` en el navegador o usar la extensión *Live Server* de VS Code.

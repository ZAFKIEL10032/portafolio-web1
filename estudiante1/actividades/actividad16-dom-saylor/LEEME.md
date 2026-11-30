# Perfil profesional — Michael Saylor
Trabajo de Programación Web · Univalle · Dariel Isaias Medero Diaz

## Estructura
```
index.html        Datos personales, fotografía y contacto
perfil.html       Perfil profesional
experiencia.html  Experiencia laboral
formacion.html    Formación académica
strategy.html     Strategy, su proyecto principal (gráfico, pestañas y calculadora)
proyectos.html    Proyectos
referencias.html  Referencias laborales
css/styles.css    Todos los estilos
js/script.js      Todo el JavaScript (bloques marcados [DOM 1] ... [DOM 6])
img/              Fotografías (ver img/LEEME.txt)
```

## Dónde está cada punto del informe (en js/script.js)
| Punto | Ejemplo para la captura |
|---|---|
| DOM 1 Cambiar contenido | Texto rotativo del inicio (`rol.textContent`) |
| DOM 2 Modificar estilos | Barras de perfil (`barraArea.style.width`) |
| DOM 3 Agregar/quitar clases | Filtros de experiencia (`classList.add/remove/toggle`) |
| DOM 4 Atributos | Tarjetas de formación (`getAttribute` / `setAttribute("data-seleccionado")`) |
| DOM 5 Eventos | Forma 1: `onclick="copiarContacto(this)"` en referencias.html · Forma 2: `btnTema.onclick = ...` · Forma 3: `addEventListener("submit", ...)` |
| DOM 6 Crear/insertar/eliminar | Proyectos (`createElement`, `prepend`, `remove`) |

## Ajustar el encuadre de una foto
Si la cara queda cortada, agrega un estilo al marco de la foto en el HTML, por ejemplo:
`<div class="foto-marco foto-perfil" data-iniciales="MS" style="--foco: 50% 20%">`
(el primer valor mueve la foto de izquierda a derecha y el segundo, de arriba a abajo).

## Publicar en Netlify (2 minutos)
1. Entra a https://app.netlify.com/drop
2. Arrastra la carpeta `sitio-saylor` completa.
3. Copia el enlace que te da (puedes cambiar el nombre en *Site settings → Change site name*).

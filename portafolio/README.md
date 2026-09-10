# Portafolio — Luis Silva

Portafolio side-scroller: el scroll vertical del navegador mueve la escena en
horizontal y recorres el "sistema" de izquierda a derecha (inicio → perfil →
stack → proyectos → contacto). En móvil, sin puntero fino o con
`prefers-reduced-motion` cae a un recorrido vertical normal.

Sin dependencias ni build: HTML, CSS y JavaScript.

## Verlo en local

```bash
cd portafolio
python -m http.server 8000
# luego abre http://localhost:8000
```

(Se necesita un servidor local por el `<link rel="stylesheet">`, el `script.js`
y la descarga del CV; abrir el `index.html` con doble clic no carga todo.)

## Estructura

```
portafolio/
├── index.html        Marcado y <head> (meta, Open Graph, favicon)
├── styles.css         Estilos — dirección de arte "CRT Blueprint"
├── script.js          Recorrido horizontal, minimapa, enlaces #sección, tema
├── favicon.svg
├── cv/
│   └── Luis-Silva-CV.pdf   Versión sin teléfono (la que enlaza el sitio)
└── assets/
    ├── og.html        Fuente de la imagen para compartir
    └── og.png         1200×630, referenciada en las meta Open Graph
```

## Qué editar

- **Secciones y textos**: en `index.html`, cada `<section class="stage">`
  (`#s0` inicio, `#s1` perfil, `#s2` stack, `#s3` proyectos, `#s4` contacto, `#s5` fin).
- **Stack**: la lista de `.station` en `#s2`.
- **Casos de estudio**: los `<article class="case">` en `#s3`.
- **Contacto**: los `<a>` dentro de `.links` en `#s4`.
- **CV**: reemplaza `cv/Luis-Silva-CV.pdf`. Mantén una versión **sin teléfono**
  para la web (el número queda accesible a cualquiera que descargue el PDF).
- **Imagen para compartir**: edita `assets/og.html` y regenera `assets/og.png`
  (1200×630).
- Velocidad del recorrido horizontal: constante `SPEED` en `script.js`.

## Enlaces directos

`#inicio` `#perfil` `#stack` `#proyectos` `#contacto` `#fin` — el sitio salta a
esa sección al cargar y la URL se actualiza mientras recorres.

## Desplegar (estático, gratis)

Sirve la carpeta `portafolio/` en cualquier hosting estático. Para **GitHub
Pages** conviene que estos archivos estén en la raíz del repositorio o en
`/docs` (Pages no publica subcarpetas arbitrarias). Alternativas sin esa
restricción: **Netlify**, **Vercel** o **Cloudflare Pages** apuntando el
directorio de publicación a `portafolio/`.

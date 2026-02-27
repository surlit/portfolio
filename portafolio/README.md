# Portafolio

Portafolio personal como desarrollador backend (Django, Django REST Framework, Odoo, FastAPI, NSIS).

## Cómo verlo

Abre `index.html` en el navegador o sirve la carpeta con un servidor local:

```bash
# Con Python
python -m http.server 8000

# Con Node (npx)
npx serve .
```

Luego visita `http://localhost:8000`.

## Qué personalizar

1. **Contacto** (en `index.html`): Sustituye `tu@email.com`, `github.com/tu-usuario` y `linkedin.com/in/tu-perfil` por tus datos reales.
2. **Texto**: Ajusta las frases en "Sobre mí" y "Hero" a tu experiencia y tono.
3. **Nombre/logo**: Cambia el `<a href="#inicio" class="logo">&lt;dev/&gt;</a>` por tu nombre o iniciales si lo prefieres.

No hay dependencias: solo HTML, CSS y un poco de JavaScript.

---

## Cómo desplegarlo (gratis)

El portafolio es solo archivos estáticos, así que cualquier servicio de hosting estático te sirve.

### Opción 1: GitHub Pages

1. Crea un repositorio en GitHub (ej. `portafolio` o `tu-usuario.github.io`).
2. Sube los archivos del proyecto (o haz `git init`, `git add .`, `git commit`, `git remote add origin ...`, `git push`).
3. En el repo: **Settings → Pages**.
4. En "Source" elige **Deploy from a branch**.
5. Branch: `main` (o `master`), carpeta: **/ (root)**.
6. Guarda. En unos minutos tendrás la web en `https://tu-usuario.github.io/nombre-repo` (o `https://tu-usuario.github.io` si el repo se llama `tu-usuario.github.io`).

### Opción 2: Netlify (arrastrar y soltar)

1. Entra en [netlify.com](https://www.netlify.com) y crea cuenta (o con GitHub).
2. Arrastra la **carpeta** del proyecto (la que contiene `index.html`) a la zona de "Drag and drop" en el dashboard.
3. Netlify te dará una URL tipo `https://algo-random.netlify.app`. Opcional: en **Domain settings** puedes cambiar el nombre.

### Opción 3: Vercel

1. Entra en [vercel.com](https://vercel.com) y inicia sesión (por ejemplo con GitHub).
2. **Add New → Project** y importa el repo de GitHub donde esté el portafolio (o sube la carpeta con **Vercel CLI**: `npx vercel` en la carpeta del proyecto).
3. No cambies ningún ajuste; dale a Deploy. Te dará una URL como `https://tu-proyecto.vercel.app`.

### Opción 4: Cloudflare Pages

1. Entra en [pages.cloudflare.com](https://pages.cloudflare.com).
2. **Create a project → Direct Upload** y sube un ZIP de la carpeta del proyecto (o conecta Git igual que en Netlify/Vercel).
3. Tu sitio quedará en `https://algo.pages.dev`.

---

**Resumen:** Si ya usas GitHub, **GitHub Pages** es lo más directo. Si prefieres no tocar Git, **Netlify** con drag & drop es lo más rápido.

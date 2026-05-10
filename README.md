# 🎀 Cuponera para mamá e hija

Una mini web app interactiva con cupones de citas especiales para mamá e hija.

---

## 📁 Archivos

```
cuponera/
├── index.html   ← estructura principal
├── style.css    ← estilos aesthetic rosados
├── script.js    ← lógica, animaciones y sonido
└── README.md    ← estas instrucciones
```

---

## 🚀 Cómo subirlo a GitHub Pages (en 5 minutos)

### Paso 1 — Crea un repositorio en GitHub
1. Ve a [github.com](https://github.com) e inicia sesión.
2. Haz clic en el botón **"New"** (repositorio nuevo).
3. Nombre sugerido: `cuponera-mama-hija`
4. Déjalo en **público**.
5. Haz clic en **"Create repository"**.

### Paso 2 — Sube los archivos
En la página del repositorio vacío:
1. Haz clic en **"uploading an existing file"**.
2. Arrastra los 3 archivos (`index.html`, `style.css`, `script.js`).
3. Haz clic en **"Commit changes"**.

### Paso 3 — Activa GitHub Pages
1. Ve a la pestaña **Settings** de tu repositorio.
2. En el menú izquierdo, selecciona **Pages**.
3. En **"Branch"**, selecciona `main` y carpeta `/ (root)`.
4. Haz clic en **Save**.
5. Espera ~1 minuto.

### Paso 4 — ¡Abre desde tu celular!
Tu link será algo como:
```
https://tu-usuario.github.io/cuponera-mama-hija/
```

Compártelo con tu mamá por WhatsApp 🤍

---

## 💡 Tips

- El estado de los cupones **se guarda automáticamente** en el celular donde se abre. Si tu mamá lo abre en su teléfono, tendrá sus propios cupones independientes.
- Para **reiniciar** los cupones, abre la consola del navegador y escribe: `localStorage.clear()` y recarga la página.
- Los sonidos se activan al tocar el botón de redimir. En algunos iPhones puede requerir interacción previa.

---

## 🛠 Tecnologías usadas

- HTML5 + CSS3 + JavaScript Vanilla
- [GSAP 3](https://gsap.com/) — animaciones suaves
- [canvas-confetti](https://github.com/catdad/canvas-confetti) — confeti de corazones
- Google Fonts: Sacramento, Playfair Display, Lora
- Web Audio API — campanitas al redimir

---

Hecho con 🤍 para mamá.

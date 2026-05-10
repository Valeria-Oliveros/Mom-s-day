/* ============================================================
   CUPONERA PARA MAMÁ E HIJA — script.js
   Estado guardado en localStorage
   ============================================================ */

// ── Datos de los cupones ────────────────────────────────────
const COUPONS = [
  {
    id: 1,
    icon: "🍦",
    name: "Salida por helado",
    tagline: "Canjeable por tiempo juntas, una bola de vainilla y cero peleas.",
  },
  {
    id: 2,
    icon: "🎬",
    name: "Noche de películas",
    tagline: "Cobija, palomitas y escoger tú la película. Sin condiciones.",
  },
  {
    id: 3,
    icon: "☕",
    name: "Café y chismecito",
    tagline: "Una hora para hablar de todo y de nada. Solo nosotras.",
  },
  {
    id: 4,
    icon: "💅",
    name: "Día de manicura",
    tagline: "Manos bonitas, corazón en paz y risas garantizadas.",
  },
  {
    id: 5,
    icon: "🚶‍♀️",
    name: "Pasear y hablar",
    tagline: "Caminar juntas y dejar que las palabras fluyan sin prisa.",
  },
  {
    id: 6,
    icon: "🛍️",
    name: "Tarde de shopping",
    tagline: "Vitrinear, probar ropa y fingir que no compramos nada.",
  },
  {
    id: 7,
    icon: "🎀",
    name: "Cupón libre para mamá",
    tagline: "Lo que mamá quiera. Sin preguntas. Solo amor.",
  },
];

// ── Clave de localStorage ────────────────────────────────────
const STORAGE_KEY = "cuponera_mama_hija_v1";

// ── Estado en memoria ────────────────────────────────────────
let usedCoupons = loadState();

// ── AudioContext para sonido suave ───────────────────────────
let audioCtx = null;

function getAudioCtx() {
  if (!audioCtx) {
    audioCtx = new (window.AudioContext || window.webkitAudioContext)();
  }
  return audioCtx;
}

/**
 * Reproduce un acorde suave tipo campanita
 */
function playRedeemSound() {
  try {
    const ctx = getAudioCtx();
    const notes = [523.25, 659.25, 783.99]; // C5, E5, G5

    notes.forEach((freq, i) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();

      osc.connect(gain);
      gain.connect(ctx.destination);

      osc.type = "sine";
      osc.frequency.setValueAtTime(freq, ctx.currentTime + i * 0.12);

      gain.gain.setValueAtTime(0, ctx.currentTime + i * 0.12);
      gain.gain.linearRampToValueAtTime(0.15, ctx.currentTime + i * 0.12 + 0.05);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + i * 0.12 + 0.8);

      osc.start(ctx.currentTime + i * 0.12);
      osc.stop(ctx.currentTime + i * 0.12 + 0.9);
    });
  } catch (e) {
    // Silencioso si el navegador no soporta WebAudio
  }
}


// ── Persistencia ─────────────────────────────────────────────

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : {};
  } catch {
    return {};
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(usedCoupons));
  } catch {
    // No hay localStorage disponible
  }
}


// ── Navegación entre pantallas ───────────────────────────────

function openCouponBook() {
  const coverScreen = document.getElementById("cover-screen");
  const bookScreen  = document.getElementById("book-screen");

  // Animar salida de portada
  gsap.to(coverScreen, {
    opacity: 0,
    scale: 0.95,
    duration: 0.35,
    ease: "power2.in",
    onComplete: () => {
      coverScreen.classList.remove("active");
      bookScreen.classList.add("active");
      renderCoupons();
      // Animar entrada del libro
      gsap.fromTo(bookScreen, { opacity: 0 }, { opacity: 1, duration: 0.4, ease: "power2.out" });
      // Scroll al inicio
      bookScreen.scrollTop = 0;
      window.scrollTo(0, 0);
    },
  });
}

function goBack() {
  const coverScreen = document.getElementById("cover-screen");
  const bookScreen  = document.getElementById("book-screen");

  gsap.to(bookScreen, {
    opacity: 0,
    duration: 0.3,
    ease: "power2.in",
    onComplete: () => {
      bookScreen.classList.remove("active");
      coverScreen.classList.add("active");
      gsap.fromTo(coverScreen, { opacity: 0, scale: 0.95 }, { opacity: 1, scale: 1, duration: 0.4, ease: "back.out(1.5)" });
    },
  });
}


// ── Renderizado de cupones ────────────────────────────────────

function renderCoupons() {
  const container = document.getElementById("coupons-list");
  container.innerHTML = "";

  COUPONS.forEach((coupon, index) => {
    const isUsed = !!usedCoupons[coupon.id];
    const wrapper = document.createElement("div");
    wrapper.className = "coupon-wrapper";
    wrapper.id = `wrapper-${coupon.id}`;

    wrapper.innerHTML = `
      <div
        class="coupon ${isUsed ? "used" : ""}"
        id="coupon-${coupon.id}"
        style="animation-delay: ${index * 0.08}s"
      >
        <!-- Banda de color izquierda -->
        <div class="coupon-band"></div>

        <!-- Cuerpo del cupón -->
        <div class="coupon-body">
          <span class="coupon-number">N.º ${String(coupon.id).padStart(3, "0")}</span>
          <span class="coupon-icon">${coupon.icon}</span>
          <h3 class="coupon-name">${coupon.name}</h3>
          <p class="coupon-tagline">${coupon.tagline}</p>
        </div>

        <!-- Separador dentado -->
        <div class="coupon-separator"></div>

        <!-- Zona de redención -->
        <div class="coupon-redeem">
          <span class="coupon-hearts">♡ ♡</span>
          <button
            class="btn-redeem"
            onclick="redeemCoupon(${coupon.id})"
            ${isUsed ? "disabled" : ""}
            aria-label="Redimir cupón ${coupon.name}"
          >
            ${isUsed ? "Usado" : "Redimir\ncupón"}
          </button>
        </div>
      </div>
    `;

    container.appendChild(wrapper);
  });

  updateUsedCount();
}

function updateUsedCount() {
  const total = COUPONS.length;
  const usedCount = Object.keys(usedCoupons).length;
  document.getElementById("used-count").textContent = `${usedCount}/${total} redimidos`;
}


// ── Lógica de redención ───────────────────────────────────────

function redeemCoupon(id) {
  if (usedCoupons[id]) return;

  const coupon = COUPONS.find((c) => c.id === id);
  const el     = document.getElementById(`coupon-${id}`);

  if (!el || !coupon) return;

  // 1. Sonido suave
  playRedeemSound();

  // 2. Animación de rasgado con GSAP
  gsap.timeline()
    .to(el, {
      x: 12,
      rotation: 1.5,
      duration: 0.1,
      ease: "power1.out",
    })
    .to(el, {
      x: -8,
      rotation: -1,
      duration: 0.1,
      ease: "power1.out",
    })
    .to(el, {
      x: 6,
      rotation: 0.5,
      duration: 0.08,
      ease: "power1.out",
    })
    .to(el, {
      x: "110%",
      rotation: 10,
      opacity: 0,
      duration: 0.45,
      ease: "power3.in",
      onComplete: () => {
        // 3. Marcar como usado
        usedCoupons[id] = true;
        saveState();

        // 4. Mostrar overlay
        showRedeemOverlay(coupon);

        // 5. Actualizar el DOM del cupón
        el.classList.add("used");
        el.style.transform = "";
        el.style.opacity   = "";
        const btn = el.querySelector(".btn-redeem");
        if (btn) {
          btn.textContent = "Usado";
          btn.disabled = true;
        }

        // 6. Animar re-entrada del cupón ya marcado
        gsap.fromTo(
          el,
          { x: -30, opacity: 0 },
          { x: 0, opacity: 0.5, duration: 0.5, ease: "power2.out", delay: 0.1 }
        );

        updateUsedCount();
      },
    });
}


// ── Overlay de éxito + confeti ────────────────────────────────

function showRedeemOverlay(coupon) {
  const overlay = document.getElementById("redeem-overlay");
  const icon    = document.getElementById("redeem-icon");
  const name    = document.getElementById("redeem-coupon-name");

  icon.textContent = coupon.icon;
  name.textContent = coupon.name;

  overlay.classList.remove("hidden");

  // Confeti de corazones y estrellas
  launchConfetti();
}

function closeRedeemOverlay() {
  const overlay = document.getElementById("redeem-overlay");
  gsap.to(overlay, {
    opacity: 0,
    duration: 0.25,
    ease: "power2.in",
    onComplete: () => {
      overlay.classList.add("hidden");
      overlay.style.opacity = "";
    },
  });
}

function launchConfetti() {
  // Confeti de corazones usando emojis como shapes
  const duration = 2000;
  const end = Date.now() + duration;

  const colors = ["#f4c2c2", "#e8a0a0", "#fce8e8", "#c49a6c", "#f0e6d3"];

  (function frame() {
    confetti({
      particleCount: 5,
      angle: 60,
      spread: 55,
      origin: { x: 0, y: 0.6 },
      colors,
      shapes: ["circle", "square"],
      scalar: 0.9,
    });
    confetti({
      particleCount: 5,
      angle: 120,
      spread: 55,
      origin: { x: 1, y: 0.6 },
      colors,
      shapes: ["circle", "square"],
      scalar: 0.9,
    });

    if (Date.now() < end) {
      requestAnimationFrame(frame);
    }
  })();

  // Ráfaga central
  setTimeout(() => {
    confetti({
      particleCount: 60,
      spread: 80,
      origin: { x: 0.5, y: 0.5 },
      colors,
      shapes: ["circle"],
      scalar: 0.75,
      gravity: 0.7,
    });
  }, 150);
}


// ── Accesibilidad: cerrar overlay con Escape ──────────────────
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") closeRedeemOverlay();
});

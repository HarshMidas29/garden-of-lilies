/* ==========================================================================
   A GARDEN OF LILIES FOR MY LILY — CONFIGURATION & INTERACTIVITY
   ==========================================================================
   EDIT HERE:
   Everything personal (the birthday letter, photo captions, and reasons)
   lives inside GARDEN_CONFIG below so you can customize it in one place.
   ========================================================================== */

const GARDEN_CONFIG = {
  // 1. THE BIRTHDAY LETTER (Section 5)
  // Edit any paragraph below. Use "\n" inside a string for a line break.
  letter: [
    "My dearest Arundathi,",
    "Happy Birthday, my Lily.",
    "If I could give you one thing in this world, it would be the ability to see yourself through my eyes, even just for a moment. Maybe then you would understand just how incredibly special you are to me.",
    "I love all the little things about us. The adventures, the ordinary moments, the laughter, the memories, and even the moments that might not seem like much to anyone else.",
    "Every little memory with you has become something I want to hold on to.",
    "I hope this new chapter of your life brings you endless happiness, beautiful opportunities, exciting adventures, and everything your heart wishes for.",
    "Thank you for being you. Thank you for being my favourite person and my prettiest lily.",
    "I hope I get to make a thousand more memories with you.",
    "With all my love,\nYour favourite person."
  ],

  // 2. OUR LITTLE GARDEN OF MEMORIES (Section 3 — Exactly 10 photos)
  // Supports .jpg, .jpeg, .png, and .webp filenames automatically.
  memories: [
    {
      filename: "photo-01.jpeg",
      src: "assets/photos/photo-01.jpeg",
      caption: "Adventurous for me",
      subtitle: "\"The one where you became adventurous for me.\"",
      layout: "memory-card--arch",
      roman: "Memory I"
    },
    {
      filename: "photo-02.jpg",
      src: "assets/photos/photo-02.jpg",
      caption: "Something new and mundane",
      subtitle: "\"The one where we tried something new and mundane.\"",
      layout: "memory-card--polaroid",
      roman: "Memory II"
    },
    {
      filename: "photo-03.jpeg",
      src: "assets/photos/photo-03.jpeg",
      caption: "I became the constable",
      subtitle: "\"The one where I became the constable.\"",
      layout: "memory-card--postcard",
      roman: "Memory III"
    },
    {
      filename: "photo-04.jpeg",
      src: "assets/photos/photo-04.jpeg",
      caption: "Sit still and be cute",
      subtitle: "\"The one where you 'helped' me make tea by being cute.\"",
      layout: "memory-card--journal",
      roman: "Memory IV"
    },
    {
      filename: "photo-05.jpg",
      src: "assets/photos/photo-05.jpg",
      caption: "New world",
      subtitle: "\"The one where you saw a part of my world.\"",
      layout: "memory-card--matted",
      roman: "Memory V"
    },
    {
      filename: "photo-06.jpeg",
      src: "assets/photos/photo-06.jpeg",
      caption: "Big day",
      subtitle: "\"The one where my baby graduated.\"",
      layout: "memory-card--milestone",
      roman: "Memory VI"
    },
    {
      filename: "photo-07.jpeg",
      src: "assets/photos/photo-07.jpeg",
      caption: "The prettier lily",
      subtitle: "\"The one where my lily is the prettiest flower in the picture.\"",
      layout: "memory-card--cameo",
      roman: "Memory VII"
    },
    {
      filename: "photo-08.jpg",
      src: "assets/photos/photo-08.jpg",
      caption: "The escape",
      subtitle: "\"The one where we escaped to our own world.\"",
      layout: "memory-card--layered",
      roman: "Memory VIII"
    },
    {
      filename: "photo-09.jpg",
      src: "assets/photos/photo-09.jpg",
      caption: "Presence",
      subtitle: "\"The one where my baby came to celebrate my graduation.\"",
      layout: "memory-card--linen",
      roman: "Memory IX"
    },
    {
      filename: "photo-10.jpg",
      src: "assets/photos/photo-10.jpg",
      caption: "The prettiest lily",
      subtitle: "\"Another one where my lily is so much more beautiful than all the other flowers in the picture.\"",
      layout: "memory-card--finale",
      roman: "Memory X"
    }
  ],

  // 3. THINGS I LOVE ABOUT YOU (Section 4)
  reasons: [
    "Your smile, especially when you don't realise you're smiling.",
    "The way you make ordinary moments special.",
    "Your beautiful heart.",
    "How unbelievably understanding you are.",
    "The way you make me feel at home.",
    "Your little expressions and the things you do without noticing.",
    "The happiness you bring into my life.",
    "Simply being you."
  ],

  // 4. GARDEN MUSIC PLAYER (Section 5 Feature)
  music: {
    caption: "A little music for our little garden.",
    missingNote: "A little music for our little garden (add assets/music/our-song.mp3)"
  }
};

/* ==========================================================================
   APPLICATION LOGIC
   ========================================================================== */
(() => {
  "use strict";

  const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const isDesktopPointer = window.matchMedia("(hover: hover) and (pointer: fine)");

  const photoLoadedState = new Array(GARDEN_CONFIG.memories.length).fill(false);
  const resolvedPhotoSrc = GARDEN_CONFIG.memories.map((m) => m.src);
  let activeLightboxIndex = 0;

  function buildPhotoCandidates(src) {
    const match = src.match(/^(.*?)(\.[^./?]+)$/);
    if (!match) return [src];
    const base = match[1];
    const currentExt = match[2].slice(1);
    const extensions = [currentExt, "jpg", "jpeg", "JPG", "JPEG", "png", "webp"];
    const unique = [];
    extensions.forEach((ext) => {
      const candidate = `${base}.${ext}`;
      if (!unique.includes(candidate)) unique.push(candidate);
    });
    return unique;
  }

  /* ------------------------------------------------------------------------
     Shared SVG Helpers (botanical lilies & delicate petals)
     ------------------------------------------------------------------------ */
  function createMiniLilySVG(className = "") {
    return `
      <svg class="${className}" viewBox="0 0 64 64" width="56" height="56" fill="none" aria-hidden="true">
        <path d="M32 10c4.5 11 3.8 19.5 0 25-3.8-5.5-4.5-14 0-25z" fill="#FFFFFF" stroke="#D89AA7" stroke-width="1.4"/>
        <path d="M32 35c-9-4.5-18-2.4-21 4.2 8 3.4 15.2 1.6 21-4.2z" fill="#FFFFFF" stroke="#D89AA7" stroke-width="1.4"/>
        <path d="M32 35c9-4.5 18-2.4 21 4.2-8 3.4-15.2 1.6-21-4.2z" fill="#FFFFFF" stroke="#D89AA7" stroke-width="1.4"/>
        <path d="M32 36.5c-6.4 6.8-8.8 14.5-4 18.5 5.2-3.5 6.4-10.5 4-18.5z" fill="#F5DDE2" stroke="#D89AA7" stroke-width="1.3"/>
        <path d="M32 36.5c6.4 6.8 8.8 14.5 4 18.5-5.2-3.5-6.4-10.5-4-18.5z" fill="#F5DDE2" stroke="#D89AA7" stroke-width="1.3"/>
        <circle cx="32" cy="35" r="2.6" fill="#D8B878"/>
      </svg>
    `;
  }

  function createPetalSVG(color) {
    return `
      <svg viewBox="0 0 24 28" width="16" height="19" fill="none" aria-hidden="true">
        <path d="M12 2C17.5 8 20 15.5 16.5 22.5C14.5 25.5 9.5 25.5 7.5 22.5C4 15.5 6.5 8 12 2Z"
              fill="${color}" stroke="#D89AA7" stroke-opacity="0.35" stroke-width="0.9"/>
      </svg>
    `;
  }

  /* ------------------------------------------------------------------------
     1. Render Memories Gallery (Exactly 10 placeholders)
     ------------------------------------------------------------------------ */
  function renderMemories() {
    const gallery = document.getElementById("memories-gallery");
    if (!gallery) return;

    const fragment = document.createDocumentFragment();

    GARDEN_CONFIG.memories.forEach((memory, index) => {
      const card = document.createElement("article");
      card.className = `memory-card ${memory.layout} reveal`;
      card.setAttribute("role", "listitem");
      card.dataset.index = String(index);
      card.dataset.revealDelay = String((index % 3) * 80);

      const trigger = document.createElement("button");
      trigger.type = "button";
      trigger.className = "memory-card__trigger";
      trigger.setAttribute("aria-label", `View memory ${index + 1}: ${memory.caption}`);

      const media = document.createElement("div");
      media.className = "memory-media";

      const placeholder = document.createElement("div");
      placeholder.className = "memory-placeholder";
      placeholder.innerHTML = `
        ${createMiniLilySVG("memory-placeholder__lily")}
        <span class="memory-placeholder__num">${memory.roman}</span>
        <span class="memory-placeholder__hint">Waiting for ${memory.filename}</span>
      `;

      const candidates = buildPhotoCandidates(memory.src);
      let candidateIndex = 0;

      const img = document.createElement("img");
      img.className = "memory-img";
      img.src = candidates[candidateIndex];
      img.alt = `${memory.caption} — ${memory.subtitle.replace(/^"|"$/g, "")}`;
      img.loading = "lazy";
      img.decoding = "async";

      // Preserve natural aspect ratio & prevent broken image icon if missing
      const markLoaded = () => {
        if (img.naturalWidth > 0) {
          photoLoadedState[index] = true;
          resolvedPhotoSrc[index] = candidates[candidateIndex];
          media.style.setProperty("--photo-ratio", `${img.naturalWidth} / ${img.naturalHeight}`);
          card.classList.add("has-photo");
          img.hidden = false;
        }
      };

      const markMissingOrRetry = () => {
        if (candidateIndex + 1 < candidates.length) {
          candidateIndex += 1;
          img.src = candidates[candidateIndex];
          return;
        }
        photoLoadedState[index] = false;
        card.classList.remove("has-photo");
        img.hidden = true;
      };

      img.addEventListener("load", markLoaded);
      img.addEventListener("error", markMissingOrRetry);

      // Handle already-cached images synchronously
      if (img.complete) {
        if (img.naturalWidth > 0) {
          markLoaded();
        } else {
          markMissingOrRetry();
        }
      }

      const expandPill = document.createElement("span");
      expandPill.className = "memory-expand-pill";
      expandPill.setAttribute("aria-hidden", "true");
      expandPill.innerHTML = `
        <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" stroke-width="1.6">
          <path d="M12.5 3.5h4v4M7.5 16.5h-4v-4M16.5 3.5L11.5 8.5M3.5 16.5l5-5" stroke-linecap="round" stroke-linejoin="round"/>
        </svg>
        <span>Open</span>
      `;

      media.append(placeholder, img, expandPill);

      const meta = document.createElement("div");
      meta.className = "memory-meta";

      const idxLabel = document.createElement("span");
      idxLabel.className = "memory-index";
      idxLabel.textContent = `${String(index + 1).padStart(2, "0")} · ${memory.roman}`;

      const caption = document.createElement("h3");
      caption.className = "memory-caption";
      caption.textContent = memory.caption;

      const subtitle = document.createElement("p");
      subtitle.className = "memory-subtitle";
      subtitle.textContent = memory.subtitle;

      meta.append(idxLabel, caption, subtitle);
      trigger.append(media, meta);
      trigger.addEventListener("click", () => openLightbox(index));

      card.appendChild(trigger);
      fragment.appendChild(card);
    });

    gallery.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     2. Render Reasons Garden (8 handwritten notes)
     ------------------------------------------------------------------------ */
  function renderReasons() {
    const container = document.getElementById("reasons-garden");
    if (!container) return;

    const tilts = ["-1.6deg", "1.2deg", "-1.1deg", "1.7deg", "1.4deg", "-1.5deg", "1.1deg", "-1.3deg"];
    const offsets = ["0px", "14px", "4px", "18px", "10px", "0px", "16px", "6px"];
    const flowerColors = ["#FFFFFF", "#F5DDE2", "#FFFFFF", "#F5DDE2", "#F5DDE2", "#FFFFFF", "#F5DDE2", "#FFFFFF"];

    const fragment = document.createDocumentFragment();

    GARDEN_CONFIG.reasons.forEach((reason, index) => {
      const note = document.createElement("article");
      note.className = "reason-note reveal";
      note.style.setProperty("--tilt", tilts[index % tilts.length]);
      note.style.setProperty("--offset-y", offsets[index % offsets.length]);
      note.dataset.revealDelay = String((index % 4) * 75);

      note.innerHTML = `
        <span class="reason-note__pin" aria-hidden="true"></span>
        <span class="reason-note__flower" aria-hidden="true">
          <svg viewBox="0 0 36 36" width="30" height="30" fill="none">
            <path d="M18 5c2.2 5.4 1.8 9.6 0 12.2-1.8-2.6-2.2-6.8 0-12.2z" fill="${flowerColors[index]}" stroke="#D89AA7" stroke-width="1.2"/>
            <path d="M18 17.2c-4.6-2.2-9.2-1.1-10.8 2.2 4.2 1.7 8 .8 10.8-2.2z" fill="${flowerColors[index]}" stroke="#D89AA7" stroke-width="1.2"/>
            <path d="M18 17.2c4.6-2.2 9.2-1.1 10.8 2.2-4.2 1.7-8 .8-10.8-2.2z" fill="${flowerColors[index]}" stroke="#D89AA7" stroke-width="1.2"/>
            <path d="M18 18c-3.2 3.5-4.4 7.4-2 9.4 2.6-1.8 3.2-5.4 2-9.4z" fill="#F5DDE2" stroke="#D89AA7" stroke-width="1.1"/>
            <path d="M18 18c3.2 3.5 4.4 7.4 2 9.4-2.6-1.8-3.2-5.4-2-9.4z" fill="#F5DDE2" stroke="#D89AA7" stroke-width="1.1"/>
            <circle cx="18" cy="17.5" r="1.6" fill="#D8B878"/>
          </svg>
        </span>
      `;

      const text = document.createElement("p");
      text.className = "reason-note__text";
      text.textContent = reason;

      note.appendChild(text);
      fragment.appendChild(note);
    });

    container.appendChild(fragment);
  }

  /* ------------------------------------------------------------------------
     3. Render Letter From GARDEN_CONFIG
     ------------------------------------------------------------------------ */
  function renderLetter() {
    const letterBody = document.getElementById("letter-body");
    if (!letterBody) return;

    letterBody.innerHTML = "";
    GARDEN_CONFIG.letter.forEach((paragraph) => {
      const p = document.createElement("p");
      const lines = paragraph.split("\n");
      lines.forEach((line, lineIdx) => {
        if (lineIdx > 0) p.appendChild(document.createElement("br"));
        p.appendChild(document.createTextNode(line));
      });
      letterBody.appendChild(p);
    });
  }

  /* ------------------------------------------------------------------------
     4. Welcome Experience Transition & Petal Burst
     ------------------------------------------------------------------------ */
  function initWelcomeGate() {
    const gate = document.getElementById("welcome-gate");
    const enterBtn = document.getElementById("enter-garden-btn");
    const main = document.getElementById("main-content");

    if (!gate || !enterBtn) return;

    enterBtn.addEventListener("click", () => {
      // Autoplay garden music immediately inside the entry click gesture
      startGardenMusic();

      gate.classList.add("is-entering");
      document.body.classList.remove("is-gated");

      if (!prefersReducedMotion.matches) {
        triggerPetalBurst(16);
      }

      const finishGate = () => {
        gate.classList.add("is-dismissed");
        if (main) {
          main.focus({ preventScroll: true });
        }
        observeReveals();
      };

      gate.addEventListener("transitionend", finishGate, { once: true });
      // Safety fallback if reduced motion or interrupted transition
      window.setTimeout(() => {
        if (!gate.classList.contains("is-dismissed")) {
          finishGate();
        }
      }, 1050);
    });
  }

  /* ------------------------------------------------------------------------
     5. Floating Petals & Burst Animation
     ------------------------------------------------------------------------ */
  function initFloatingPetals() {
    const layer = document.getElementById("petals-layer");
    if (!layer || prefersReducedMotion.matches) return;

    const isMobile = window.innerWidth < 700;
    const petalCount = isMobile ? 7 : 14;
    const colors = ["rgba(255, 255, 255, 0.88)", "rgba(245, 221, 226, 0.85)", "rgba(255, 249, 242, 0.9)"];

    for (let i = 0; i < petalCount; i += 1) {
      const petal = document.createElement("div");
      petal.className = "floating-petal";
      petal.style.left = `${(i / petalCount) * 100 + Math.random() * 6}%`;
      petal.style.setProperty("--fall-duration", `${14 + Math.random() * 10}s`);
      petal.style.setProperty("--fall-delay", `${-Math.random() * 16}s`);
      petal.style.setProperty("--sway-duration", `${3.2 + Math.random() * 2.5}s`);
      petal.style.setProperty("--drift-x", `${(Math.random() - 0.5) * 120}px`);
      petal.style.setProperty("--spin", `${160 + Math.random() * 220}deg`);
      petal.style.setProperty("--petal-opacity", `${0.42 + Math.random() * 0.25}`);

      const scale = 0.72 + Math.random() * 0.52;
      petal.style.transform = `scale(${scale})`;
      petal.innerHTML = createPetalSVG(colors[i % colors.length]);
      layer.appendChild(petal);
    }
  }

  function triggerPetalBurst(count) {
    const layer = document.getElementById("petals-layer");
    if (!layer) return;

    const colors = ["#FFFFFF", "#F5DDE2", "#FAF0F2"];
    for (let i = 0; i < count; i += 1) {
      const petal = document.createElement("div");
      petal.className = "floating-petal floating-petal--burst";
      petal.style.left = `${35 + Math.random() * 30}%`;
      petal.style.top = `${35 + Math.random() * 20}%`;
      petal.style.setProperty("--fall-duration", `${2.8 + Math.random() * 2.2}s`);
      petal.style.setProperty("--burst-x", `${(Math.random() - 0.5) * 420}px`);
      petal.style.setProperty("--burst-y", `${180 + Math.random() * 380}px`);
      petal.style.setProperty("--spin", `${(Math.random() - 0.5) * 380}deg`);
      petal.innerHTML = createPetalSVG(colors[i % colors.length]);
      layer.appendChild(petal);

      window.setTimeout(() => petal.remove(), 5200);
    }
  }

  /* ------------------------------------------------------------------------
     6. Subtle Desktop Flower Cursor Trail
     ------------------------------------------------------------------------ */
  function initCursorTrail() {
    const layer = document.getElementById("cursor-trail-layer");
    if (!layer || !isDesktopPointer.matches || prefersReducedMotion.matches) return;

    let lastSpawn = 0;
    const maxLivePetals = 14;
    const colors = ["#FFFFFF", "#F5DDE2", "#D89AA7"];
    let colorIdx = 0;

    document.addEventListener("pointermove", (event) => {
      if (event.pointerType !== "mouse") return;
      const now = performance.now();
      if (now - lastSpawn < 85) return;
      lastSpawn = now;

      if (layer.childElementCount >= maxLivePetals) {
        layer.firstElementChild?.remove();
      }

      const dot = document.createElement("div");
      dot.className = "cursor-petal";
      dot.style.left = `${event.clientX}px`;
      dot.style.top = `${event.clientY}px`;
      dot.style.setProperty("--dx", `${(Math.random() - 0.5) * 26}px`);
      dot.style.setProperty("--dy", `${14 + Math.random() * 22}px`);
      dot.style.setProperty("--rot", `${(Math.random() - 0.5) * 90}deg`);

      const color = colors[colorIdx % colors.length];
      colorIdx += 1;
      dot.innerHTML = `
        <svg viewBox="0 0 18 20" width="12" height="14" fill="none" aria-hidden="true">
          <path d="M9 1.5C13 6 14.5 11.5 12 16.5C10.5 18.5 7.5 18.5 6 16.5C3.5 11.5 5 6 9 1.5Z"
                fill="${color}" fill-opacity="0.85" stroke="#D89AA7" stroke-opacity="0.4" stroke-width="0.8"/>
        </svg>
      `;

      layer.appendChild(dot);
      window.setTimeout(() => dot.remove(), 1180);
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     7. Lightbox Viewer (Native <dialog>)
     ------------------------------------------------------------------------ */
  function openLightbox(index) {
    const dialog = document.getElementById("memory-lightbox");
    if (!dialog) return;

    activeLightboxIndex = (index + GARDEN_CONFIG.memories.length) % GARDEN_CONFIG.memories.length;
    updateLightboxContent();

    if (!dialog.open) {
      dialog.showModal();
    }
  }

  function updateLightboxContent() {
    const memory = GARDEN_CONFIG.memories[activeLightboxIndex];
    const total = GARDEN_CONFIG.memories.length;

    const img = document.getElementById("lightbox-img");
    const placeholder = document.getElementById("lightbox-placeholder");
    const placeholderLabel = document.getElementById("lightbox-placeholder-label");
    const placeholderFile = document.getElementById("lightbox-placeholder-file");
    const counter = document.getElementById("lightbox-counter");
    const caption = document.getElementById("lightbox-caption");
    const subtitle = document.getElementById("lightbox-subtitle");

    counter.textContent = `${String(activeLightboxIndex + 1).padStart(2, "0")} / ${String(total).padStart(2, "0")}`;
    caption.textContent = memory.caption;
    subtitle.textContent = memory.subtitle;

    if (photoLoadedState[activeLightboxIndex]) {
      img.src = resolvedPhotoSrc[activeLightboxIndex];
      img.alt = `${memory.caption} — ${memory.subtitle.replace(/^"|"$/g, "")}`;
      img.hidden = false;
      placeholder.hidden = true;
    } else {
      img.removeAttribute("src");
      img.alt = "";
      img.hidden = true;
      placeholder.hidden = false;
      placeholderLabel.textContent = `${memory.roman} — Waiting to bloom`;
      placeholderFile.textContent = `Place ${memory.filename} in assets/photos/`;
    }
  }

  function initLightbox() {
    const dialog = document.getElementById("memory-lightbox");
    const closeBtn = document.getElementById("lightbox-close");
    const prevBtn = document.getElementById("lightbox-prev");
    const nextBtn = document.getElementById("lightbox-next");
    if (!dialog) return;

    const step = (delta) => {
      activeLightboxIndex =
        (activeLightboxIndex + delta + GARDEN_CONFIG.memories.length) % GARDEN_CONFIG.memories.length;
      updateLightboxContent();
    };

    closeBtn?.addEventListener("click", () => dialog.close());
    prevBtn?.addEventListener("click", () => step(-1));
    nextBtn?.addEventListener("click", () => step(1));

    // Close when clicking outside dialog card backdrop
    dialog.addEventListener("click", (event) => {
      if (event.target === dialog) {
        dialog.close();
      }
    });

    // Keyboard navigation inside lightbox
    dialog.addEventListener("keydown", (event) => {
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        step(-1);
      } else if (event.key === "ArrowRight") {
        event.preventDefault();
        step(1);
      }
    });

    // Basic touch swipe support on lightbox
    let touchStartX = 0;
    dialog.addEventListener("touchstart", (event) => {
      touchStartX = event.changedTouches[0].clientX;
    }, { passive: true });

    dialog.addEventListener("touchend", (event) => {
      const diff = event.changedTouches[0].clientX - touchStartX;
      if (Math.abs(diff) > 48) {
        step(diff > 0 ? -1 : 1);
      }
    }, { passive: true });
  }

  /* ------------------------------------------------------------------------
     8. Envelope & Letter Animation
     ------------------------------------------------------------------------ */
  function initEnvelope() {
    const envelope = document.getElementById("envelope");
    const letterPaper = document.getElementById("letter-paper");
    const openBtn = document.getElementById("open-letter-btn");
    const waxSealBtn = document.getElementById("wax-seal-btn");
    const closeBtn = document.getElementById("close-letter-btn");

    if (!envelope || !letterPaper || !openBtn) return;

    const setOpen = (isOpen) => {
      envelope.classList.toggle("is-open", isOpen);
      openBtn.setAttribute("aria-expanded", String(isOpen));
      letterPaper.setAttribute("aria-hidden", String(!isOpen));
      openBtn.textContent = isOpen ? "Fold Your Letter" : "Open Your Letter";

      if (isOpen && !prefersReducedMotion.matches) {
        triggerPetalBurst(8);
      }
    };

    openBtn.addEventListener("click", () => {
      setOpen(!envelope.classList.contains("is-open"));
    });

    waxSealBtn?.addEventListener("click", () => setOpen(true));
    closeBtn?.addEventListener("click", () => {
      setOpen(false);
      openBtn.focus();
    });
  }

  /* ------------------------------------------------------------------------
     9. Three Interactive Surprise Cards
     ------------------------------------------------------------------------ */
  function initSurprises() {
    const cards = document.querySelectorAll(".surprise-card");
    cards.forEach((card) => {
      card.addEventListener("click", () => {
        const nextOpen = !card.classList.contains("is-open");
        card.classList.toggle("is-open", nextOpen);
        card.setAttribute("aria-expanded", String(nextOpen));
      });
    });
  }

  /* ------------------------------------------------------------------------
     9b. Make a Wish & Blow Out Candles
     ------------------------------------------------------------------------ */
  function initWishCandles() {
    const candles = Array.from(document.querySelectorAll(".wish-candle"));
    const statusEl = document.getElementById("wish-status");
    const blessingEl = document.getElementById("wish-blessing");
    const blowAllBtn = document.getElementById("blow-all-btn");
    const relightBtn = document.getElementById("relight-candles-btn");

    if (!candles.length || !statusEl || !blessingEl || !blowAllBtn || !relightBtn) return;

    let wishGranted = false;

    const updateWishState = () => {
      const remaining = candles.filter((c) => !c.classList.contains("is-out")).length;
      if (remaining === 0) {
        statusEl.textContent = "All 5 candles blown out — your wish is in the garden.";
        blessingEl.hidden = false;
        blowAllBtn.hidden = true;
        relightBtn.hidden = false;

        if (!wishGranted) {
          wishGranted = true;
          if (!prefersReducedMotion.matches) {
            triggerPetalBurst(14);
          }
        }
      } else {
        wishGranted = false;
        statusEl.textContent =
          remaining === 1
            ? "1 candle glowing — tap it to complete your wish."
            : `${remaining} candles glowing — tap a candle or blow them all out.`;
        blessingEl.hidden = true;
        blowAllBtn.hidden = false;
        relightBtn.hidden = true;
      }
    };

    const blowCandle = (candle) => {
      if (candle.classList.contains("is-out")) return;
      candle.classList.add("is-out");
      candle.setAttribute("aria-pressed", "true");
      updateWishState();
    };

    candles.forEach((candle) => {
      candle.addEventListener("click", () => blowCandle(candle));
    });

    blowAllBtn.addEventListener("click", () => {
      const lit = candles.filter((c) => !c.classList.contains("is-out"));
      lit.forEach((candle, idx) => {
        window.setTimeout(() => blowCandle(candle), idx * 110);
      });
    });

    relightBtn.addEventListener("click", () => {
      candles.forEach((candle) => {
        candle.classList.remove("is-out");
        candle.setAttribute("aria-pressed", "false");
      });
      updateWishState();
    });
  }

  /* ------------------------------------------------------------------------
     9c. Interactive Lily Garden Patch (25 Taps to Bloom)
     ------------------------------------------------------------------------ */
  function initLilyPatch() {
    const patchBtn = document.getElementById("lily-patch-btn");
    const svg = document.getElementById("patch-lily-svg");
    const sparkles = document.getElementById("patch-sparkles-layer");
    const countEl = document.getElementById("patch-count");
    const stageLabelEl = document.getElementById("patch-stage-label");
    const progressBar = document.getElementById("patch-progressbar");
    const progressFill = document.getElementById("patch-progress-fill");
    const statusText = document.getElementById("patch-status-text");
    const ctaPill = document.getElementById("patch-tap-cta");
    const bloomNote = document.getElementById("patch-bloom-note");
    const resetBtn = document.getElementById("patch-reset-btn");

    if (!patchBtn || !svg || !countEl || !stageLabelEl || !progressBar || !progressFill || !statusText || !bloomNote || !resetBtn) {
      return;
    }

    const TARGET_TAPS = 25;
    let taps = 0;

    const getStageInfo = (value) => {
      if (value === 0) {
        return {
          stage: "0",
          label: "A tiny seed awaits",
          status: "Tap the patch to give your lily sunlight and water."
        };
      }
      if (value <= 4) {
        return {
          stage: "1",
          label: "A tender sprout",
          status: `${TARGET_TAPS - value} more taps — a tiny green shoot peeks through the soil...`
        };
      }
      if (value <= 10) {
        return {
          stage: "2",
          label: "Reaching for sunlight",
          status: `${TARGET_TAPS - value} more taps — the stem rises and sage leaves unfurl.`
        };
      }
      if (value <= 17) {
        return {
          stage: "3",
          label: "A blush bud forms",
          status: `${TARGET_TAPS - value} more taps — a delicate lily bud is taking shape.`
        };
      }
      if (value < TARGET_TAPS) {
        return {
          stage: "4",
          label: "Ready to open",
          status: `Just ${TARGET_TAPS - value} more ${TARGET_TAPS - value === 1 ? "tap" : "taps"} — the petals are glowing...`
        };
      }
      return {
        stage: "5",
        label: "In full bloom",
        status: "25 / 25 — Your white lily has bloomed!"
      };
    };

    const spawnTapSparkle = (event) => {
      if (!sparkles || prefersReducedMotion.matches) return;
      const pop = document.createElement("span");
      pop.className = "patch-tap-pop";
      pop.textContent = taps === TARGET_TAPS ? "Bloom!" : "+1";

      const rect = patchBtn.getBoundingClientRect();
      const hasCoords = typeof event.clientX === "number" && event.clientX > 0;
      const x = hasCoords ? event.clientX - rect.left : rect.width * (0.35 + Math.random() * 0.3);
      const y = hasCoords ? event.clientY - rect.top : rect.height * (0.35 + Math.random() * 0.25);

      pop.style.left = `${x}px`;
      pop.style.top = `${y}px`;
      sparkles.appendChild(pop);
      window.setTimeout(() => pop.remove(), 880);
    };

    const renderPatchState = () => {
      const info = getStageInfo(taps);
      svg.setAttribute("data-stage", info.stage);
      countEl.textContent = `${taps} / ${TARGET_TAPS}`;
      stageLabelEl.textContent = info.label;
      statusText.textContent = info.status;
      progressBar.setAttribute("aria-valuenow", String(taps));
      progressFill.style.width = `${(taps / TARGET_TAPS) * 100}%`;
      patchBtn.setAttribute(
        "aria-label",
        taps >= TARGET_TAPS
          ? "Your white lily is in full bloom, 25 of 25 taps"
          : `Tap garden patch to grow your lily, ${taps} of ${TARGET_TAPS} taps`
      );

      const isBloomed = taps >= TARGET_TAPS;
      bloomNote.hidden = !isBloomed;
      if (ctaPill) {
        ctaPill.textContent = isBloomed ? "Your lily bloomed" : "Tap here to nurture";
      }
    };

    patchBtn.addEventListener("click", (event) => {
      if (taps >= TARGET_TAPS) return;

      taps += 1;
      patchBtn.classList.remove("is-pulsing");
      void patchBtn.offsetWidth;
      patchBtn.classList.add("is-pulsing");
      window.setTimeout(() => patchBtn.classList.remove("is-pulsing"), 190);

      spawnTapSparkle(event);
      renderPatchState();

      if (taps === TARGET_TAPS && !prefersReducedMotion.matches) {
        triggerPetalBurst(18);
      }
    });

    resetBtn.addEventListener("click", () => {
      taps = 0;
      renderPatchState();
      patchBtn.focus();
    });

    renderPatchState();
  }

  /* ------------------------------------------------------------------------
     10. Music Player (Autoplays on Entry, Graceful Missing-File Handling)
     ------------------------------------------------------------------------ */
  let startGardenMusic = () => {};

  function initMusicPlayer() {
    const player = document.getElementById("music-player");
    const audio = document.getElementById("garden-audio");
    const playBtn = document.getElementById("music-play-btn");
    const muteBtn = document.getElementById("music-mute-btn");
    const volumeSlider = document.getElementById("music-volume");
    const caption = document.getElementById("music-caption");

    if (!player || !audio || !playBtn || !volumeSlider || !caption) return;

    audio.volume = Number(volumeSlider.value);

    const markMissing = () => {
      player.classList.add("is-missing");
      player.classList.remove("is-playing");
      caption.textContent = GARDEN_CONFIG.music.missingNote;
      playBtn.setAttribute("aria-pressed", "false");
    };

    const setPlayingUI = (playing) => {
      player.classList.toggle("is-playing", playing);
      playBtn.setAttribute("aria-pressed", String(playing));
      playBtn.setAttribute("aria-label", playing ? "Pause garden music" : "Play garden music");
    };

    const attemptPlay = async () => {
      if (player.classList.contains("is-missing")) return;
      try {
        await audio.play();
        setPlayingUI(true);
      } catch {
        if (audio.error) {
          markMissing();
        } else {
          setPlayingUI(false);
        }
      }
    };

    startGardenMusic = () => {
      if (audio.paused) {
        attemptPlay();
      }
    };

    const sourceEl = audio.querySelector("source");
    sourceEl?.addEventListener("error", markMissing);
    audio.addEventListener("error", markMissing);

    playBtn.addEventListener("click", () => {
      if (player.classList.contains("is-missing")) return;

      if (audio.paused) {
        attemptPlay();
      } else {
        audio.pause();
        setPlayingUI(false);
      }
    });

    audio.addEventListener("ended", () => setPlayingUI(false));

    volumeSlider.addEventListener("input", () => {
      const value = Number(volumeSlider.value);
      audio.volume = value;
      audio.muted = value === 0;
      player.classList.toggle("is-muted", audio.muted);
      muteBtn?.setAttribute("aria-pressed", String(audio.muted));
    });

    muteBtn?.addEventListener("click", () => {
      audio.muted = !audio.muted;
      player.classList.toggle("is-muted", audio.muted);
      muteBtn.setAttribute("aria-pressed", String(audio.muted));
      muteBtn.setAttribute("aria-label", audio.muted ? "Unmute music" : "Mute music");
    });
  }

  /* ------------------------------------------------------------------------
     11. Navigation, Mobile Drawer, Scroll Spy & Back to Top
     ------------------------------------------------------------------------ */
  function initNavigationAndScroll() {
    const navToggle = document.getElementById("nav-toggle");
    const navLinksWrap = document.getElementById("nav-links");
    const navLinks = document.querySelectorAll(".nav-link");
    const backToTop = document.getElementById("back-to-top");

    const closeMenu = () => {
      navToggle?.setAttribute("aria-expanded", "false");
      navLinksWrap?.classList.remove("is-open");
    };

    navToggle?.addEventListener("click", () => {
      const expanded = navToggle.getAttribute("aria-expanded") === "true";
      navToggle.setAttribute("aria-expanded", String(!expanded));
      navLinksWrap?.classList.toggle("is-open", !expanded);
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });

    // Back to top button visibility & scroll spy
    const sectionIds = ["hero", "memories", "reasons", "letter", "surprises"];
    const sections = sectionIds
      .map((id) => document.getElementById(id))
      .filter(Boolean);

    const onScroll = () => {
      const scrollY = window.scrollY;
      backToTop?.classList.toggle("is-visible", scrollY > 420);

      let currentId = "hero";
      for (const sec of sections) {
        const rect = sec.getBoundingClientRect();
        if (rect.top <= window.innerHeight * 0.38) {
          currentId = sec.id;
        }
      }

      navLinks.forEach((link) => {
        const target = link.getAttribute("href")?.replace("#", "");
        link.classList.toggle("is-active", target === currentId);
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    backToTop?.addEventListener("click", () => {
      window.scrollTo({
        top: 0,
        behavior: prefersReducedMotion.matches ? "auto" : "smooth"
      });
    });
  }

  /* ------------------------------------------------------------------------
     12. Scroll Reveal Observer
     ------------------------------------------------------------------------ */
  let revealObserver = null;

  function observeReveals() {
    const elements = document.querySelectorAll(".reveal:not(.is-visible)");
    if (!elements.length) return;

    if (prefersReducedMotion.matches || !("IntersectionObserver" in window)) {
      elements.forEach((el) => el.classList.add("is-visible"));
      return;
    }

    if (!revealObserver) {
      revealObserver = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              const delay = Number(entry.target.dataset.revealDelay || 0);
              window.setTimeout(() => {
                entry.target.classList.add("is-visible");
              }, delay);
              revealObserver.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: "0px 0px -32px 0px" }
      );
    }

    elements.forEach((el) => revealObserver.observe(el));
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  document.addEventListener("DOMContentLoaded", () => {
    renderMemories();
    renderReasons();
    renderLetter();
    initWelcomeGate();
    initFloatingPetals();
    initCursorTrail();
    initLightbox();
    initEnvelope();
    initSurprises();
    initWishCandles();
    initLilyPatch();
    initMusicPlayer();
    initNavigationAndScroll();
    observeReveals();
  });
})();

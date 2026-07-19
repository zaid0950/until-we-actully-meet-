/* =====================================================================
   UNTIL WE MEET — SCRIPT.JS
   Plain vanilla JavaScript. Each function below controls one feature
   of the site. Read the comment above a function to know what it does.
   ===================================================================== */

/* ---------------------------------------------------------------------
   CONFIG — change these two values to customize the site
--------------------------------------------------------------------- */
const SITE_PASSWORD = "muss";              // password required to unlock the site
const RELATIONSHIP_START_DATE = new Date("2025-04-22T00:00:00");

const LOVE_LETTER_TEXT =
`No matter where life takes us,
I promise I'll always choose you.
You are the best thing that happened to me ❤️`;

/* =====================================================================
   1. LOADING SCREEN CONTROL
   Fills the loading bar over ~2.2s, then fades the loader out and
   reveals the password screen underneath.
   ===================================================================== */
function initLoadingScreen() {
  const loadingScreen = document.getElementById("loading-screen");
  const passwordScreen = document.getElementById("password-screen");
  const barFill = document.getElementById("loader-bar-fill");

  let progress = 0;
  const interval = setInterval(() => {
    progress += Math.random() * 18 + 6; // uneven increments feel more natural
    if (progress >= 100) {
      progress = 100;
      clearInterval(interval);

      // small pause at 100% before transitioning
      setTimeout(() => {
        loadingScreen.style.opacity = "0";
        loadingScreen.style.visibility = "hidden";
        passwordScreen.classList.remove("hidden");
        setTimeout(() => loadingScreen.remove(), 900);
      }, 400);
    }
    barFill.style.width = progress + "%";
  }, 220);
}

/* =====================================================================
   2. PASSWORD VERIFICATION
   Checks the typed password against SITE_PASSWORD. Wrong password
   shakes the card and shows an error. Correct password bursts hearts
   and reveals the main site.
   ===================================================================== */
function initPasswordScreen() {
  const form = document.getElementById("password-form");
  const input = document.getElementById("password-input");
  const errorText = document.getElementById("password-error");
  const card = document.querySelector(".password-card");
  const passwordScreen = document.getElementById("password-screen");
  const mainSite = document.getElementById("main-site");

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    const typed = input.value.trim().toLowerCase();

    if (typed === SITE_PASSWORD.toLowerCase()) {
      unlockSite();
    } else {
      // wrong password: shake the card and show the error message
      errorText.classList.remove("hidden");
      card.classList.remove("shake");
      void card.offsetWidth; // restart animation trick
      card.classList.add("shake");
      input.value = "";
    }
  });

  function unlockSite() {
    burstHeartsFromCenter(document.getElementById("lock-hearts-burst"), 26);

    setTimeout(() => {
      passwordScreen.style.opacity = "0";
      setTimeout(() => {
        passwordScreen.classList.add("hidden");
        mainSite.classList.remove("hidden");
        startAllSiteFeatures(); // kick off everything that needs the site visible
      }, 500);
    }, 700);
  }
}

// Creates a short burst of heart emojis that float upward from a container
function burstHeartsFromCenter(container, count) {
  for (let i = 0; i < count; i++) {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = "❤️";
    heart.style.left = 50 + (Math.random() * 40 - 20) + "%";
    heart.style.bottom = "40%";
    heart.style.setProperty("--drift", (Math.random() * 80 - 40) + "px");
    heart.style.animationDuration = 1.6 + Math.random() * 1.2 + "s";
    heart.style.fontSize = 14 + Math.random() * 16 + "px";
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }
}

/* Runs once the password screen is passed and the real site is shown */
function startAllSiteFeatures() {
  generateFloatingHearts();
  generateStars();
  initSmoothScrolling();
  initTypewriter();
  initLoveCounter();
  initGalleryLightbox();
  initVideoModal();
  initAudioPlayers();
  initEnvelope();
  initScrollReveal();
  initFireworksAndFinalSurprise();
  initMusicToggle();
  initCursorHeartTrail();
}

/* =====================================================================
   3. GENERATE FLOATING HEARTS
   Continuously spawns small hearts that drift upward inside the hero
   section, for a dreamy ambient effect.
   ===================================================================== */
function generateFloatingHearts() {
  const layer = document.getElementById("hero-hearts");
  if (!layer) return;

  function spawnHeart() {
    const heart = document.createElement("span");
    heart.className = "floating-heart";
    heart.textContent = Math.random() > 0.5 ? "❤️" : "💕";
    heart.style.left = Math.random() * 100 + "%";
    heart.style.setProperty("--drift", (Math.random() * 100 - 50) + "px");
    heart.style.animationDuration = 6 + Math.random() * 6 + "s";
    heart.style.fontSize = 12 + Math.random() * 14 + "px";
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 12000);
  }

  // spawn a handful immediately, then keep spawning gradually
  for (let i = 0; i < 8; i++) setTimeout(spawnHeart, i * 400);
  setInterval(spawnHeart, 1400);
}

/* =====================================================================
   4. GENERATE STARS
   Scatters small twinkling star dots across the hero background.
   ===================================================================== */
function generateStars() {
  const layer = document.getElementById("hero-stars");
  if (!layer) return;

  const starCount = window.innerWidth < 600 ? 40 : 80;
  for (let i = 0; i < starCount; i++) {
    const star = document.createElement("span");
    star.className = "star";
    star.style.top = Math.random() * 100 + "%";
    star.style.left = Math.random() * 100 + "%";
    star.style.animationDuration = 2 + Math.random() * 3 + "s";
    star.style.animationDelay = Math.random() * 3 + "s";
    layer.appendChild(star);
  }
}

/* =====================================================================
   5. SMOOTH SCROLLING
   Makes the hero's "scroll hint" (and any future in-page anchor links)
   glide smoothly to their target section instead of jumping instantly.
   ===================================================================== */
function initSmoothScrolling() {
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (e) => {
      const target = document.querySelector(link.getAttribute("href"));
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    });
  });
}

/* =====================================================================
   6. TYPEWRITER ANIMATION
   Types the love letter text out one character at a time, only once
   the envelope has been opened (see initEnvelope below).
   ===================================================================== */
function typeWriterEffect(el, text, speed = 35) {
  el.textContent = "";
  let i = 0;
  function typeChar() {
    if (i < text.length) {
      el.textContent += text.charAt(i);
      i++;
      setTimeout(typeChar, speed);
    }
  }
  typeChar();
}

// Prepares the letter element; actual typing is triggered by initEnvelope()
function initTypewriter() {
  // Nothing to do on load — kept as its own function per the spec so the
  // typewriter logic is easy to find. See typeWriterEffect() above.
}

/* =====================================================================
   7. LOVE COUNTER
   Calculates elapsed days/hours/minutes/seconds since the relationship
   start date and updates the DOM every second.
   ===================================================================== */
function initLoveCounter() {
  const daysEl = document.getElementById("counter-days");
  const hoursEl = document.getElementById("counter-hours");
  const minutesEl = document.getElementById("counter-minutes");
  const secondsEl = document.getElementById("counter-seconds");
  if (!daysEl) return;

  function updateCounter() {
    const now = new Date();
    let diff = Math.max(0, now - RELATIONSHIP_START_DATE); // milliseconds

    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((diff / (1000 * 60)) % 60);
    const seconds = Math.floor((diff / 1000) % 60);

    daysEl.textContent = days;
    hoursEl.textContent = String(hours).padStart(2, "0");
    minutesEl.textContent = String(minutes).padStart(2, "0");
    secondsEl.textContent = String(seconds).padStart(2, "0");
  }

  updateCounter();
  setInterval(updateCounter, 1000);
}

/* =====================================================================
   8. GALLERY LIGHTBOX
   Clicking any gallery photo opens it fullscreen in a lightbox overlay.
   ===================================================================== */
function initGalleryLightbox() {
  const items = document.querySelectorAll(".gallery-item img");
  const lightbox = document.getElementById("lightbox");
  const lightboxImg = document.getElementById("lightbox-img");
  const closeBtn = document.getElementById("lightbox-close");
  if (!lightbox) return;

  items.forEach((img) => {
    img.parentElement.addEventListener("click", () => {
      lightboxImg.src = img.src;
      lightboxImg.alt = img.alt;
      lightbox.classList.remove("hidden");
    });
  });

  function closeLightbox() {
    lightbox.classList.add("hidden");
    lightboxImg.src = "";
  }

  closeBtn.addEventListener("click", closeLightbox);
  lightbox.addEventListener("click", (e) => {
    if (e.target === lightbox) closeLightbox();
  });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeLightbox();
  });
}

/* =====================================================================
   9. VIDEO MODAL
   Hovering a video card plays a silent preview loop. Clicking it opens
   a fullscreen modal with sound + controls.
   ===================================================================== */
function initVideoModal() {
  const cards = document.querySelectorAll(".video-card");
  const modal = document.getElementById("video-modal");
  const modalPlayer = document.getElementById("video-modal-player");
  const closeBtn = document.getElementById("video-modal-close");
  if (!modal) return;

  cards.forEach((card) => {
    const previewVideo = card.querySelector("video");

    // autoplay preview on hover (muted, as required for autoplay policies)
    card.addEventListener("mouseenter", () => previewVideo.play().catch(() => {}));
    card.addEventListener("mouseleave", () => {
      previewVideo.pause();
      previewVideo.currentTime = 0;
    });

    // open fullscreen modal on click
    card.addEventListener("click", () => {
      modalPlayer.src = card.dataset.video;
      modal.classList.remove("hidden");
      modalPlayer.play().catch(() => {});
    });
  });

  function closeModal() {
    modalPlayer.pause();
    modalPlayer.src = "";
    modal.classList.add("hidden");
  }

  closeBtn.addEventListener("click", closeModal);
  modal.addEventListener("click", (e) => {
    if (e.target === modal) closeModal();
  });
}

/* =====================================================================
   10. AUDIO PLAYER (voice notes)
   Plays a voice note when its card's play button is clicked, animates
   the waveform bars while playing, and pauses any other voice note
   that might already be playing.
   ===================================================================== */
function initAudioPlayers() {
  const cards = document.querySelectorAll(".voice-card");
  const player = document.getElementById("voice-audio-player");
  if (!player) return;

  let activeCard = null;

  cards.forEach((card) => {
    const btn = card.querySelector(".voice-play-btn");

    btn.addEventListener("click", () => {
      const src = card.dataset.audio;

      // if this card is already playing, pause it
      if (activeCard === card && !player.paused) {
        player.pause();
        card.classList.remove("playing");
        btn.textContent = "▶";
        activeCard = null;
        return;
      }

      // stop whichever card was previously playing
      if (activeCard) {
        activeCard.classList.remove("playing");
        activeCard.querySelector(".voice-play-btn").textContent = "▶";
      }

      player.src = src;
      player.play().catch(() => {});
      card.classList.add("playing");
      btn.textContent = "❚❚";
      activeCard = card;
    });
  });

  player.addEventListener("ended", () => {
    if (activeCard) {
      activeCard.classList.remove("playing");
      activeCard.querySelector(".voice-play-btn").textContent = "▶";
      activeCard = null;
    }
  });
}

/* =====================================================================
   ENVELOPE / LOVE LETTER INTERACTION
   Clicking the closed envelope flips the flap open and reveals the
   letter, which then types itself out using typeWriterEffect().
   ===================================================================== */
function initEnvelope() {
  const envelope = document.getElementById("envelope");
  const letterEl = document.getElementById("letter-text");
  const hint = document.getElementById("envelope-hint");
  if (!envelope) return;

  let opened = false;

  envelope.addEventListener("click", () => {
    if (opened) return;
    opened = true;

    envelope.classList.add("open");
    hint.style.opacity = "0";

    // wait for the flap-opening animation before typing the letter
    setTimeout(() => typeWriterEffect(letterEl, LOVE_LETTER_TEXT, 35), 600);
  });
}

/* =====================================================================
   SCROLL REVEAL
   Uses IntersectionObserver to add an "in-view" class to timeline
   items, gallery photos, video cards, and voice cards as they enter
   the viewport, triggering their CSS reveal transitions.
   ===================================================================== */
function initScrollReveal() {
  const targets = document.querySelectorAll(".reveal-on-scroll");
  if (!targets.length) return;

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("in-view");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.2 }
  );

  targets.forEach((el) => observer.observe(el));
}

/* =====================================================================
   11. FIREWORKS ANIMATION + FINAL SURPRISE
   Clicking "Open My Heart" launches a canvas fireworks show, drops
   rose petals, bursts hearts, and reveals the closing message.
   ===================================================================== */
function initFireworksAndFinalSurprise() {
  const btn = document.getElementById("open-heart-btn");
  const canvas = document.getElementById("fireworks-canvas");
  const petalsContainer = document.getElementById("petals-container");
  const finalMessage = document.getElementById("final-message");
  if (!btn || !canvas) return;

  const ctx = canvas.getContext("2d");
  let particles = [];
  let animationId = null;

  function resizeCanvas() {
    const section = document.getElementById("final-surprise");
    canvas.width = section.offsetWidth;
    canvas.height = section.offsetHeight;
  }
  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);

  // one exploding firework burst at (x, y)
  function createFirework(x, y) {
    const colors = ["#e11d48", "#d9a6ac", "#ffffff", "#b76e79"];
    const particleCount = 44;
    for (let i = 0; i < particleCount; i++) {
      const angle = (Math.PI * 2 * i) / particleCount;
      const speed = 2 + Math.random() * 3;
      particles.push({
        x, y,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        alpha: 1,
        color: colors[Math.floor(Math.random() * colors.length)],
        size: 2 + Math.random() * 2,
      });
    }
  }

  function animateFireworks() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;
      p.vy += 0.04; // gravity
      p.alpha -= 0.012;

      ctx.globalAlpha = Math.max(p.alpha, 0);
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });
    particles = particles.filter((p) => p.alpha > 0);
    ctx.globalAlpha = 1;
    animationId = requestAnimationFrame(animateFireworks);
  }

  // creates falling rose petals across the section
  function spawnPetals(count) {
    for (let i = 0; i < count; i++) {
      setTimeout(() => {
        const petal = document.createElement("span");
        petal.className = "petal";
        petal.style.left = Math.random() * 100 + "%";
        petal.style.animationDuration = 4 + Math.random() * 3 + "s";
        petal.style.background = Math.random() > 0.5 ? "#e11d48" : "#b76e79";
        petalsContainer.appendChild(petal);
        setTimeout(() => petal.remove(), 7500);
      }, i * 120);
    }
  }

  btn.addEventListener("click", () => {
    const rect = canvas.getBoundingClientRect();

    // launch several firework bursts at random positions
    for (let i = 0; i < 6; i++) {
      setTimeout(() => {
        createFirework(
          Math.random() * rect.width,
          rect.height * 0.2 + Math.random() * rect.height * 0.4
        );
      }, i * 350);
    }

    if (!animationId) animateFireworks();

    spawnPetals(30);
    burstHeartsFromCenter(petalsContainer, 20);

    btn.disabled = true;
    setTimeout(() => {
      finalMessage.classList.remove("hidden");
    }, 900);
  });
}

/* =====================================================================
   MUSIC TOGGLE
   Plays / pauses the soft background music track. Starts muted by
   default so nothing plays without the user's choice.
   ===================================================================== */
function initMusicToggle() {
  const btn = document.getElementById("music-toggle");
  const icon = document.getElementById("music-icon");
  const music = document.getElementById("bg-music");
  if (!btn) return;

  let playing = false;

  btn.addEventListener("click", () => {
    if (playing) {
      music.pause();
      icon.textContent = "🎵";
      btn.classList.add("muted");
    } else {
      music.volume = 0.35;
      music.play().catch(() => {});
      icon.textContent = "🔊";
      btn.classList.remove("muted");
    }
    playing = !playing;
  });

  btn.classList.add("muted");
}

/* =====================================================================
   12. CURSOR HEART TRAIL
   Leaves a small fading heart behind the mouse cursor as it moves
   (throttled so it doesn't flood the page with elements).
   ===================================================================== */
function initCursorHeartTrail() {
  const container = document.getElementById("cursor-trail-container");
  if (!container) return;

  let lastSpawn = 0;
  const throttleMs = 90;

  document.addEventListener("mousemove", (e) => {
    const now = Date.now();
    if (now - lastSpawn < throttleMs) return;
    lastSpawn = now;

    const heart = document.createElement("span");
    heart.className = "cursor-heart";
    heart.textContent = "❤";
    heart.style.left = e.clientX + "px";
    heart.style.top = e.clientY + "px";
    container.appendChild(heart);
    setTimeout(() => heart.remove(), 900);
  });
}

/* =====================================================================
   INITIALIZE ON PAGE LOAD
   Only the loader + password screen start immediately. Everything
   else (startAllSiteFeatures) begins after the password is correct.
   ===================================================================== */
document.addEventListener("DOMContentLoaded", () => {
  initLoadingScreen();
  initPasswordScreen();
});

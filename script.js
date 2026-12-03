// =========================================================
// 1. FALLING ROYAL GLITTER OVER HERO
// =========================================================
(function initGlitter() {
  const canvas = document.getElementById("glitterCanvas");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let particles = [];

  function resize() {
    canvas.width = canvas.offsetWidth;
    canvas.height = canvas.offsetHeight;
  }

  function createParticles() {
    particles = [];
    const count = Math.min(65, Math.floor(canvas.width / 18));
    const colors = ["#FFF8EF", "#EBD0B3", "#BD846D", "#FFFFFF"];
    for (let i = 0; i < count; i++) {
      particles.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 2.1 + 0.8,
        vy: Math.random() * 0.55 + 0.2,
        vx: (Math.random() - 0.5) * 0.3,
        alpha: Math.random(),
        pulse: Math.random() * 0.025 + 0.008,
        color: colors[Math.floor(Math.random() * colors.length)]
      });
    }
  }

  function animate() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (const p of particles) {
      p.y += p.vy;
      p.x += p.vx;
      p.alpha += p.pulse;
      if (p.alpha > 1 || p.alpha < 0.15) p.pulse *= -1;
      if (p.y > canvas.height) {
        p.y = -6;
        p.x = Math.random() * canvas.width;
      }

      ctx.save();
      ctx.globalAlpha = Math.max(0.1, Math.min(1, p.alpha));
      ctx.fillStyle = p.color;
      ctx.beginPath();
      ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }
    requestAnimationFrame(animate);
  }

  resize();
  createParticles();
  animate();
  window.addEventListener("resize", () => {
    resize();
    createParticles();
  });
})();

// =========================================================
// 2. SCRATCH-TO-REVEAL DATE CARD + ROSE PETAL SHOWER
// =========================================================
function triggerRosePetals() {
  const container = document.getElementById("petalContainer");
  const shades = ["#732C3F", "#A64B62", "#BD846D", "#D99B8C", "#E6B8B8"];

  for (let i = 0; i < 48; i++) {
    const petal = document.createElement("span");
    petal.className = "rose-petal";
    petal.style.left = `${Math.random() * 100}vw`;
    petal.style.background = shades[Math.floor(Math.random() * shades.length)];
    petal.style.setProperty("--sway", `${(Math.random() - 0.5) * 140}px`);
    const duration = 3.2 + Math.random() * 2.6;
    petal.style.animationDuration = `${duration}s`;
    petal.style.animationDelay = `${Math.random() * 0.9}s`;
    container.appendChild(petal);

    setTimeout(() => petal.remove(), (duration + 1.2) * 1000);
  }
}

(function initScratchCard() {
  const canvas = document.getElementById("scratchCanvas");
  const fallbackBtn = document.getElementById("revealFallbackBtn");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  let isDrawing = false;
  let revealed = false;

  // Paint Rose-Gold Foil Cover
  const grad = ctx.createLinearGradient(0, 0, canvas.width, canvas.height);
  grad.addColorStop(0, "#D6A894");
  grad.addColorStop(0.5, "#BD846D");
  grad.addColorStop(1, "#A86F59");
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  // Subtle foil text
  ctx.fillStyle = "#FFF8EF";
  ctx.font = "italic 16px 'Libre Baskerville', serif";
  ctx.textAlign = "center";
  ctx.fillText("Scratch Here to Reveal", canvas.width / 2, canvas.height / 2 + 6);

  function getPos(e) {
    const rect = canvas.getBoundingClientRect();
    const clientX = e.touches ? e.touches[0].clientX : e.clientX;
    const clientY = e.touches ? e.touches[0].clientY : e.clientY;
    return {
      x: ((clientX - rect.left) / rect.width) * canvas.width,
      y: ((clientY - rect.top) / rect.height) * canvas.height
    };
  }

  function scratch(e) {
    if (!isDrawing || revealed) return;
    e.preventDefault();
    const { x, y } = getPos(e);
    ctx.globalCompositeOperation = "destination-out";
    ctx.beginPath();
    ctx.arc(x, y, 22, 0, Math.PI * 2);
    ctx.fill();
    checkReveal();
  }

  function checkReveal() {
    const data = ctx.getImageData(0, 0, canvas.width, canvas.height).data;
    let cleared = 0;
    for (let i = 3; i < data.length; i += 16) {
      if (data[i] === 0) cleared++;
    }
    const percent = (cleared / (data.length / 16)) * 100;
    if (percent > 42) finishReveal();
  }

  function finishReveal() {
    if (revealed) return;
    revealed = true;
    canvas.style.transition = "opacity 0.5s ease";
    canvas.style.opacity = "0";
    setTimeout(() => (canvas.style.display = "none"), 500);
    if (fallbackBtn) fallbackBtn.style.display = "none";
    triggerRosePetals();
  }

  canvas.addEventListener("mousedown", (e) => { isDrawing = true; scratch(e); });
  canvas.addEventListener("mousemove", scratch);
  window.addEventListener("mouseup", () => (isDrawing = false));

  canvas.addEventListener("touchstart", (e) => { isDrawing = true; scratch(e); }, { passive: false });
  canvas.addEventListener("touchmove", scratch, { passive: false });
  window.addEventListener("touchend", () => (isDrawing = false));

  if (fallbackBtn) {
    fallbackBtn.addEventListener("click", finishReveal);
  }
})();

// =========================================================
// 3. LIVE COUNTDOWN TIMER (IST: 12 Feb 2027, 9:23 AM)
// =========================================================
const muhurthamDate = new Date("2027-02-12T09:23:00+05:30").getTime();

function updateCountdown() {
  const gap = muhurthamDate - Date.now();
  if (gap <= 0) {
    document.getElementById("countdown").innerHTML =
      '<p style="grid-column:1/-1; font-style:italic; color:#732C3F;">Shubha Vivaha! Today is the Wedding Day!</p>';
    return;
  }
  const days = Math.floor(gap / (1000 * 60 * 60 * 24));
  const hours = Math.floor((gap % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
  const minutes = Math.floor((gap % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((gap % (1000 * 60)) / 1000);

  document.getElementById("days").textContent = String(days).padStart(2, "0");
  document.getElementById("hours").textContent = String(hours).padStart(2, "0");
  document.getElementById("minutes").textContent = String(minutes).padStart(2, "0");
  document.getElementById("seconds").textContent = String(seconds).padStart(2, "0");
}
updateCountdown();
setInterval(updateCountdown, 1000);

// =========================================================
// 4. MUSIC TOGGLE & SHARE BUTTON
// =========================================================
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
let isPlaying = false;

musicToggle.addEventListener("click", () => {
  if (!isPlaying) {
    bgMusic.play().then(() => {
      isPlaying = true;
      musicToggle.classList.add("playing");
    }).catch(() => {
      alert("Upload your flute track to audio/flute.mp3 in your repository to enable music.");
    });
  } else {
    bgMusic.pause();
    isPlaying = false;
    musicToggle.classList.remove("playing");
  }
});

document.getElementById("shareBtn").addEventListener("click", () => {
  if (navigator.share) {
    navigator.share({
      title: "Sangamesh & Sanjana — Wedding Invitation",
      text: "You are warmly invited to celebrate the wedding of Sangamesh & Sanjana! #Sanmesh",
      url: window.location.href
    }).catch(() => {});
  } else {
    document.getElementById("rsvp").scrollIntoView({ behavior: "smooth" });
  }
});

// =========================================================
// 5. DRESS CODE MODAL
// =========================================================
const dressModal = document.getElementById("dressModal");
const dressModalTitle = document.getElementById("dressModalTitle");
const dressModalBody = document.getElementById("dressModalBody");

document.querySelectorAll("[data-dress-title]").forEach((btn) => {
  btn.addEventListener("click", () => {
    dressModalTitle.textContent = btn.dataset.dressTitle;
    dressModalBody.textContent = btn.dataset.dressBody;
    dressModal.hidden = false;
  });
});

document.getElementById("closeModal").addEventListener("click", () => {
  dressModal.hidden = true;
});
dressModal.addEventListener("click", (e) => {
  if (e.target === dressModal) dressModal.hidden = true;
});

// =========================================================
// 6. INTERACTIVE WAX-SEAL RSVP & WHATSAPP SUBMIT
// =========================================================
const attendanceInput = document.getElementById("attendanceValue");
document.querySelectorAll(".seal-card").forEach((card) => {
  card.addEventListener("click", () => {
    document.querySelectorAll(".seal-card").forEach((c) => c.classList.remove("active"));
    card.classList.add("active");
    attendanceInput.value = card.dataset.value;
  });
});

document.getElementById("rsvpForm").addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const contact = document.getElementById("guestContact").value.trim();
  const guests = document.getElementById("guestsCount").value;
  const attendance = attendanceInput.value;
  const travel = document.getElementById("travelStatus").value;
  const song = document.getElementById("danceSong").value.trim();
  const note = document.getElementById("guestNote").value.trim();
  const targetNumber = document.getElementById("whatsappTarget").value;

  const selectedEvents = Array.from(
    document.querySelectorAll('input[name="eventsAttending"]:checked')
  ).map((cb) => cb.value);

  let msg = `Namaskara! Wedding RSVP for Sangamesh & Sanjana (#Sanmesh):\n\n`;
  msg += `*Who:* ${name}\n`;
  if (contact) msg += `*Contact:* ${contact}\n`;
  msg += `*Response:* ${attendance}\n`;

  if (attendance.startsWith("Count us in")) {
    msg += `*Guests:* ${guests}\n`;
    if (selectedEvents.length) msg += `*Celebrations:* ${selectedEvents.join(", ")}\n`;
    msg += `*Travel:* ${travel}\n`;
    if (song) msg += `*Dance Floor Song:* ${song}\n`;
  }
  if (note) msg += `*Message:* ${note}\n`;

  window.open(`https://wa.me/${targetNumber}?text=${encodeURIComponent(msg)}`, "_blank");
});

// =========================================================
// 7. SCROLL REVEAL
// =========================================================
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("visible");
    });
  },
  { threshold: 0.1 }
);
document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

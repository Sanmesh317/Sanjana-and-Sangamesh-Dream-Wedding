// 1. LIVE COUNTDOWN TIMER (IST: February 12, 2027 at 9:23 AM)
const muhurthamDate = new Date("2027-02-12T09:23:00+05:30").getTime();

function updateCountdown() {
  const now = new Date().getTime();
  const gap = muhurthamDate - now;

  if (gap <= 0) {
    document.getElementById("countdown").innerHTML =
      '<p style="grid-column: 1 / -1; font-size: 1.15rem; color: #e8c97a;">Shubha Vivaha! Today is the Wedding Day!</p>';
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

// 2. FLOATING FLUTE MUSIC PLAY / PAUSE
const bgMusic = document.getElementById("bgMusic");
const musicToggle = document.getElementById("musicToggle");
const musicLabel = document.getElementById("musicLabel");
let isPlaying = false;

musicToggle.addEventListener("click", () => {
  if (!isPlaying) {
    bgMusic.play().then(() => {
      isPlaying = true;
      musicLabel.textContent = "Pause Music";
    }).catch(() => {
      alert("Upload your instrumental flute file to audio/flute.mp3 in your repository to enable music.");
    });
  } else {
    bgMusic.pause();
    isPlaying = false;
    musicLabel.textContent = "Play Music";
  }
});

// 3. WHATSAPP RSVP HANDLER
document.getElementById("rsvpForm").addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("guestName").value.trim();
  const attendance = document.getElementById("attendance").value;
  const guests = document.getElementById("guestsCount").value;
  const travel = document.getElementById("travelStatus").value;
  const targetNumber = document.getElementById("whatsappTarget").value;
  const note = document.getElementById("guestNote").value.trim();

  const selectedEvents = Array.from(
    document.querySelectorAll('input[name="eventsAttending"]:checked')
  ).map((cb) => cb.value);

  let message = `Namaskara! Wedding RSVP for Sangamesh & Umamaheshwari (#Sanmesh):\n\n`;
  message += `*Name:* ${name}\n`;
  message += `*Status:* ${attendance}\n`;

  if (attendance === "Joyfully Accepts") {
    message += `*Guests:* ${guests}\n`;
    if (selectedEvents.length > 0) {
      message += `*Events:* ${selectedEvents.join(", ")}\n`;
    }
    message += `*Travel:* ${travel}\n`;
  }

  if (note) {
    message += `*Blessings:* ${note}\n`;
  }

  const whatsappURL = `https://wa.me/${targetNumber}?text=${encodeURIComponent(message)}`;
  window.open(whatsappURL, "_blank");
});

// 4. SCROLL FADE-IN ANIMATION
const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("visible");
      }
    });
  },
  { threshold: 0.12 }
);

document.querySelectorAll(".fade-in").forEach((el) => observer.observe(el));

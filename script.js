:root {
  --ivory: #FFF8EF;
  --blush: #F7ECE4;
  --mulberry: #732C3F;
  --rose-gold: #BD846D;
  --sage: #6B7D67;
  --sage-soft: #EEF2EB;
  --charcoal: #362B29;
  --muted: #6E5D59;
  --white: #FFFFFF;
  --border-soft: rgba(189, 132, 109, 0.35);
  --shadow: 0 12px 32px rgba(54, 43, 41, 0.06);
}

* {
  box-sizing: border-box;
  margin: 0;
  padding: 0;
}

html {
  scroll-behavior: smooth;
}

/* Ivory Silk Base + Fine-Line Sage Jasmine / Eucalyptus Sprig Pattern */
body {
  font-family: "Libre Baskerville", Georgia, serif;
  color: var(--charcoal);
  background-color: var(--ivory);
  line-height: 1.75;
  font-size: 15px;
  overflow-x: hidden;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='240' height='240' viewBox='0 0 240 240'%3E%3Cg fill='none' stroke='%236B7D67' stroke-opacity='0.14' stroke-width='0.9' stroke-linecap='round'%3E%3Cpath d='M35 190 C55 150, 75 110, 105 45'/%3E%3Cpath d='M58 145 C42 138, 36 126, 48 122 C58 119, 64 132, 58 145 Z'/%3E%3Cpath d='M72 115 C90 112, 98 100, 88 94 C78 88, 70 100, 72 115 Z'/%3E%3Cpath d='M86 84 C70 78, 66 66, 76 62 C86 58, 92 70, 86 84 Z'/%3E%3Ccircle cx='105' cy='42' r='3.5'/%3E%3Cpath d='M185 210 C170 175, 165 140, 195 95'/%3E%3Cpath d='M174 166 C158 164, 152 152, 162 146 C172 142, 178 154, 174 166 Z'/%3E%3Cpath d='M180 132 C196 130, 202 118, 192 112 C182 108, 176 120, 180 132 Z'/%3E%3Ccircle cx='196' cy='91' r='3'/%3E%3C/g%3E%3C/svg%3E");
}

/* Rose Petal Confetti Layer */
.petal-container {
  position: fixed;
  inset: 0;
  pointer-events: none;
  z-index: 999;
  overflow: hidden;
}

.rose-petal {
  position: absolute;
  top: -30px;
  width: 18px;
  height: 14px;
  border-radius: 75% 25% 70% 30% / 65% 35% 65% 35%;
  opacity: 0.9;
  animation: petalFall linear forwards;
}

@keyframes petalFall {
  0% {
    transform: translateY(0) translateX(0) rotate(0deg);
    opacity: 0.95;
  }
  50% {
    transform: translateY(50vh) translateX(var(--sway)) rotate(180deg);
    opacity: 0.85;
  }
  100% {
    transform: translateY(105vh) translateX(calc(var(--sway) * -1)) rotate(360deg);
    opacity: 0;
  }
}

/* Editorial Ivory Navbar */
.navbar {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 68px;
  padding: 0 5%;
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  align-items: center;
  background: rgba(255, 248, 239, 0.92);
  backdrop-filter: blur(8px);
  border-bottom: 1px solid rgba(107, 125, 103, 0.16);
  z-index: 100;
}

.monogram {
  font-family: "Libre Baskerville", serif;
  font-size: 1.3rem;
  letter-spacing: 2px;
  color: var(--charcoal);
  text-decoration: none;
  justify-self: start;
}

.monogram span {
  font-style: italic;
  color: var(--sage);
  margin: 0 2px;
}

.nav-links {
  display: flex;
  gap: 1.6rem;
  justify-self: center;
}

.nav-links a {
  text-decoration: none;
  font-size: 0.72rem;
  letter-spacing: 2.2px;
  text-transform: uppercase;
  color: var(--charcoal);
  transition: color 0.2s ease;
}

.nav-links a:hover {
  color: var(--mulberry);
}

.nav-actions {
  display: flex;
  align-items: center;
  gap: 0.7rem;
  justify-self: end;
}

.icon-circle {
  width: 36px;
  height: 36px;
  border-radius: 50%;
  border: 1px solid rgba(107, 125, 103, 0.45);
  background: var(--ivory);
  color: var(--sage);
  cursor: pointer;
  display: grid;
  place-items: center;
  font-size: 0.95rem;
  transition: background 0.2s ease, color 0.2s ease;
}

.icon-circle.playing,
.icon-circle:hover {
  background: var(--sage);
  color: var(--ivory);
}

.pill-cta {
  display: inline-block;
  padding: 0.55rem 1.25rem;
  border-radius: 999px;
  background: var(--sage);
  color: var(--ivory);
  border: none;
  font-family: "Libre Baskerville", serif;
  font-size: 0.68rem;
  letter-spacing: 1.8px;
  text-transform: uppercase;
  text-decoration: none;
  cursor: pointer;
  transition: background 0.2s ease, transform 0.2s ease;
}

.pill-cta:hover {
  background: var(--mulberry);
  transform: translateY(-1px);
}

/* Dreamy Full-Bleed Hero */
.hero {
  position: relative;
  min-height: 100vh

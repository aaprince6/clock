const WEEK = ["SUN", "MON", "TUE", "WED", "THU", "FRI", "SAT"];
const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

let is24Hour = true;
let showMs = false;
let themeIdx = 0;

const themes = [
  { bg: "linear-gradient(135deg,#0c0c1d,#1a1a3e,#2d1b4e)", glow: "rgba(0,200,255,0.3)" },
  { bg: "linear-gradient(135deg,#1a0505,#3e1515,#4e2020)", glow: "rgba(255,80,80,0.3)" },
  { bg: "linear-gradient(135deg,#051a05,#153e15,#204e20)", glow: "rgba(80,255,80,0.3)" },
  { bg: "linear-gradient(135deg,#1a1a05,#3e3e15,#4e4e20)", glow: "rgba(255,255,80,0.3)" },
];

function zero(num, d) {
  return String(num).padStart(d, "0");
}

function createParticles() {
  const c = document.getElementById("bgAnimation");
  for (let i = 0; i < 20; i++) {
    const s = document.createElement("span");
    const sz = Math.random() * 6 + 2;
    s.style.cssText = `width:${sz}px;height:${sz}px;left:${Math.random()*100}%;top:${Math.random()*100}%;animation-duration:${Math.random()*20+10}s;animation-delay:${Math.random()*10}s`;
    c.appendChild(s);
  }
}

function updateTime() {
  const now = new Date();
  let h = now.getHours();
  const ampm = h >= 12 ? "PM" : "AM";

  if (!is24Hour) {
    h = h % 12 || 12;
  }

  document.getElementById("hours").textContent = zero(h, 2);
  document.getElementById("minutes").textContent = zero(now.getMinutes(), 2);
  document.getElementById("seconds").textContent = zero(now.getSeconds(), 2);
  document.getElementById("ms").textContent = zero(now.getMilliseconds(), 3);
  document.getElementById("ms").style.display = showMs ? "inline" : "none";
  document.getElementById("ampm").textContent = ampm;
  document.getElementById("ampm").style.display = is24Hour ? "none" : "inline";

  document.getElementById("date").textContent =
    `${now.getFullYear()} ${MONTHS[now.getMonth()]} ${zero(now.getDate(), 2)} ${WEEK[now.getDay()]}`;
}

document.getElementById("toggleFormat").addEventListener("click", function () {
  is24Hour = !is24Hour;
  this.textContent = is24Hour ? "24H" : "12H";
  this.classList.toggle("active");
});

document.getElementById("toggleMs").addEventListener("click", function () {
  showMs = !showMs;
  this.classList.toggle("active");
});

document.getElementById("toggleTheme").addEventListener("click", function () {
  themeIdx = (themeIdx + 1) % themes.length;
  const t = themes[themeIdx];
  document.body.style.background = t.bg;
  document.querySelector(".time").style.textShadow =
    `0 0 20px ${t.glow}, 0 0 60px ${t.glow.replace("0.3", "0.1")}`;
  document.querySelectorAll(".controls button.active:not(#toggleTheme)").forEach(b => b.classList.remove("active"));
  this.classList.add("active");
});

createParticles();
updateTime();
setInterval(updateTime, 100);

const tg = window.Telegram && window.Telegram.WebApp;
if (tg) { tg.ready(); tg.expand(); }

const N = { decembrist: "Декабрист 🌨️", tree: "Ёлка 🎄", newyear: "Новый год 🎄❄️" };
const B = { decembrist: 0, tree: 30, newyear: 15 };
const p = new URLSearchParams(location.search);
let cur = p.get("mode") || localStorage.getItem("ny_m") || "decembrist";
let exp = Number(p.get("exp") || 0);
let clk = Number(localStorage.getItem("ny_c") || 0);
let pm = Number(localStorage.getItem("ny_pm") || 0);

function calcEnd() {
  const n = Date.now();
  let e = exp > n ? exp : (B[cur] > 0 ? n + B[cur] * 60000 : 0);
  if (pm > 0) e = (e > n ? e : n) + pm * 60000;
  return e;
}
let end = calcEnd();

function tick() {
  document.getElementById("bm").innerText = N[cur];
  const el = document.getElementById("lt");
  if (end <= 0) { el.className = "t-val inf"; el.innerText = "♾️ Бесконечно"; return; }
  const d = Math.max(0, Math.floor((end - Date.now()) / 1000));
  el.className = "t-val";
  el.innerText = d === 0 ? "00:00" : String(Math.floor(d / 60)).padStart(2, "0") + ":" + String(d % 60).padStart(2, "0");
}
setInterval(tick, 1000);

function upd() {
  document.getElementById("sc").innerText = clk;
  document.getElementById("cl").innerText = 5 - (clk % 5);
  document.getElementById("bm-val").innerText = pm;
  document.getElementById("sb").innerText = pm > 0 ? "🎁 Применить и +" + pm + " мин." : "🎁 Включить настроение";
  tick();
}

function tab(t) {
  document.getElementById("vm").style.display = t === "m" ? "block" : "none";
  document.getElementById("vg").style.display = t === "g" ? "block" : "none";
  document.getElementById("b-m").classList.toggle("active", t === "m");
  document.getElementById("b-g").classList.toggle("active", t === "g");
}

function pick(m) {
  cur = m; exp = 0; end = calcEnd(); localStorage.setItem("ny_m", m);
  document.querySelectorAll(".card").forEach(c => c.classList.remove("active"));
  document.getElementById("o-" + m).classList.add("active");
  upd();
}
pick(cur);

function hit() {
  const g = document.getElementById("gb");
  g.classList.remove("shake"); void g.offsetWidth; g.classList.add("shake");
  clk++;
  if (clk % 5 === 0) {
    pm++; end = (end > Date.now() ? end : Date.now()) + 60000;
    const d = document.createElement("div"); d.className = "pop"; d.innerText = "+1 мин! ⏳";
    g.appendChild(d); setTimeout(() => d.remove(), 900);
  }
  localStorage.setItem("ny_c", clk); localStorage.setItem("ny_pm", pm); upd();
  const sp = document.getElementById("sp");
  for (let i = 0; i < 18; i++) {
    const f = document.createElement("div"); f.className = "flake";
    f.style.cssText = "width:5px;height:5px;left:" + (20 + Math.random() * 175) + "px;top:" + (20 + Math.random() * 130) + "px";
    sp.appendChild(f); setTimeout(() => f.remove(), 1200);
  }
}

function send() {
  const m = pm; pm = 0; localStorage.setItem("ny_pm", "0"); upd();
  if (tg) tg.sendData(JSON.stringify({ mode: cur, bonus_mins: m }));
  }
      

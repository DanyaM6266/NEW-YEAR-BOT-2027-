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
  const bm = document.getElementById("barModeName") || document.getElementById("bm");
  const el = document.getElementById("liveTimer") || document.getElementById("lt");
  if (bm) bm.innerText = N[cur];
  if (!el) return;
  if (end <= 0) { el.className = "timer-val inf"; el.innerText = "♾️ Бесконечно"; return; }
  const d = Math.max(0, Math.floor((end - Date.now()) / 1000));
  el.className = "timer-val";
  el.innerText = d === 0 ? "00:00" : String(Math.floor(d / 60)).padStart(2, "0") + ":" + String(d % 60).padStart(2, "0");
}
setInterval(tick, 1000);

function upd() {
  const sc = document.getElementById("snowScore") || document.getElementById("sc");
  const cl = document.getElementById("clicksLeft") || document.getElementById("cl");
  const bv = document.getElementById("bonusMins") || document.getElementById("bm-val");
  const sb = document.getElementById("mainBtn") || document.getElementById("sb");
  if (sc) sc.innerText = clk;
  if (cl) cl.innerText = 5 - (clk % 5);
  if (bv) bv.innerText = pm;
  if (sb) sb.innerText = pm > 0 ? "🎁 Применить и +" + pm + " мин." : "🎁 Включить настроение";
  tick();
}

function switchTab(t) {
  const isM = (t === "mood" || t === "m");
  const vm = document.getElementById("view-mood") || document.getElementById("vm");
  const vg = document.getElementById("view-game") || document.getElementById("vg");
  const bm = document.getElementById("btn-mood") || document.getElementById("b-m");
  const bg = document.getElementById("btn-game") || document.getElementById("b-g");
  if (vm) vm.style.display = isM ? "block" : "none";
  if (vg) vg.style.display = isM ? "none" : "block";
  if (bm) bm.classList.toggle("active", isM);
  if (bg) bg.classList.toggle("active", !isM);
}
window.tab = switchTab;

function pick(m) {
  cur = m; exp = 0; end = calcEnd(); localStorage.setItem("ny_m", m);
  document.querySelectorAll(".mode-card, .card").forEach(c => c.classList.remove("active"));
  const el = document.getElementById("opt-" + m) || document.getElementById("o-" + m);
  if (el) el.classList.add("active");
  upd();
}
pick(cur);

function shakeSnowGlobe() {
  const g = document.getElementById("globeBox") || document.getElementById("gb");
  if (!g) return;
  g.classList.remove("shake"); void g.offsetWidth; g.classList.add("shake");
  clk++;
  if (clk % 5 === 0) {
    pm++; end = (end > Date.now() ? end : Date.now()) + 60000;
    const d = document.createElement("div"); d.className = "plus-pop"; d.innerText = "+1 мин! ⏳";
    g.appendChild(d); setTimeout(() => d.remove(), 900);
  }
  localStorage.setItem("ny_c", clk); localStorage.setItem("ny_pm", pm); upd();
  const sp = document.getElementById("sphere") || document.getElementById("sp");
  if (!sp) return;
  for (let i = 0; i < 18; i++) {
    const f = document.createElement("div"); f.className = "flake";
    f.style.cssText = "width:5px;height:5px;left:" + (20 + Math.random() * 175) + "px;top:" + (20 + Math.random() * 130) + "px";
    sp.appendChild(f); setTimeout(() => f.remove(), 1200);
  }
}
window.hit = shakeSnowGlobe;

function apply() {
  const m = pm; pm = 0; localStorage.setItem("ny_pm", "0"); upd();
  if (tg) tg.sendData(JSON.stringify({ mode: cur, bonus_mins: m }));
}
window.send = apply;
    

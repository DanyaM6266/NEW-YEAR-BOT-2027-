<!DOCTYPE html>
<html lang="ru">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Новый Год Бот</title>
  <script src="https://telegram.org/js/telegram-web-app.js"></script>
  <style>
    body{margin:0;padding:14px 16px 88px;font-family:sans-serif;background:linear-gradient(180deg,#0f2027,#203a43,#2c5364);color:#fff}
    .bar{background:rgba(0,0,0,.4);border:1px solid #ffd32a;border-radius:14px;padding:11px 14px;margin-bottom:12px;display:flex;justify-content:space-between;font-weight:800}
    .card{background:rgba(255,255,255,.1);border:2px solid transparent;border-radius:16px;padding:14px;margin-bottom:10px;display:flex;justify-content:space-between;align-items:center}
    .card.active{border-color:#2ecc71;background:rgba(46,204,113,.22)}
    .chk{font-size:22px;opacity:.2}
    .card.active .chk{opacity:1}
    .game{background:rgba(255,255,255,.08);border-radius:18px;padding:16px;margin-top:14px;text-align:center}
    .globe{position:relative;width:210px;height:255px;margin:10px auto 0;display:flex;flex-direction:column;align-items:center;user-select:none}
    .globe.shake{animation:shk .35s}
    @keyframes shk{25%{transform:rotate(-9deg)}50%{transform:rotate(9deg)}}
    .sphere{position:relative;width:200px;height:200px;border-radius:50%;background:radial-gradient(circle at 30% 25%,rgba(255,255,255,.45),rgba(160,210,235,.2) 85%);border:2px solid rgba(255,255,255,.45);overflow:hidden}
    .snow{position:absolute;bottom:0;left:0;right:0;height:40px;background:#fff;border-radius:50% 50% 0 0/16px 16px 0 0}
    .scene{position:absolute;bottom:22px;left:50%;transform:translateX(-50%)}
    .base{width:166px;height:60px;margin-top:-20px;background:linear-gradient(90deg,#8b0000,#e62222 50%,#7a0000);border-radius:12px 12px 26px 26px;z-index:2}
    .flake{position:absolute;width:6px;height:6px;background:#fff;border-radius:50%}
    .pop{position:absolute;top:10px;right:10px;background:#2ecc71;padding:4px 10px;border-radius:10px;font-weight:800;z-index:5}
    .btn{position:fixed;bottom:14px;left:16px;right:16px;padding:15px;border:none;border-radius:14px;background:#2ecc71;color:#fff;font-size:16px;font-weight:800}
  </style>
</head>
<body>
  <div class="bar"><span>⏳ <span id="mn">Декабрист 🌨️</span></span><span id="tm" style="color:#ffd32a">♾️ Бесконечно</span></div>

  <div class="card active" id="c-decembrist" onclick="setM('decembrist')"><div><b>Декабрист 🌨️</b><br><small>♾️ Бесконечно • 💬 ★☆☆ | 😂 ★☆☆</small></div><span class="chk">✅</span></div>
  <div class="card" id="c-tree" onclick="setM('tree')"><div><b>Ёлка 🎄</b><br><small>База: 30 мин. • 💬 ★★☆ | 😂 ★★☆</small></div><span class="chk">✅</span></div>
  <div class="card" id="c-newyear" onclick="setM('newyear')"><div><b>Новый год 🎄❄️</b><br><small>База: 15 мин. • 💬 ★★★ | 😂 ★★★</small></div><span class="chk">✅</span></div>

  <div class="game">
    <div style="font-size:17px;font-weight:800">🎮 Снежный шар (+<span id="pm">0</span> мин.)</div>
    <div style="font-size:12px;color:#cbd5e1;margin-top:4px">Кликов: <span id="cl">0</span> (каждые 5 кликов = +1 мин!)</div>
    <div class="globe" id="gb" onclick="tap()">
      <div class="sphere" id="sp">
        <div class="scene"><div style="font-size:88px;line-height:1">🎄</div><div style="font-size:28px;margin-top:-12px">🎁🧸🎁</div></div>
        <div class="snow"></div>
      </div>
      <div class="base"></div>
    </div>
  </div>

  <button class="btn" id="sb" onclick="go()">🎁 Включить настроение</button>

  <script>
    var tg = window.Telegram && window.Telegram.WebApp;
    if (tg) { tg.ready(); tg.expand(); }
    var names = {decembrist:"Декабрист 🌨️", tree:"Ёлка 🎄", newyear:"Новый год 🎄❄️"};
    var base = {decembrist:0, tree:30, newyear:15};
    var mode = "decembrist", clicks = 0, bonus = 0, end = 0;

    setInterval(function() {
      var el = document.getElementById("tm");
      if (end <= 0) { el.innerText = "♾️ Бесконечно"; return; }
      var s = Math.max(0, Math.floor((end - Date.now()) / 1000));
      el.innerText = Math.floor(s / 60) + ":" + (s % 60 < 10 ? "0" : "") + (s % 60);
    }, 1000);

    function setM(m) {
      mode = m;
      document.getElementById("mn").innerText = names[m];
      document.querySelectorAll(".card").forEach(function(el) { el.classList.remove("active"); });
      document.getElementById("c-" + m).classList.add("active");
      end = (base[m] + bonus) > 0 ? Date.now() + (base[m] + bonus) * 60000 : 0;
    }

    function tap() {
      var g = document.getElementById("gb");
      g.classList.remove("shake"); void g.offsetWidth; g.classList.add("shake");
      clicks++;
      if (clicks % 5 === 0) {
        bonus++;
        end = (end > Date.now() ? end : Date.now()) + 60000;
        var p = document.createElement("div"); p.className = "pop"; p.innerText = "+1 мин! ⏳";
        g.appendChild(p); setTimeout(function() { p.remove(); }, 800);
      }
      document.getElementById("cl").innerText = clicks;
      document.getElementById("pm").innerText = bonus;
      document.getElementById("sb").innerText = bonus > 0 ? "🎁 Включить и забрать +" + bonus + " мин." : "🎁 Включить настроение";
      var sp = document.getElementById("sp");
      for (var i = 0; i < 14; i++) {
        var f = document.createElement("div"); f.className = "flake";
        f.style.left = (20 + Math.random() * 160) + "px";
        f.style.top = (20 + Math.random() * 120) + "px";
        sp.appendChild(f);
        (function(el){ setTimeout(function(){ el.remove(); }, 900); })(f);
      }
    }

    function go() {
      if (tg) tg.sendData(JSON.stringify({mode: mode, bonus_mins: bonus}));
    }
  </script>
</body>
</html>

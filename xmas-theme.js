/* ثيم كريسماس 🎄 + تلج خفيف
   الاستخدام: ضيف السطر ده قبل </body> في الصفحة:
   <script src="xmas-theme.js"></script>
   (أو انسخ محتوى الملف كله جوه <script> ... </script> في نفس المكان)
   للرجوع للشكل القديم: شيل السطر. */
(function () {
  "use strict";

  var CSS = `
:root{
  --bg-base:#06140d;--bg-surface:#0b2016;--bg-surface-elevated:#12301f;
  --bg-surface-card:rgba(12,38,26,.82);--bg-glass:rgba(10,34,22,.65);
  --text-main:#fff9ef;--text-secondary:#d3e6d8;--text-muted:#94b3a0;
  --border-dim:rgba(255,255,255,.09);
  --ok:#4ade80;--ok-bg:rgba(74,222,128,.14);--ok-border:rgba(74,222,128,.38);
  --bad:#ff5468;--bad-bg:rgba(255,84,104,.14);--bad-border:rgba(255,84,104,.4);
  --xred:#d7263d;--shadow-gold:0 8px 32px -4px rgba(215,38,61,.3);
}
.ambient-glow::before{background:radial-gradient(circle,rgba(215,38,61,.16),rgba(215,38,61,0) 70%)}
.ambient-glow::after{background:radial-gradient(circle,rgba(47,191,113,.12),rgba(0,0,0,0) 65%)}
.ambient-pattern{opacity:.05;background-image:radial-gradient(#fff 1px,transparent 1px);background-size:34px 34px}

#splashOverlay{background:radial-gradient(circle at 50% 40%,#1b4a30 0,#06140d 70%)}
.splash-cross{background:radial-gradient(circle,rgba(215,38,61,.35),rgba(0,0,0,.6));border-color:rgba(215,38,61,.6);box-shadow:0 0 50px rgba(215,38,61,.45)}

.brand-cross-icon{background:linear-gradient(135deg,#7d1020,#2a0a0f)}
.nav-item.active{background:linear-gradient(90deg,rgba(215,38,61,.3),rgba(215,38,61,.06));color:#fff;border-color:rgba(215,38,61,.5)}
.dock-item.active{background:rgba(215,38,61,.22);color:#fff}
.mobile-dock{background:rgba(8,30,19,.93);box-shadow:0 10px 40px rgba(0,0,0,.8),0 0 20px rgba(215,38,61,.35)}

.btn-primary{background:linear-gradient(135deg,#e8374d,#b3122a);color:#fff;border-color:var(--gold-300);box-shadow:0 4px 18px rgba(215,38,61,.4)}
.btn-primary:hover{background:linear-gradient(135deg,#ff5468,#d7263d);box-shadow:0 6px 26px rgba(215,38,61,.55)}
.btn-secondary{background:rgba(31,138,76,.2);color:#d9f7e3;border-color:rgba(74,222,128,.35)}
.btn-secondary:hover{background:rgba(31,138,76,.38);border-color:var(--gold-primary);color:#fff}
.view-btn.active,.proj-tab-btn.active{background:var(--xred);color:#fff}

.stat-box,.member-vip-card{background:linear-gradient(145deg,rgba(18,52,35,.82),rgba(8,28,18,.94))}
.avatar-halo{background:radial-gradient(circle,#7d1020,#240a0f);color:#fff}
.member-vip-card::before{content:"🎁";position:absolute;top:-10px;left:12px;font-size:22px;pointer-events:none}

.card-panel::before{content:"";position:absolute;top:0;left:0;right:0;height:3px;background:linear-gradient(90deg,transparent,#d7263d,var(--gold-primary),#2fbf71,transparent)}
.session-hero-card{position:relative;overflow:hidden;background:radial-gradient(circle at 100% 0,rgba(215,38,61,.28),rgba(9,30,20,.96) 70%)}
.session-hero-card>*{position:relative;z-index:1}
.session-hero-card::before{content:"";position:absolute;top:0;left:0;right:0;height:6px;background:repeating-linear-gradient(45deg,#d7263d 0 10px,#fff 10px 20px)}
.session-hero-card::after{content:"🎁";position:absolute;left:14px;bottom:-12px;font-size:70px;opacity:.14;transform:rotate(-12deg);pointer-events:none}

table.luxury-table th{background:rgba(14,42,28,.92)}
.table-scroll{background:rgba(6,24,16,.6)}
.view-switchers,.toggle-btn-group{background:#06180f}
.quick-giant-input{background:rgba(6,22,14,.88)}
.quick-giant-input:focus,.cell-input:focus{background:rgba(9,30,20,.96)}
.raffle-arena{background:radial-gradient(circle at center,#5a1220 0,#0f2a1c 60%,#06140d 100%)}
.card-print-canvas{background:linear-gradient(135deg,#143a26,#06140d)}
.projector-canvas{background:#04100a}

.xmas-lights{position:fixed;top:0;left:0;right:0;height:20px;pointer-events:none;z-index:60;
  background:linear-gradient(transparent 9px,rgba(150,110,30,.75) 9px,rgba(150,110,30,.75) 10px,transparent 10px)}
.xmas-lights::before,.xmas-lights::after{content:"";position:absolute;inset:0;background-size:80px 20px;animation:xmBlink 1.6s ease-in-out infinite}
.xmas-lights::before{background-image:
  radial-gradient(circle at 10px 10px,#ff5468 0 3.5px,rgba(255,84,104,.4) 4.5px,transparent 10px),
  radial-gradient(circle at 50px 10px,#ffd166 0 3.5px,rgba(255,209,102,.4) 4.5px,transparent 10px)}
.xmas-lights::after{animation-delay:-.8s;background-image:
  radial-gradient(circle at 30px 10px,#4ade80 0 3.5px,rgba(74,222,128,.4) 4.5px,transparent 10px),
  radial-gradient(circle at 70px 10px,#9bd7ff 0 3.5px,rgba(155,215,255,.4) 4.5px,transparent 10px)}
@keyframes xmBlink{0%,100%{opacity:1}50%{opacity:.3}}
#snowCanvas{position:fixed;top:0;left:0;pointer-events:none;z-index:9000}
@media (prefers-reduced-motion:reduce){.xmas-lights::before,.xmas-lights::after{animation:none}}
@media print{.xmas-lights,#snowCanvas{display:none!important}}
`;

  function setText(sel, txt) { var e = document.querySelector(sel); if (e) e.textContent = txt; }

  function initSnow() {
    var KEY = "xmas_snow_off";
    var cv = document.getElementById("snowCanvas");
    var btn = document.getElementById("btnToggleSnow");
    var ctx = cv.getContext("2d");
    var W = 0, H = 0, flakes = [], raf = 0, last = 0, frame = 0, running = false, blocked = false;
    var reduce = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
    var saved = null; try { saved = localStorage.getItem(KEY); } catch (e) {}
    var off = saved !== null ? saved === "1" : reduce;

    // الندفة بتترسم مرة واحدة بس وبعدين بننسخها (أرخص بكتير من الرسم كل فريم)
    function sprite(r, a) {
      var s = document.createElement("canvas"); s.width = s.height = r * 2 + 2;
      var c = s.getContext("2d"), g = c.createRadialGradient(r + 1, r + 1, 0, r + 1, r + 1, r);
      g.addColorStop(0, "rgba(255,255,255," + a + ")");
      g.addColorStop(.6, "rgba(255,255,255," + (a * .7) + ")");
      g.addColorStop(1, "rgba(255,255,255,0)");
      c.fillStyle = g; c.beginPath(); c.arc(r + 1, r + 1, r, 0, 6.2832); c.fill();
      return s;
    }
    var sprites = [sprite(2, .9), sprite(3, .85), sprite(5, .7)];

    function mk(initial) {
      var s = Math.random() < .4 ? 0 : (Math.random() < .67 ? 1 : 2);
      return { x: Math.random() * W, y: initial ? Math.random() * H : -10, s: s,
               v: 22 + s * 16 + Math.random() * 14, p: Math.random() * 6.28, d: .5 + Math.random() * .8 };
    }
    function size() {
      W = cv.width = window.innerWidth; H = cv.height = window.innerHeight;
      var cap = (navigator.hardwareConcurrency || 4) <= 4 ? 35 : 60;
      var n = Math.max(18, Math.min(cap, Math.round(W * H / 11000)));
      while (flakes.length < n) flakes.push(mk(true));
      flakes.length = Math.min(flakes.length, n);
      for (var i = 0; i < flakes.length; i++) if (flakes[i].y > H) flakes[i].y = Math.random() * H;
    }

    function tick(t) {
      if (!running) return;
      raf = requestAnimationFrame(tick);
      if (t - last < 33) return;                       // حد أقصى ~30 فريم/ثانية
      var dt = Math.min((t - last) / 1000, .1); last = t;
      if (frame++ % 30 === 0) {                        // وقّف التلج لما نافذة تتفتح أو وضع الشاشة
        blocked = !!document.querySelector(".modal-overlay.open") || document.body.classList.contains("projector-active");
        cv.style.visibility = blocked ? "hidden" : "visible";
      }
      if (blocked) return;
      ctx.clearRect(0, 0, W, H);
      for (var i = 0; i < flakes.length; i++) {
        var f = flakes[i];
        f.y += f.v * dt; f.p += dt * 1.2; f.x += Math.sin(f.p) * f.d * 18 * dt + 4 * dt;
        if (f.y > H + 10) { f.y = -10; f.x = Math.random() * W; }
        if (f.x > W + 10) f.x = -10; else if (f.x < -10) f.x = W + 10;
        ctx.drawImage(sprites[f.s], f.x | 0, f.y | 0);
      }
    }
    function start() {
      if (running || off) return;
      running = true; cv.style.display = "block"; last = performance.now(); raf = requestAnimationFrame(tick);
    }
    function stop() {
      running = false; cancelAnimationFrame(raf); ctx.clearRect(0, 0, W, H); cv.style.display = "none";
    }
    function label() { if (btn) btn.textContent = off ? "❄️ تشغيل التلج" : "❄️ إيقاف التلج"; }

    if (btn) btn.onclick = function () {
      off = !off; try { localStorage.setItem(KEY, off ? "1" : "0"); } catch (e) {}
      if (off) stop(); else start(); label();
    };
    document.addEventListener("visibilitychange", function () {
      if (!running) return;
      if (document.hidden) cancelAnimationFrame(raf);
      else { last = performance.now(); raf = requestAnimationFrame(tick); }
    });
    var rt; window.addEventListener("resize", function () {
      clearTimeout(rt);
      rt = setTimeout(function () {
        if (Math.abs(window.innerWidth - W) > 1 || Math.abs(window.innerHeight - H) > 120) size();
      }, 250);
    });

    size(); label();
    if (off) stop(); else start();
  }

  function init() {
    var st = document.createElement("style"); st.id = "xmas-theme"; st.textContent = CSS; document.head.appendChild(st);
    var mt = document.createElement("meta"); mt.name = "theme-color"; mt.content = "#06140d"; document.head.appendChild(mt);

    var lights = document.createElement("div"); lights.className = "xmas-lights"; document.body.appendChild(lights);
    var cv = document.createElement("canvas"); cv.id = "snowCanvas"; cv.setAttribute("aria-hidden", "true"); document.body.appendChild(cv);

    var ta = document.querySelector(".top-actions");
    if (ta) {
      var b = document.createElement("button");
      b.id = "btnToggleSnow"; b.className = "btn btn-ghost btn-sm";
      ta.insertBefore(b, ta.firstChild);
    }

    setText(".splash-cross", "🎄");
    setText("#greetingText", "أهلاً بك في اجتماع الشباب 🎄");
    setText(".raffle-avatar-stage", "🎁");
    setText('#raffleStageProj div[style*="70px"]', "🎁");

    initSnow();
  }

  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();

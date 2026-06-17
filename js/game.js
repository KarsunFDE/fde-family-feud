/* ===== FDE Family Feud — game engine (vanilla JS, no deps) ===== */
(function () {
  "use strict";

  // ---------- State ----------
  var DATA = null;
  var boardIndex = 0;
  var strikes = 0;
  var pot = 0;
  var revealed = [];          // per-board Set of revealed answer indices, persisted per board
  var scores = { a: 0, b: 0 };
  var soundOn = false;
  var fmTotal = 0;

  // ---------- DOM helpers ----------
  function $(id) { return document.getElementById(id); }
  function showScreen(id) {
    var screens = document.querySelectorAll(".screen");
    for (var i = 0; i < screens.length; i++) screens[i].classList.remove("active");
    $(id).classList.add("active");
  }

  // ---------- Web Audio (toggleable beeps/buzzer) ----------
  var actx = null;
  function audio() {
    if (!actx) { try { actx = new (window.AudioContext || window.webkitAudioContext)(); } catch (e) { actx = null; } }
    return actx;
  }
  function tone(freq, dur, type, vol) {
    if (!soundOn) return;
    var ac = audio(); if (!ac) return;
    var o = ac.createOscillator(), g = ac.createGain();
    o.type = type || "sine";
    o.frequency.value = freq;
    g.gain.value = vol == null ? 0.18 : vol;
    o.connect(g); g.connect(ac.destination);
    var t = ac.currentTime;
    o.start(t);
    g.gain.setValueAtTime(g.gain.value, t);
    g.gain.exponentialRampToValueAtTime(0.0001, t + dur);
    o.stop(t + dur);
  }
  function dingSound() { tone(880, 0.12, "triangle", 0.2); setTimeout(function(){ tone(1320, 0.18, "triangle", 0.18); }, 90); }
  function buzzSound() {
    if (!soundOn) return;
    tone(160, 0.45, "sawtooth", 0.25);
    setTimeout(function(){ tone(110, 0.4, "sawtooth", 0.22); }, 60);
  }
  function winSound() { [523,659,784,1047].forEach(function(f,i){ setTimeout(function(){ tone(f,0.25,"triangle",0.2); }, i*140); }); }

  // ---------- Board rendering ----------
  function currentBoard() { return DATA.boards[boardIndex]; }

  function ensureRevealStore() {
    if (!revealed[boardIndex]) revealed[boardIndex] = {};
  }

  function renderBoard() {
    var b = currentBoard();
    ensureRevealStore();
    $("board-counter").textContent = "Board " + (boardIndex + 1) + " / " + DATA.boards.length;
    $("board-cat").textContent = b.category || "";
    $("question").textContent = b.question;

    var board = $("board");
    board.innerHTML = "";
    b.answers.forEach(function (ans, i) {
      var slot = document.createElement("div");
      slot.className = "slot";
      slot.dataset.index = i;
      slot.innerHTML =
        '<div class="slot-inner">' +
          '<div class="slot-face"><span class="slot-num">' + (i + 1) + '</span></div>' +
          '<div class="slot-back">' +
            '<span class="slot-text">' + escapeHtml(ans.text) + '</span>' +
            '<span class="slot-points">' + ans.points + '</span>' +
          '</div>' +
        '</div>';
      if (revealed[boardIndex][i]) slot.classList.add("revealed");
      slot.addEventListener("click", function () { toggleSlot(i, slot); });
      board.appendChild(slot);
    });

    // restore pot/strikes per board so navigating doesn't lose state
    renderStrikes();
    renderPot();
    renderScores();
  }

  function toggleSlot(i, slot) {
    ensureRevealStore();
    var ans = currentBoard().answers[i];
    if (revealed[boardIndex][i]) {
      // un-reveal (host correction): pull points back out of pot
      revealed[boardIndex][i] = false;
      slot.classList.remove("revealed");
      pot = Math.max(0, pot - ans.points);
    } else {
      revealed[boardIndex][i] = true;
      slot.classList.add("revealed");
      slot.classList.add("just-revealed");
      setTimeout(function () { slot.classList.remove("just-revealed"); }, 420);
      pot += ans.points;
      dingSound();
    }
    renderPot();
  }

  function renderPot() { $("pot").textContent = pot; }

  // ---------- Strikes ----------
  function renderStrikes() {
    var dots = document.querySelectorAll(".strike-dot");
    for (var i = 0; i < dots.length; i++) {
      dots[i].classList.toggle("on", i < strikes);
    }
  }
  function addStrike() {
    if (strikes < 3) strikes++;
    renderStrikes();
    flashStrike();
    buzzSound();
  }
  function resetStrikes() { strikes = 0; renderStrikes(); }

  function flashStrike() {
    var ov = $("strike-overlay");
    var x = ov.querySelector(".strike-x");
    // 3rd strike => three X's
    x.textContent = strikes >= 3 ? "✕✕✕" : "✕";
    ov.classList.add("show");
    // restart animation
    x.style.animation = "none";
    void x.offsetWidth;
    x.style.animation = "";
    setTimeout(function () { ov.classList.remove("show"); }, strikes >= 3 ? 1300 : 850);
  }

  // ---------- Scores / pot award ----------
  function renderScores() {
    $("score-a").textContent = scores.a;
    $("score-b").textContent = scores.b;
  }
  function awardPot(team) {
    scores[team] += pot;
    pot = 0;
    renderPot();
    renderScores();
    if (soundOn) dingSound();
  }

  // ---------- Navigation ----------
  function gotoBoard(idx) {
    if (idx < 0 || idx >= DATA.boards.length) return;
    boardIndex = idx;
    strikes = 0;            // strikes reset per board
    renderBoard();
    renderStrikes();
  }

  function revealAll() {
    ensureRevealStore();
    var b = currentBoard();
    var slots = document.querySelectorAll(".slot");
    b.answers.forEach(function (ans, i) {
      if (!revealed[boardIndex][i]) {
        revealed[boardIndex][i] = true;
        pot += ans.points;
        if (slots[i]) slots[i].classList.add("revealed");
      }
    });
    renderPot();
    dingSound();
  }

  // ---------- Fast Money ----------
  function renderFastMoney() {
    var grid = $("fm-grid");
    grid.innerHTML = "";
    fmTotal = 0;
    DATA.fastMoney.forEach(function (item, i) {
      var row = document.createElement("div");
      row.className = "fm-row";
      row.dataset.index = i;
      row.dataset.points = item.points;
      row.innerHTML =
        '<span class="fm-idx">' + (i + 1) + '</span>' +
        '<span class="fm-q">' + escapeHtml(item.question) + '</span>' +
        '<span class="fm-ans">' + escapeHtml(item.top) + '</span>' +
        '<span class="fm-pts">' + item.points + '</span>';
      row.addEventListener("click", function () { toggleFm(row, item.points); });
      grid.appendChild(row);
    });
    updateFmTotal();
    $("fm-win").classList.remove("show");
    $("fm-win").textContent = "";
  }
  function toggleFm(row, points) {
    if (row.classList.contains("revealed")) {
      row.classList.remove("revealed");
      fmTotal -= points;
    } else {
      row.classList.add("revealed");
      fmTotal += points;
      dingSound();
    }
    updateFmTotal();
  }
  function updateFmTotal() {
    $("fm-total").textContent = fmTotal;
    var win = $("fm-win");
    if (fmTotal >= 200) {
      win.textContent = "WINNER! 🏆";
      if (!win.classList.contains("show")) { win.classList.add("show"); winSound(); }
    } else {
      win.textContent = "";
      win.classList.remove("show");
    }
  }
  function resetFastMoney() { renderFastMoney(); }

  // ---------- util ----------
  function escapeHtml(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }
  function setSoundLabel() {
    var label = soundOn ? "🔊 Sound: On" : "🔇 Sound: Off";
    $("btn-toggle-sound").textContent = label;
    $("btn-fm-sound").textContent = label;
  }

  // ---------- Wire up ----------
  function bind() {
    $("btn-start").addEventListener("click", function () { showScreen("screen-board"); gotoBoard(0); });
    $("btn-prev").addEventListener("click", function () { gotoBoard(boardIndex - 1); });
    $("btn-next").addEventListener("click", function () { gotoBoard(boardIndex + 1); });
    $("btn-strike").addEventListener("click", addStrike);
    $("btn-reset-strikes").addEventListener("click", resetStrikes);
    $("btn-reveal-all").addEventListener("click", revealAll);
    $("btn-fastmoney").addEventListener("click", function () { showScreen("screen-fastmoney"); renderFastMoney(); });
    $("btn-fm-back").addEventListener("click", function () { showScreen("screen-board"); });
    $("btn-fm-reset").addEventListener("click", resetFastMoney);

    var awardBtns = document.querySelectorAll(".btn-award");
    for (var i = 0; i < awardBtns.length; i++) {
      awardBtns[i].addEventListener("click", function () { awardPot(this.dataset.team); });
    }

    function toggleSound() { soundOn = !soundOn; if (soundOn) audio(); setSoundLabel(); }
    $("btn-toggle-sound").addEventListener("click", toggleSound);
    $("btn-fm-sound").addEventListener("click", toggleSound);

    // keyboard shortcuts for the host
    document.addEventListener("keydown", function (e) {
      if (e.target.tagName === "INPUT") return;
      if (!$("screen-board").classList.contains("active")) return;
      if (e.key === "ArrowRight") gotoBoard(boardIndex + 1);
      else if (e.key === "ArrowLeft") gotoBoard(boardIndex - 1);
      else if (e.key === "x" || e.key === "X") addStrike();
      else if (e.key >= "1" && e.key <= "9") {
        var idx = parseInt(e.key, 10) - 1;
        var slot = document.querySelector('.slot[data-index="' + idx + '"]');
        if (slot) toggleSlot(idx, slot);
      }
    });
  }

  // ---------- Boot ----------
  fetch("data/boards.json")
    .then(function (r) {
      if (!r.ok) throw new Error("HTTP " + r.status);
      return r.json();
    })
    .then(function (json) {
      DATA = json;
      if (json.subtitle) $("title-sub").textContent = json.subtitle;
      revealed = new Array(DATA.boards.length);
      bind();
      setSoundLabel();
    })
    .catch(function (err) {
      document.body.innerHTML =
        '<div style="padding:40px;font-family:sans-serif;color:#fff">' +
        '<h2>Could not load data/boards.json</h2>' +
        '<p>Serve over HTTP (browsers block fetch on file://). Run:</p>' +
        '<pre style="background:#000;padding:12px;border-radius:8px">python3 -m http.server</pre>' +
        '<p style="opacity:.6">' + escapeHtml(err.message) + '</p></div>';
    });
})();

/**
 * Pizarra 5 — Cronómetro Integrado "Modo Cancha"
 * Incluye alertas sonoras sintetizadas con Web Audio API y Screen Wake Lock.
 */
(function (global) {
  "use strict";

  var sessionBlocks = [];
  var currentIdx = 0;
  var remainingSec = 0;
  var blockTotalSec = 0;
  var running = false;
  var soundEnabled = true;
  var intervalId = null;
  var wakeLock = null;
  var audioCtx = null;
  var activeTimerAnimator = null;

  function formatTime(sec) {
    var safe = Math.max(0, Math.floor(sec));
    var m = Math.floor(safe / 60);
    var s = safe % 60;
    return (m < 10 ? "0" : "") + m + ":" + (s < 10 ? "0" : "") + s;
  }

  function ensureAudio() {
    if (!soundEnabled) return null;
    try {
      var Ctx = global.AudioContext || global.webkitAudioContext;
      if (!Ctx) return null;
      if (!audioCtx) audioCtx = new Ctx();
      if (audioCtx.state === "suspended") audioCtx.resume();
      return audioCtx;
    } catch (e) {
      return null;
    }
  }

  function playBeep(freq, durationMs, volume) {
    var ctx = ensureAudio();
    if (!ctx) return;
    try {
      var osc = ctx.createOscillator();
      var gain = ctx.createGain();
      osc.type = "sine";
      osc.frequency.value = freq;
      gain.gain.value = volume || 0.16;
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start();
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + durationMs / 1000);
      osc.stop(ctx.currentTime + durationMs / 1000 + 0.02);
    } catch (e) {
      // Ignorar si el navegador restringe audio
    }
  }

  function playWhistle() {
    playBeep(2450, 260, 0.22);
    setTimeout(function () { playBeep(2650, 380, 0.22); }, 290);
  }

  function requestWakeLock() {
    try {
      if (navigator.wakeLock && navigator.wakeLock.request) {
        navigator.wakeLock.request("screen").then(function (lock) {
          wakeLock = lock;
        }).catch(function () {});
      }
    } catch (e) {
      // No soportado
    }
  }

  function releaseWakeLock() {
    try {
      if (wakeLock) {
        wakeLock.release();
        wakeLock = null;
      }
    } catch (e) {}
  }

  function computeRemainingSessionMinutes() {
    var totalSec = remainingSec;
    for (var i = currentIdx + 1; i < sessionBlocks.length; i++) {
      totalSec += sessionBlocks[i].durationMin * 60;
    }
    return Math.ceil(totalSec / 60);
  }

  function loadBlock(idx, autoStart) {
    stopTick();
    currentIdx = Math.max(0, Math.min(idx, sessionBlocks.length - 1));
    var item = sessionBlocks[currentIdx];
    blockTotalSec = item.durationMin * 60;
    remainingSec = blockTotalSec;
    renderCurrentBlock();
    if (autoStart) startTick();
  }

  function renderClockOnly() {
    var displayEl = document.getElementById("timer-display");
    var barEl = document.getElementById("timer-progress-bar");
    var stateEl = document.getElementById("timer-state-text");
    var totalRemEl = document.getElementById("timer-total-remaining");
    var toggleBtn = document.getElementById("btn-timer-toggle");

    if (displayEl) {
      displayEl.textContent = formatTime(remainingSec);
      displayEl.classList.toggle("warning", remainingSec > 0 && remainingSec <= 30);
      displayEl.classList.toggle("finished", remainingSec === 0);
    }

    if (barEl) {
      var pct = blockTotalSec > 0 ? Math.max(0, Math.min(100, (remainingSec / blockTotalSec) * 100)) : 0;
      barEl.style.width = pct + "%";
    }

    if (stateEl) {
      if (remainingSec === 0) {
        stateEl.textContent = currentIdx < sessionBlocks.length - 1
          ? "¡Bloque terminado! Tocá Siguiente"
          : "¡Entrenamiento completado!";
      } else {
        stateEl.textContent = running ? "En marcha" : "En pausa";
      }
    }

    if (totalRemEl) {
      totalRemEl.textContent = "Total restante: " + computeRemainingSessionMinutes() + " min";
    }

    if (toggleBtn) {
      toggleBtn.textContent = running ? "Pausar" : (remainingSec === 0 ? "Reiniciar bloque" : "Iniciar");
      toggleBtn.classList.toggle("running", running);
    }
  }

  function renderCurrentBlock() {
    var item = sessionBlocks[currentIdx];
    if (!item) return;

    var indicator = document.getElementById("timer-block-indicator");
    var blockName = document.getElementById("timer-block-name");
    var titleEl = document.getElementById("timer-drill-title");
    var diagramEl = document.getElementById("timer-drill-diagram");
    var descEl = document.getElementById("timer-drill-desc");
    var cuesEl = document.getElementById("timer-drill-cues");
    var nextEl = document.getElementById("timer-next-preview");
    var prevBtn = document.getElementById("btn-timer-prev");
    var nextBtn = document.getElementById("btn-timer-next");

    if (indicator) indicator.textContent = "Bloque " + (currentIdx + 1) + " de " + sessionBlocks.length;
    if (blockName) blockName.textContent = item.blockName + " · " + item.durationMin + " min";
    if (titleEl) titleEl.textContent = item.drill.titulo;

    if (diagramEl) {
      if (activeTimerAnimator) {
        activeTimerAnimator.destroy();
        activeTimerAnimator = null;
      }
      if (global.PizarraAnimator) {
        activeTimerAnimator = global.PizarraAnimator.mount(diagramEl, item.drill, {
          autoPlay: true,
          showLegend: false
        });
      } else {
        diagramEl.innerHTML = global.PizarraSVG.render(item.drill.diagrama, {
          showLegend: false,
          ariaLabel: "Pizarra de " + item.drill.titulo
        });
      }
    }

    if (descEl) descEl.textContent = item.drill.descripcion;

    if (cuesEl) {
      var cues = item.drill.claves || [];
      cuesEl.innerHTML = cues.map(function (c) {
        var li = document.createElement("li");
        li.textContent = c;
        return li.outerHTML;
      }).join("");
    }

    if (nextEl) {
      var nextItem = sessionBlocks[currentIdx + 1];
      if (nextItem) {
        nextEl.innerHTML = "⏭ Siguiente: <strong>" + nextItem.drill.titulo + "</strong> (" + nextItem.blockName + " · " + nextItem.durationMin + " min)";
      } else {
        nextEl.innerHTML = "🏁 Último bloque de la sesión. ¡Buen entrenamiento!";
      }
    }

    if (prevBtn) prevBtn.disabled = currentIdx === 0;
    if (nextBtn) nextBtn.disabled = currentIdx >= sessionBlocks.length - 1;

    renderClockOnly();
  }

  function startTick() {
    if (running) return;
    if (remainingSec <= 0) {
      remainingSec = blockTotalSec;
    }
    ensureAudio();
    requestWakeLock();
    running = true;
    renderClockOnly();

    intervalId = setInterval(function () {
      if (remainingSec > 0) {
        remainingSec--;
        if (remainingSec > 0 && remainingSec <= 3) {
          playBeep(880, 120, 0.14);
        }
        renderClockOnly();
      }

      if (remainingSec <= 0) {
        stopTick();
        playWhistle();
        renderClockOnly();
      }
    }, 1000);
  }

  function stopTick() {
    running = false;
    if (intervalId) {
      clearInterval(intervalId);
      intervalId = null;
    }
  }

  function open(resolvedBlocks) {
    if (!resolvedBlocks || !resolvedBlocks.length) return;
    sessionBlocks = resolvedBlocks;
    var overlay = document.getElementById("modal-timer");
    if (overlay) {
      overlay.hidden = false;
      document.body.style.overflow = "hidden";
    }
    loadBlock(0, false);
  }

  function close() {
    stopTick();
    releaseWakeLock();
    if (activeTimerAnimator) {
      activeTimerAnimator.destroy();
      activeTimerAnimator = null;
    }
    var overlay = document.getElementById("modal-timer");
    if (overlay) overlay.hidden = true;
    document.body.style.overflow = "";
  }

  function bindEvents() {
    var closeBtn = document.getElementById("btn-close-timer");
    if (closeBtn) closeBtn.addEventListener("click", close);

    var toggleBtn = document.getElementById("btn-timer-toggle");
    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        if (running) {
          stopTick();
          renderClockOnly();
        } else {
          startTick();
        }
      });
    }

    var resetBtn = document.getElementById("btn-timer-reset");
    if (resetBtn) {
      resetBtn.addEventListener("click", function () {
        stopTick();
        remainingSec = blockTotalSec;
        renderClockOnly();
      });
    }

    var add1Btn = document.getElementById("btn-timer-add1");
    if (add1Btn) {
      add1Btn.addEventListener("click", function () {
        remainingSec += 60;
        blockTotalSec = Math.max(blockTotalSec, remainingSec);
        renderClockOnly();
      });
    }

    var prevBtn = document.getElementById("btn-timer-prev");
    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        if (currentIdx > 0) loadBlock(currentIdx - 1, false);
      });
    }

    var nextBtn = document.getElementById("btn-timer-next");
    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        if (currentIdx < sessionBlocks.length - 1) loadBlock(currentIdx + 1, false);
      });
    }

    var soundBtn = document.getElementById("btn-timer-sound");
    if (soundBtn) {
      soundBtn.addEventListener("click", function () {
        soundEnabled = !soundEnabled;
        soundBtn.textContent = soundEnabled ? "🔊 Sonido" : "🔇 Silencio";
        soundBtn.setAttribute("aria-pressed", String(soundEnabled));
      });
    }
  }

  function init() {
    bindEvents();
  }

  global.PizarraTimer = {
    init: init,
    open: open,
    close: close
  };
})(window);

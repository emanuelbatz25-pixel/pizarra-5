/**
 * Pizarra 5 — Motor de Animación Táctica Interactiva en SVG
 * Anima paso a paso jugadores, perfilamiento corporal y pases por el piso.
 * Funciona con coreografías personalizadas (drill.animacion.pasos) y además
 * sintetiza automáticamente animaciones fluidas para cualquier ejercicio a partir de sus flechas.
 */
(function (global) {
  "use strict";

  function easeInOut(t) {
    return t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  }

  function lerp(a, b, t) {
    return a + (b - a) * t;
  }

  function lerpAngle(a, b, t) {
    var diff = ((b - a + 540) % 360) - 180;
    return a + diff * t;
  }

  function calcAngleDeg(x1, y1, x2, y2) {
    return Math.round((Math.atan2(y2 - y1, x2 - x1) * 180) / Math.PI);
  }

  function cloneState(st) {
    return {
      players: st.players.map(function (p) {
        return {
          idx: p.idx,
          etiqueta: p.etiqueta,
          equipo: p.equipo,
          x: p.x,
          y: p.y,
          perfil: p.perfil
        };
      }),
      ball: st.ball ? { x: st.ball.x, y: st.ball.y } : null
    };
  }

  function getInitialState(diagrama) {
    var d = diagrama || {};
    var players = (d.jugadores || []).map(function (j, idx) {
      return {
        idx: idx,
        etiqueta: j.etiqueta || String(idx + 1),
        equipo: j.equipo || "A",
        x: j.x,
        y: j.y,
        perfil: typeof j.perfil === "number" ? j.perfil : null
      };
    });
    var firstBall = (d.pelotas && d.pelotas.length > 0)
      ? { x: d.pelotas[0].x, y: d.pelotas[0].y }
      : null;

    return { players: players, ball: firstBall };
  }

  function findNearestPlayer(players, x, y, preferredTeams) {
    var best = null;
    var bestDist = Infinity;
    var pool = players;
    if (Array.isArray(preferredTeams) && preferredTeams.length > 0) {
      var filtered = players.filter(function (p) { return preferredTeams.indexOf(p.equipo) >= 0; });
      if (filtered.length > 0) pool = filtered;
    }
    pool.forEach(function (p) {
      var dist = Math.hypot(p.x - x, p.y - y);
      if (dist < bestDist) {
        bestDist = dist;
        best = p;
      }
    });
    return bestDist < 28 ? best : null;
  }

  /**
   * Compila los pasos animados de cualquier ejercicio:
   * - Si el ejercicio tiene `animacion.pasos`, los transforma en keyframes acumulativos.
   * - Si no, sintetiza automáticamente una secuencia clara a partir de `diagrama.flechas`.
   */
  function compileSteps(drill) {
    var diagrama = (drill && drill.diagrama) || global.PizarraSVG.getPreset("movimientoPiso");
    var base = getInitialState(diagrama);
    var steps = [];
    var current = cloneState(base);

    if (drill && drill.animacion && Array.isArray(drill.animacion.pasos) && drill.animacion.pasos.length > 0) {
      drill.animacion.pasos.forEach(function (paso) {
        var from = cloneState(current);
        var to = cloneState(current);

        if (paso.jugadores) {
          Object.keys(paso.jugadores).forEach(function (label) {
            var target = paso.jugadores[label];
            var candidates = to.players.filter(function (p) { return p.etiqueta === label; });
            var found = candidates[0] || null;
            if (candidates.length > 1 && target && typeof target.x === "number" && typeof target.y === "number") {
              found = candidates.reduce(function (best, cand) {
                var dBest = Math.hypot(best.x - target.x, best.y - target.y);
                var dCand = Math.hypot(cand.x - target.x, cand.y - target.y);
                return dCand < dBest ? cand : best;
              });
            }
            if (found && target) {
              if (typeof target.x === "number") found.x = target.x;
              if (typeof target.y === "number") found.y = target.y;
              if (typeof target.perfil === "number") {
                found.perfil = target.perfil;
              } else if (Math.hypot(found.x - from.players[found.idx].x, found.y - from.players[found.idx].y) > 2) {
                found.perfil = calcAngleDeg(from.players[found.idx].x, from.players[found.idx].y, found.x, found.y);
              }
            }
          });
        }

        if (paso.pelota && to.ball) {
          to.ball = { x: paso.pelota.x, y: paso.pelota.y };
        }

        var isShot = to.ball && (to.ball.x >= 93 || to.ball.x <= 7);
        steps.push({
          titulo: paso.titulo || "Movimiento táctico",
          duracionMs: paso.duracionMs || 1400,
          from: from,
          to: to,
          isShot: Boolean(isShot)
        });

        current = cloneState(to);
      });

      return steps;
    }

    // Síntesis automática desde las flechas del diagrama
    var arrows = diagrama.flechas || [];
    if (arrows.length === 0) {
      return [];
    }

    arrows.forEach(function (arrow, idx) {
      var from = cloneState(current);
      var to = cloneState(current);
      var titulo = "";
      var duracionMs = 1350;
      var isShot = arrow.tipo === "remate";

      if (arrow.tipo === "movimiento") {
        var runner = findNearestPlayer(to.players, arrow.x1, arrow.y1, ["A", "comodin"]);
        if (runner) {
          runner.perfil = calcAngleDeg(arrow.x1, arrow.y1, arrow.x2, arrow.y2);
          runner.x = arrow.x2;
          runner.y = arrow.y2;
          titulo = (idx + 1) + ". Desmarque y movimiento de " + runner.etiqueta + " buscando espacio libre";
        } else {
          titulo = (idx + 1) + ". Desplazamiento sin pelota al espacio libre";
        }
      } else if (arrow.tipo === "conduccion") {
        var dribbler = findNearestPlayer(to.players, arrow.x1, arrow.y1, ["A", "comodin"]);
        if (dribbler) {
          dribbler.perfil = calcAngleDeg(arrow.x1, arrow.y1, arrow.x2, arrow.y2);
          dribbler.x = arrow.x2;
          dribbler.y = arrow.y2;
          titulo = (idx + 1) + ". Conducción controlada por el piso de " + dribbler.etiqueta;
        } else {
          titulo = (idx + 1) + ". Conducción controlada por el piso";
        }
        if (to.ball) {
          to.ball = { x: Math.min(96, arrow.x2 + 2), y: arrow.y2 };
        }
        duracionMs = 1500;
      } else if (arrow.tipo === "remate") {
        if (to.ball) {
          from.ball = { x: arrow.x1, y: arrow.y1 };
          to.ball = { x: Math.min(96, arrow.x2 + 2), y: arrow.y2 };
        }
        titulo = (idx + 1) + ". Definición firme y rasante al arco";
        duracionMs = 1150;
      } else {
        // Pase por el piso solo a compañeros (equipo A / comodín)
        if (to.ball) {
          from.ball = { x: arrow.x1, y: arrow.y1 };
          to.ball = { x: arrow.x2, y: arrow.y2 };
        }
        var receiver = findNearestPlayer(to.players, arrow.x2, arrow.y2, ["A", "comodin"]);
        if (receiver) {
          receiver.perfil = calcAngleDeg(arrow.x2, arrow.y2, arrow.x1, arrow.y1);
          titulo = (idx + 1) + ". Pase raso por el piso hacia " + receiver.etiqueta + " (control orientado)";
        } else {
          titulo = (idx + 1) + ". Pase raso por el piso buscando línea limpia";
        }
        duracionMs = 1250;
      }

      steps.push({
        titulo: titulo,
        duracionMs: duracionMs,
        from: from,
        to: to,
        isShot: isShot
      });

      current = cloneState(to);
    });

    return steps;
  }

  /**
   * Monta la pizarra animada interactiva dentro de un contenedor DOM.
   * Devuelve un objeto controlador con `.play()`, `.pause()`, `.destroy()`.
   */
  function mount(containerEl, drill, options) {
    if (!containerEl || !drill) return null;
    var opts = options || {};
    var autoPlay = opts.autoPlay !== false;
    var showLegend = opts.showLegend !== false;
    var steps = compileSteps(drill);
    var hasAnimation = steps.length > 0;

    var svgHtml = global.PizarraSVG.render(drill.diagrama, {
      interactive: hasAnimation,
      showLegend: showLegend,
      ariaLabel: "Pizarra animada de " + drill.titulo
    });

    var stepDotsHtml = steps.map(function (_, i) {
      return '<button type="button" class="anim-step-dot' + (i === 0 ? " active" : "") + '" data-anim-step="' + i + '" aria-label="Ir al paso ' + (i + 1) + '">' + (i + 1) + "</button>";
    }).join("");

    var controlsHtml = hasAnimation
      ? '<div class="anim-caption-bar">' +
          '<span class="anim-step-pill" data-anim-counter>Paso 1 / ' + steps.length + "</span>" +
          '<p class="anim-caption-text" data-anim-caption>' + steps[0].titulo + "</p>" +
        "</div>" +
        '<div class="anim-controls-bar">' +
          '<div class="anim-controls-main">' +
            '<button type="button" class="btn btn-primary btn-sm" data-anim-toggle>⏸ Pausar</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-anim-restart title="Reiniciar desde el paso 1">⏮ Inicio</button>' +
            '<button type="button" class="btn btn-secondary btn-sm" data-anim-speed title="Cambiar velocidad">1x Normal</button>' +
          "</div>" +
          '<div class="anim-step-dots" role="group" aria-label="Saltar a paso">' + stepDotsHtml + "</div>" +
        "</div>"
      : "";

    containerEl.innerHTML =
      '<div class="pitch-player-shell">' +
        svgHtml +
        controlsHtml +
      "</div>";

    if (!hasAnimation) {
      return { play: function () {}, pause: function () {}, destroy: function () {} };
    }

    var svgEl = containerEl.querySelector("svg.pitch-svg");
    var playerNodes = svgEl ? svgEl.querySelectorAll(".p5-player") : [];
    var ballNode = svgEl ? svgEl.querySelector('.p5-ball[data-ball-idx="0"]') : null;
    var trailNode = svgEl ? svgEl.querySelector(".p5-ball-trail") : null;
    var rippleNode = svgEl ? svgEl.querySelector(".p5-goal-ripple") : null;

    var counterEl = containerEl.querySelector("[data-anim-counter]");
    var captionEl = containerEl.querySelector("[data-anim-caption]");
    var toggleBtn = containerEl.querySelector("[data-anim-toggle]");
    var restartBtn = containerEl.querySelector("[data-anim-restart]");
    var speedBtn = containerEl.querySelector("[data-anim-speed]");
    var dotBtns = containerEl.querySelectorAll("[data-anim-step]");

    var SPEEDS = [
      { factor: 0.6, label: "0.6x Lento" },
      { factor: 1.0, label: "1x Normal" },
      { factor: 1.45, label: "1.4x Partido" }
    ];
    var speedIdx = 1;

    var playing = false;
    var destroyed = false;
    var stepIdx = 0;
    var stepElapsed = 0;
    var pauseBetweenLoops = 0;
    var lastTs = null;
    var rafId = null;

    function updateCaptionUI() {
      var st = steps[stepIdx];
      if (counterEl) counterEl.textContent = "Paso " + (stepIdx + 1) + " / " + steps.length;
      if (captionEl && st) captionEl.textContent = st.titulo;
      Array.prototype.forEach.call(dotBtns, function (btn, idx) {
        btn.classList.toggle("active", idx === stepIdx);
      });
    }

    function updateToggleUI() {
      if (!toggleBtn) return;
      toggleBtn.textContent = playing ? "⏸ Pausar" : "▶ Animar";
    }

    function applyFrame(step, progress) {
      var t = easeInOut(Math.max(0, Math.min(1, progress)));
      var sx = global.PizarraSVG.sx;
      var sy = global.PizarraSVG.sy;

      step.from.players.forEach(function (fp, i) {
        var tp = step.to.players[i];
        var node = playerNodes[i];
        if (!node || !tp) return;

        var x = lerp(fp.x, tp.x, t);
        var y = lerp(fp.y, tp.y, t);
        node.setAttribute("transform", "translate(" + sx(x) + "," + sy(y) + ")");

        var perfilWrap = node.querySelector(".p5-perfil-wrap");
        if (perfilWrap) {
          var hasAngle = typeof tp.perfil === "number" || typeof fp.perfil === "number";
          if (hasAngle) {
            var aFrom = typeof fp.perfil === "number" ? fp.perfil : tp.perfil;
            var aTo = typeof tp.perfil === "number" ? tp.perfil : fp.perfil;
            var ang = lerpAngle(aFrom, aTo, t);
            perfilWrap.setAttribute("transform", "rotate(" + Math.round(ang) + ")");
            perfilWrap.setAttribute("opacity", "0.95");
          } else {
            perfilWrap.setAttribute("opacity", "0");
          }
        }
      });

      if (ballNode && step.from.ball && step.to.ball) {
        var bx = lerp(step.from.ball.x, step.to.ball.x, t);
        var by = lerp(step.from.ball.y, step.to.ball.y, t);
        ballNode.setAttribute("transform", "translate(" + sx(bx) + "," + sy(by) + ")");

        if (trailNode) {
          var moved = Math.hypot(step.to.ball.x - step.from.ball.x, step.to.ball.y - step.from.ball.y);
          if (moved > 3.5 && progress > 0.04 && progress < 0.96) {
            trailNode.setAttribute("x1", sx(step.from.ball.x));
            trailNode.setAttribute("y1", sy(step.from.ball.y));
            trailNode.setAttribute("x2", sx(bx));
            trailNode.setAttribute("y2", sy(by));
            trailNode.setAttribute("stroke", step.isShot ? "#fb923c" : "#7dd3fc");
            trailNode.setAttribute("opacity", String(Math.min(0.85, (1 - Math.abs(progress - 0.5)) * 0.9)));
          } else {
            trailNode.setAttribute("opacity", "0");
          }
        }

        if (rippleNode) {
          if (step.isShot && progress > 0.72) {
            var rt = (progress - 0.72) / 0.28;
            rippleNode.setAttribute("cx", sx(step.to.ball.x));
            rippleNode.setAttribute("cy", sy(step.to.ball.y));
            rippleNode.setAttribute("r", String(6 + rt * 18));
            rippleNode.setAttribute("opacity", String(Math.max(0, 1 - rt)));
          } else {
            rippleNode.setAttribute("opacity", "0");
          }
        }
      }
    }

    function tick(ts) {
      if (destroyed || !playing) return;
      if (lastTs === null) lastTs = ts;
      var dt = Math.min(80, ts - lastTs) * SPEEDS[speedIdx].factor;
      lastTs = ts;

      if (pauseBetweenLoops > 0) {
        pauseBetweenLoops -= dt;
        if (pauseBetweenLoops <= 0) {
          stepIdx = 0;
          stepElapsed = 0;
          updateCaptionUI();
          applyFrame(steps[0], 0);
        }
        rafId = requestAnimationFrame(tick);
        return;
      }

      var currentStep = steps[stepIdx];
      stepElapsed += dt;
      var progress = Math.min(1, stepElapsed / currentStep.duracionMs);
      applyFrame(currentStep, progress);

      if (stepElapsed >= currentStep.duracionMs) {
        if (stepIdx < steps.length - 1) {
          stepIdx++;
          stepElapsed = 0;
          updateCaptionUI();
        } else {
          // Breve pausa al terminar antes de reiniciar el bucle
          pauseBetweenLoops = 1100;
        }
      }

      rafId = requestAnimationFrame(tick);
    }

    function play() {
      if (destroyed || playing) return;
      playing = true;
      lastTs = null;
      updateToggleUI();
      rafId = requestAnimationFrame(tick);
    }

    function pause() {
      playing = false;
      lastTs = null;
      if (rafId) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
      updateToggleUI();
    }

    function jumpToStep(idx) {
      stepIdx = Math.max(0, Math.min(steps.length - 1, idx));
      stepElapsed = 0;
      pauseBetweenLoops = 0;
      lastTs = null;
      updateCaptionUI();
      applyFrame(steps[stepIdx], 0);
    }

    if (toggleBtn) {
      toggleBtn.addEventListener("click", function () {
        if (playing) pause();
        else play();
      });
    }

    if (restartBtn) {
      restartBtn.addEventListener("click", function () {
        jumpToStep(0);
        play();
      });
    }

    if (speedBtn) {
      speedBtn.addEventListener("click", function () {
        speedIdx = (speedIdx + 1) % SPEEDS.length;
        speedBtn.textContent = SPEEDS[speedIdx].label;
      });
    }

    Array.prototype.forEach.call(dotBtns, function (btn) {
      btn.addEventListener("click", function () {
        var idx = parseInt(btn.getAttribute("data-anim-step"), 10) || 0;
        jumpToStep(idx);
        if (!playing) {
          // Mostrar brevemente el movimiento hacia el paso elegido al tocar
          play();
        }
      });
    });

    // Render frame inicial
    updateCaptionUI();
    applyFrame(steps[0], 0);

    if (autoPlay) {
      play();
    } else {
      updateToggleUI();
    }

    return {
      play: play,
      pause: pause,
      jumpToStep: jumpToStep,
      destroy: function () {
        destroyed = true;
        pause();
      }
    };
  }

  global.PizarraAnimator = {
    mount: mount,
    compileSteps: compileSteps
  };
})(window);

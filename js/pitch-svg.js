/**
 * Pizarra 5 — Motor de Diagramas SVG de Cancha (Fútbol 5 Infantiles y Futsal)
 * Soporta render estático con flechas dinámicas en tarjetas y render animable en vivo
 * con indicador visual de perfilamiento corporal (arco de orientación del jugador).
 */
(function (global) {
  "use strict";

  var svgCounter = 0;

  var PRESETS = {
    movimientoPiso: {
      tipoCancha: "completa",
      jugadores: [
        { x: 8, y: 50, equipo: "arquero", etiqueta: "AR" },
        { x: 92, y: 50, equipo: "arquero", etiqueta: "AR" },
        { x: 28, y: 52, equipo: "A", etiqueta: "1", perfil: -25 },
        { x: 48, y: 24, equipo: "A", etiqueta: "2", perfil: 120 },
        { x: 54, y: 76, equipo: "A", etiqueta: "3", perfil: -30 },
        { x: 42, y: 42, equipo: "B", etiqueta: "D1" },
        { x: 64, y: 56, equipo: "B", etiqueta: "D2" }
      ],
      pelotas: [{ x: 32, y: 50 }],
      flechas: [
        { x1: 33, y1: 49, x2: 46, y2: 28, tipo: "pase" },
        { x1: 30, y1: 52, x2: 72, y2: 36, tipo: "movimiento" },
        { x1: 50, y1: 27, x2: 54, y2: 72, tipo: "pase" },
        { x1: 56, y1: 74, x2: 73, y2: 39, tipo: "pase" }
      ]
    },
    perfilamiento: {
      tipoCancha: "completa",
      jugadores: [
        { x: 8, y: 50, equipo: "arquero", etiqueta: "AR" },
        { x: 92, y: 50, equipo: "arquero", etiqueta: "AR" },
        { x: 26, y: 54, equipo: "A", etiqueta: "1", perfil: 35 },
        { x: 48, y: 82, equipo: "A", etiqueta: "2", perfil: -45 },
        { x: 66, y: 34, equipo: "A", etiqueta: "3", perfil: 25 },
        { x: 44, y: 62, equipo: "B", etiqueta: "D1" },
        { x: 62, y: 48, equipo: "B", etiqueta: "D2" }
      ],
      pelotas: [{ x: 30, y: 57 }],
      flechas: [
        { x1: 31, y1: 58, x2: 47, y2: 80, tipo: "pase" },
        { x1: 49, y1: 81, x2: 62, y2: 72, tipo: "conduccion" },
        { x1: 64, y1: 70, x2: 74, y2: 38, tipo: "pase" },
        { x1: 76, y1: 37, x2: 92, y2: 47, tipo: "remate" }
      ]
    },
    jugadaCorner: {
      tipoCancha: "media",
      jugadores: [
        { x: 93, y: 88, equipo: "A", etiqueta: "C" },
        { x: 76, y: 60, equipo: "A", etiqueta: "B" },
        { x: 46, y: 50, equipo: "A", etiqueta: "R", perfil: 0 },
        { x: 72, y: 28, equipo: "A", etiqueta: "3", perfil: 40 },
        { x: 70, y: 56, equipo: "B", etiqueta: "D1" },
        { x: 78, y: 38, equipo: "B", etiqueta: "D2" },
        { x: 92, y: 50, equipo: "arquero", etiqueta: "AR" }
      ],
      pelotas: [{ x: 90, y: 85 }],
      flechas: [
        { x1: 48, y1: 50, x2: 66, y2: 52, tipo: "movimiento" },
        { x1: 89, y1: 83, x2: 68, y2: 54, tipo: "pase" },
        { x1: 69, y1: 52, x2: 91, y2: 48, tipo: "remate" }
      ]
    },
    jugadaLateral: {
      tipoCancha: "media",
      conos: [{ x: 64, y: 76 }],
      jugadores: [
        { x: 58, y: 90, equipo: "A", etiqueta: "S" },
        { x: 68, y: 56, equipo: "A", etiqueta: "2" },
        { x: 42, y: 32, equipo: "A", etiqueta: "3", perfil: 20 },
        { x: 74, y: 52, equipo: "B", etiqueta: "D1" },
        { x: 62, y: 36, equipo: "B", etiqueta: "D2" },
        { x: 92, y: 50, equipo: "arquero", etiqueta: "AR" }
      ],
      pelotas: [{ x: 58, y: 84 }],
      flechas: [
        { x1: 68, y1: 56, x2: 58, y2: 68, tipo: "movimiento" },
        { x1: 44, y1: 34, x2: 80, y2: 36, tipo: "movimiento" },
        { x1: 59, y1: 83, x2: 79, y2: 39, tipo: "pase" },
        { x1: 81, y1: 37, x2: 92, y2: 46, tipo: "remate" }
      ]
    },
    rondo: {
      tipoCancha: "completa",
      zonas: [{ x: 26, y: 18, w: 48, h: 64 }],
      conos: [
        { x: 26, y: 18 }, { x: 74, y: 18 },
        { x: 26, y: 82 }, { x: 74, y: 82 }
      ],
      jugadores: [
        { x: 50, y: 16, equipo: "A", etiqueta: "1" },
        { x: 76, y: 50, equipo: "A", etiqueta: "2" },
        { x: 50, y: 84, equipo: "A", etiqueta: "3" },
        { x: 24, y: 50, equipo: "A", etiqueta: "4" },
        { x: 50, y: 50, equipo: "B", etiqueta: "D" }
      ],
      pelotas: [{ x: 54, y: 22 }],
      flechas: [
        { x1: 54, y1: 22, x2: 71, y2: 45, tipo: "pase" },
        { x1: 72, y1: 55, x2: 55, y2: 78, tipo: "pase" }
      ]
    },
    pases: {
      tipoCancha: "completa",
      conos: [
        { x: 24, y: 74 }, { x: 76, y: 74 }, { x: 50, y: 22 }
      ],
      jugadores: [
        { x: 20, y: 78, equipo: "A", etiqueta: "1" },
        { x: 80, y: 78, equipo: "A", etiqueta: "2" },
        { x: 50, y: 16, equipo: "A", etiqueta: "3" }
      ],
      pelotas: [{ x: 26, y: 76 }],
      flechas: [
        { x1: 27, y1: 76, x2: 73, y2: 76, tipo: "pase" },
        { x1: 76, y1: 72, x2: 53, y2: 22, tipo: "pase" },
        { x1: 47, y1: 22, x2: 24, y2: 72, tipo: "pase" }
      ]
    },
    duelo1v1: {
      tipoCancha: "media",
      conos: [{ x: 22, y: 24 }, { x: 22, y: 76 }],
      jugadores: [
        { x: 26, y: 50, equipo: "A", etiqueta: "AT" },
        { x: 64, y: 50, equipo: "B", etiqueta: "DF" },
        { x: 92, y: 50, equipo: "arquero", etiqueta: "AR" }
      ],
      pelotas: [{ x: 31, y: 50 }],
      flechas: [
        { x1: 32, y1: 50, x2: 58, y2: 34, tipo: "conduccion" },
        { x1: 62, y1: 35, x2: 90, y2: 47, tipo: "remate" }
      ]
    },
    definicion2v1: {
      tipoCancha: "media",
      conos: [{ x: 18, y: 26 }, { x: 18, y: 74 }],
      jugadores: [
        { x: 24, y: 30, equipo: "A", etiqueta: "A1" },
        { x: 24, y: 70, equipo: "A", etiqueta: "A2" },
        { x: 58, y: 50, equipo: "B", etiqueta: "D" },
        { x: 92, y: 50, equipo: "arquero", etiqueta: "AR" }
      ],
      pelotas: [{ x: 29, y: 32 }],
      flechas: [
        { x1: 29, y1: 33, x2: 50, y2: 45, tipo: "conduccion" },
        { x1: 52, y1: 48, x2: 68, y2: 68, tipo: "pase" },
        { x1: 71, y1: 68, x2: 90, y2: 54, tipo: "remate" }
      ]
    },
    transicion: {
      tipoCancha: "completa",
      jugadores: [
        { x: 8, y: 50, equipo: "arquero", etiqueta: "AR" },
        { x: 92, y: 50, equipo: "arquero", etiqueta: "AR" },
        { x: 34, y: 24, equipo: "A", etiqueta: "A1" },
        { x: 38, y: 50, equipo: "A", etiqueta: "A2" },
        { x: 34, y: 76, equipo: "A", etiqueta: "A3" },
        { x: 66, y: 38, equipo: "B", etiqueta: "B1" },
        { x: 66, y: 62, equipo: "B", etiqueta: "B2" }
      ],
      pelotas: [{ x: 42, y: 50 }],
      flechas: [
        { x1: 42, y1: 50, x2: 62, y2: 26, tipo: "pase" },
        { x1: 36, y1: 24, x2: 64, y2: 24, tipo: "movimiento" }
      ]
    },
    reducido: {
      tipoCancha: "completa",
      jugadores: [
        { x: 8, y: 50, equipo: "arquero", etiqueta: "AR" },
        { x: 92, y: 50, equipo: "arquero", etiqueta: "AR" },
        { x: 30, y: 26, equipo: "A", etiqueta: "A1" },
        { x: 42, y: 52, equipo: "A", etiqueta: "A2" },
        { x: 32, y: 76, equipo: "A", etiqueta: "A3" },
        { x: 60, y: 28, equipo: "B", etiqueta: "B1" },
        { x: 56, y: 56, equipo: "B", etiqueta: "B2" },
        { x: 68, y: 74, equipo: "B", etiqueta: "B3" }
      ],
      pelotas: [{ x: 46, y: 52 }],
      flechas: [
        { x1: 46, y1: 52, x2: 33, y2: 29, tipo: "pase" }
      ]
    }
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function sx(val) {
    return Math.round(val * 3.2 * 10) / 10;
  }

  function sy(val) {
    return Math.round(val * 2.0 * 10) / 10;
  }

  function renderPitchLines(tipo) {
    var baseStripes =
      '<rect x="0" y="0" width="320" height="200" rx="10" fill="#0d3b26" />' +
      '<rect x="32" y="0" width="32" height="200" fill="#11482e" fill-opacity="0.58" />' +
      '<rect x="96" y="0" width="32" height="200" fill="#11482e" fill-opacity="0.58" />' +
      '<rect x="160" y="0" width="32" height="200" fill="#11482e" fill-opacity="0.58" />' +
      '<rect x="224" y="0" width="32" height="200" fill="#11482e" fill-opacity="0.58" />' +
      '<rect x="288" y="0" width="32" height="200" fill="#11482e" fill-opacity="0.58" />';

    var border =
      '<rect x="12" y="10" width="296" height="180" rx="2" fill="none" stroke="rgba(255,255,255,0.74)" stroke-width="1.6" />';

    if (tipo === "media") {
      return (
        baseStripes +
        border +
        '<path d="M 12 72 A 28 28 0 0 1 12 128" fill="none" stroke="rgba(255,255,255,0.65)" stroke-width="1.5" />' +
        '<circle cx="12" cy="100" r="2.2" fill="rgba(255,255,255,0.85)" />' +
        '<path d="M 308 42 A 58 58 0 0 0 308 158" fill="rgba(56,189,248,0.06)" stroke="rgba(255,255,255,0.78)" stroke-width="1.6" />' +
        '<circle cx="268" cy="100" r="2" fill="rgba(255,255,255,0.88)" />' +
        '<circle cx="222" cy="100" r="1.8" fill="rgba(255,255,255,0.58)" />' +
        '<rect x="308" y="76" width="8" height="48" fill="rgba(255,255,255,0.16)" stroke="#ffffff" stroke-width="2" />'
      );
    }

    return (
      baseStripes +
      border +
      '<line x1="160" y1="10" x2="160" y2="190" stroke="rgba(255,255,255,0.68)" stroke-width="1.5" />' +
      '<circle cx="160" cy="100" r="24" fill="none" stroke="rgba(255,255,255,0.68)" stroke-width="1.5" />' +
      '<circle cx="160" cy="100" r="2.2" fill="rgba(255,255,255,0.88)" />' +
      '<path d="M 12 58 A 42 42 0 0 1 12 142" fill="rgba(56,189,248,0.05)" stroke="rgba(255,255,255,0.72)" stroke-width="1.5" />' +
      '<circle cx="44" cy="100" r="1.8" fill="rgba(255,255,255,0.78)" />' +
      '<rect x="4" y="80" width="8" height="40" fill="rgba(255,255,255,0.16)" stroke="#ffffff" stroke-width="1.8" />' +
      '<path d="M 308 58 A 42 42 0 0 0 308 142" fill="rgba(56,189,248,0.05)" stroke="rgba(255,255,255,0.72)" stroke-width="1.5" />' +
      '<circle cx="276" cy="100" r="1.8" fill="rgba(255,255,255,0.78)" />' +
      '<rect x="308" y="80" width="8" height="40" fill="rgba(255,255,255,0.16)" stroke="#ffffff" stroke-width="1.8" />'
    );
  }

  function renderDiagramSVG(diagrama, options) {
    var d = diagrama || PRESETS.rondo;
    var opts = options || {};
    var uid = ++svgCounter;
    var interactive = Boolean(opts.interactive);
    var arrowOpacity = interactive ? "0.42" : "0.95";
    var flowClass = opts.flowArrows ? " p5-flow-line" : "";

    var mPass = "p5-pass-" + uid;
    var mMove = "p5-move-" + uid;
    var mCond = "p5-cond-" + uid;
    var mShot = "p5-shot-" + uid;

    var defs =
      "<defs>" +
      '<marker id="' + mPass + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">' +
      '<path d="M 0 1 L 10 5 L 0 9 z" fill="#ffffff" /></marker>' +
      '<marker id="' + mMove + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">' +
      '<path d="M 0 1 L 10 5 L 0 9 z" fill="#fde047" /></marker>' +
      '<marker id="' + mCond + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="5.5" markerHeight="5.5" orient="auto-start-reverse">' +
      '<path d="M 0 1 L 10 5 L 0 9 z" fill="#7dd3fc" /></marker>' +
      '<marker id="' + mShot + '" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">' +
      '<path d="M 0 1 L 10 5 L 0 9 z" fill="#fb923c" /></marker>' +
      "</defs>";

    // Zona de Gol reglamentaria (Torneo F5 Infantiles: solo valen goles adentro de la zona)
    var zonaGolHtml = "";
    if (d.zonaGol) {
      if (d.tipoCancha === "media") {
        zonaGolHtml =
          '<rect x="222" y="10" width="86" height="180" fill="rgba(251, 191, 36, 0.11)" />' +
          '<line x1="222" y1="10" x2="222" y2="190" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="6 4" />' +
          '<text x="265" y="22" text-anchor="middle" font-size="7.5" font-weight="900" fill="#fde047" letter-spacing="0.6" font-family="sans-serif">ZONA DE GOL</text>';
      } else {
        zonaGolHtml =
          '<rect x="12" y="10" width="66" height="180" fill="rgba(56, 189, 248, 0.08)" />' +
          '<line x1="78" y1="10" x2="78" y2="190" stroke="rgba(125, 211, 252, 0.7)" stroke-width="1.4" stroke-dasharray="5 4" />' +
          '<rect x="242" y="10" width="66" height="180" fill="rgba(251, 191, 36, 0.12)" />' +
          '<line x1="242" y1="10" x2="242" y2="190" stroke="#fbbf24" stroke-width="1.8" stroke-dasharray="6 4" />' +
          '<text x="275" y="21" text-anchor="middle" font-size="6.8" font-weight="900" fill="#fde047" letter-spacing="0.4" font-family="sans-serif">ZONA DE GOL</text>';
      }
    }

    var zonasHtml = (d.zonas || []).map(function (z) {
      return (
        '<rect x="' + sx(z.x) + '" y="' + sy(z.y) + '" width="' + sx(z.w) + '" height="' + sy(z.h) + '" ' +
        'rx="4" fill="rgba(56, 189, 248, 0.14)" stroke="rgba(125, 211, 252, 0.65)" stroke-width="1.2" stroke-dasharray="5 3" />'
      );
    }).join("");

    var flechasHtml = '<g class="p5-arrows-layer" opacity="' + arrowOpacity + '">' + (d.flechas || []).map(function (f) {
      var stroke = "#ffffff";
      var dash = ' stroke-dasharray="5 3"';
      var marker = mPass;
      var width = "1.9";

      if (f.tipo === "movimiento") {
        stroke = "#fde047";
        dash = opts.flowArrows ? ' stroke-dasharray="6 3"' : "";
        marker = mMove;
      } else if (f.tipo === "conduccion") {
        stroke = "#7dd3fc";
        dash = ' stroke-dasharray="3 2.5"';
        marker = mCond;
        width = "2.2";
      } else if (f.tipo === "remate") {
        stroke = "#fb923c";
        dash = "";
        marker = mShot;
        width = "2.5";
      }

      return (
        '<line class="' + flowClass + '" x1="' + sx(f.x1) + '" y1="' + sy(f.y1) + '" x2="' + sx(f.x2) + '" y2="' + sy(f.y2) + '" ' +
        'stroke="' + stroke + '" stroke-width="' + width + '"' + dash + ' marker-end="url(#' + marker + ')" />'
      );
    }).join("") + "</g>";

    // Capa dinámica para estela de pase por el piso y onda de gol/llegada
    var fxLayer = interactive
      ? '<line class="p5-ball-trail" x1="0" y1="0" x2="0" y2="0" stroke="#7dd3fc" stroke-width="3" stroke-linecap="round" opacity="0" />' +
        '<circle class="p5-goal-ripple" cx="0" cy="0" r="8" fill="none" stroke="#fbbf24" stroke-width="2.5" opacity="0" />'
      : "";

    var conosHtml = (d.conos || []).map(function (c) {
      var cx = sx(c.x);
      var cy = sy(c.y);
      var pts = cx + "," + (cy - 5.5) + " " + (cx - 5) + "," + (cy + 4.5) + " " + (cx + 5) + "," + (cy + 4.5);
      return (
        '<polygon points="' + pts + '" fill="#fbbf24" stroke="#78350f" stroke-width="1" />'
      );
    }).join("");

    var jugadoresHtml = (d.jugadores || []).map(function (j, idx) {
      var cx = sx(j.x);
      var cy = sy(j.y);
      var fill = "#38bdf8";
      var stroke = "#ffffff";
      var textCol = "#041322";

      if (j.equipo === "B") {
        fill = "#ef4444";
        stroke = "#071320";
        textCol = "#ffffff";
      } else if (j.equipo === "arquero") {
        fill = "#fbbf24";
        stroke = "#071320";
        textCol = "#1f1202";
      } else if (j.equipo === "comodin") {
        fill = "#ffffff";
        stroke = "#38bdf8";
        textCol = "#071320";
      }

      var label = esc(j.etiqueta || "");
      var fontSize = label.length > 2 ? "6.6" : "8.5";
      var hasPerfil = typeof j.perfil === "number";
      var perfilTransform = hasPerfil ? "rotate(" + j.perfil + ")" : "rotate(0)";
      var perfilOpacity = hasPerfil ? "0.95" : "0";

      // Arco de perfilamiento corporal (muestra hacia dónde abre el pecho/cadera el jugador)
      var perfilArc =
        '<g class="p5-perfil-wrap" transform="' + perfilTransform + '" opacity="' + perfilOpacity + '">' +
        '<path d="M 9.2 -8.2 A 12.6 12.6 0 0 1 9.2 8.2" fill="none" stroke="#fde047" stroke-width="2.4" stroke-linecap="round" />' +
        '<polygon points="15.2,0 11.4,-2.8 11.4,2.8" fill="#fde047" />' +
        "</g>";

      return (
        '<g class="p5-player" data-player-idx="' + idx + '" data-player-label="' + label + '" transform="translate(' + cx + "," + cy + ')">' +
          perfilArc +
          '<circle cx="0" cy="0" r="9.5" fill="' + fill + '" stroke="' + stroke + '" stroke-width="1.8" />' +
          '<text x="0" y="3" text-anchor="middle" font-size="' + fontSize + '" font-weight="800" fill="' + textCol + '" font-family="sans-serif">' + label + "</text>" +
        "</g>"
      );
    }).join("");

    var pelotasHtml = (d.pelotas || []).map(function (p, idx) {
      var cx = sx(p.x);
      var cy = sy(p.y);
      return (
        '<g class="p5-ball" data-ball-idx="' + idx + '" transform="translate(' + cx + "," + cy + ')">' +
          '<circle cx="0" cy="0" r="4.8" fill="#ffffff" stroke="#071320" stroke-width="1.4" />' +
          '<circle cx="0" cy="0" r="1.5" fill="#071320" />' +
        "</g>"
      );
    }).join("");

    var svg =
      '<svg class="pitch-svg" viewBox="0 0 320 200" role="img" aria-label="' + esc(opts.ariaLabel || "Diagrama táctico de cancha") + '">' +
      defs +
      renderPitchLines(d.tipoCancha) +
      zonaGolHtml +
      zonasHtml +
      flechasHtml +
      fxLayer +
      conosHtml +
      jugadoresHtml +
      pelotasHtml +
      "</svg>";

    if (!opts.showLegend) {
      return svg;
    }

    var isNoBall = Array.isArray(d.pelotas) && d.pelotas.length === 0;
    var legend =
      '<div class="pitch-legend" aria-label="Referencias del diagrama">' +
      '<span class="legend-item"><span class="legend-dot" style="background:#38bdf8;border:1.5px solid #fff"></span>Equipo A</span>' +
      (isNoBall ? "" : '<span class="legend-item"><span class="legend-dot" style="background:#ef4444"></span>Rival</span>') +
      (isNoBall ? "" : '<span class="legend-item"><span class="legend-dot" style="background:#fbbf24"></span>Arquero</span>') +
      '<span class="legend-item"><span class="legend-cone"></span>Conos</span>' +
      '<span class="legend-item"><span class="legend-perfil"></span>Orientación</span>' +
      (d.zonaGol && !isNoBall ? '<span class="legend-item"><span class="legend-zone-gol"></span>Zona de gol</span>' : "") +
      (isNoBall
        ? '<span class="legend-item"><span class="legend-line" style="background:#fde047"></span>Desplazamiento sin pelota</span>'
        : '<span class="legend-item"><span class="legend-line legend-line-pass"></span>Pase al piso</span>') +
      "</div>";

    return svg + legend;
  }

  function getPreset(name) {
    return JSON.parse(JSON.stringify(PRESETS[name] || PRESETS.movimientoPiso));
  }

  global.PizarraSVG = {
    render: renderDiagramSVG,
    getPreset: getPreset,
    PRESETS: PRESETS,
    sx: sx,
    sy: sy
  };
})(window);

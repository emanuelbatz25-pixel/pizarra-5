/**
 * Pizarra 5 — Catálogo dividido en 2 Secciones:
 *   1) "f5-infantiles": Fútbol 5 Infantiles Competitivo (con jugadas preparadas)
 *   2) "futsal": Futsal Completo (40x20, Juveniles y Adultos)
 */
(function (global) {
  "use strict";

  var SECTION_META = {
    "f6-infantiles": {
      eyebrow: "Cuaderno Técnico · Plantel 7–8 Jug. · Torneo 6v6 (2-1-2)",
      title: "Fútbol 6 Infantiles Competitivo",
      subtitle: "Progresión real para 7–8 jugadores: activación sin pelota (FIFA 11+ Kids), técnica y definición de 1 a 3 chicos, y partido reducido transfiriendo el 2-1-2.",
      heroClass: "hero-f5",
      categories: ["Infantiles"]
    },
    "futsal": {
      eyebrow: "Sección 2 · Futsal 40×20",
      title: "Futsal Completo",
      subtitle: "Entrenamiento 100% futsal: control orientado con suela, rotaciones 4-0, rombo defensivo, arquero jugador y pelota parada.",
      heroClass: "hero-futsal",
      categories: ["Juveniles", "Adultos"]
    }
  };

  var OBJETIVOS = [
    "Entrada en calor",
    "Pase y control",
    "Conducción",
    "Definición",
    "Juego por el piso y Movimientos",
    "Transiciones/Táctica",
    "Juegos lúdicos",
    "Jugadas preparadas"
  ];

  var JUGADORES_OPTS = [
    { value: 0, label: "Cualquiera" },
    { value: 3, label: "1–3 jug." },
    { value: 6, label: "≤ 6" },
    { value: 8, label: "7–8 jug." },
    { value: 12, label: "≤ 12" }
  ];

  var MATERIALES_OPTS = [
    "Pelotas",
    "Conos",
    "Pecheras",
    "Arcos",
    "Escalera",
    "Aros",
    "Solo pelota"
  ];

  var activeDetailAnimator = null;

  var state = {
    seccion: "f6-infantiles",
    query: "",
    categoria: "",
    objetivo: "",
    subtipo: "",
    jugadoresMaxDisp: 0,
    materiales: []
  };

  var callbacks = {
    getAllDrills: function () { return []; },
    onSectionChanged: function () {},
    onQuickAddToSession: function () {},
    onAddToSpecificBlock: function () {},
    onGenerateForSection: function () {},
    onEditCustomDrill: function () {},
    onDeleteCustomDrill: function () {}
  };

  function norm(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function resolveSection(drill) {
    if (drill.seccion === "f6-infantiles" || drill.seccion === "f5-infantiles") {
      return "f6-infantiles";
    }
    if (drill.seccion === "futsal") {
      return "futsal";
    }
    var mods = drill.modalidades || [];
    if (mods.indexOf("Futsal") >= 0 && mods.indexOf("Fútbol 6") === -1 && mods.indexOf("Fútbol 5") === -1) {
      return "futsal";
    }
    return "f6-infantiles";
  }

  function getDrillsForSection(seccion) {
    return callbacks.getAllDrills().filter(function (d) {
      return resolveSection(d) === seccion;
    });
  }

  function countActiveFilters() {
    var count = 0;
    if (state.categoria) count++;
    if (state.objetivo) count++;
    if (state.jugadoresMaxDisp > 0) count++;
    if (state.materiales.length > 0) count++;
    return count;
  }

  function matchesFilters(drill) {
    if (resolveSection(drill) !== state.seccion) return false;

    if (state.query.trim()) {
      var q = norm(state.query.trim());
      var haystack = norm(
        drill.titulo + " " +
        drill.objetivo + " " +
        drill.descripcion + " " +
        (drill.claves || []).join(" ") + " " +
        (drill.materiales || []).join(" ") + " " +
        (drill.categorias || []).join(" ")
      );
      if (haystack.indexOf(q) === -1) return false;
    }

    if (state.categoria && (drill.categorias || []).indexOf(state.categoria) === -1) {
      return false;
    }

    if (state.objetivo && drill.objetivo !== state.objetivo) {
      return false;
    }

    if (state.subtipo && drill.subtipo !== state.subtipo) {
      return false;
    }

    if (state.jugadoresMaxDisp > 0 && drill.jugadoresMin > state.jugadoresMaxDisp) {
      return false;
    }

    if (state.materiales.length > 0) {
      var drillMats = drill.materiales || [];
      for (var i = 0; i < state.materiales.length; i++) {
        var mat = state.materiales[i];
        if (mat === "Solo pelota") {
          var onlyBall = drillMats.every(function (m) { return m === "Pelotas"; });
          if (!onlyBall) return false;
        } else if (drillMats.indexOf(mat) === -1) {
          return false;
        }
      }
    }

    return true;
  }

  function renderSectionHeader() {
    var meta = SECTION_META[state.seccion] || SECTION_META["f6-infantiles"];
    var hero = document.getElementById("section-hero");
    var eyebrow = document.getElementById("section-hero-eyebrow");
    var heading = document.getElementById("catalog-heading");
    var subtitle = document.getElementById("section-hero-subtitle");
    var movementBtn = document.getElementById("btn-hero-movement");
    var setpieceBtn = document.getElementById("btn-hero-setpieces");
    var rulesStrip = document.getElementById("tournament-rules-strip");
    var autogenBtn = document.getElementById("btn-hero-autogen");

    if (hero) {
      hero.className = "section-hero " + meta.heroClass;
    }
    if (eyebrow) eyebrow.textContent = meta.eyebrow;
    if (heading) heading.textContent = meta.title;
    if (subtitle) subtitle.textContent = meta.subtitle;
    if (rulesStrip) rulesStrip.hidden = state.seccion !== "f6-infantiles";
    if (autogenBtn) {
      autogenBtn.textContent = state.seccion === "f6-infantiles"
        ? "🏆 Clase 7–8 Jug. (60 min)"
        : "⚡ Clase 60 min";
    }

    if (movementBtn) {
      movementBtn.textContent = state.objetivo === "Juego por el piso y Movimientos"
        ? "✓ Juego por el piso"
        : "🏃 Juego por el piso";
    }
    if (setpieceBtn) {
      setpieceBtn.textContent = state.objetivo === "Jugadas preparadas"
        ? "✓ Jugadas preparadas"
        : "⭐ Jugadas preparadas";
    }

    document.querySelectorAll("[data-section-switch]").forEach(function (btn) {
      var sec = btn.getAttribute("data-section-switch");
      var isActive = sec === state.seccion;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    var countF6 = document.getElementById("count-f6-infantiles");
    var countFut = document.getElementById("count-futsal");
    if (countF6) countF6.textContent = String(getDrillsForSection("f6-infantiles").length);
    if (countFut) countFut.textContent = String(getDrillsForSection("futsal").length);
  }

  function renderFilterChips() {
    var quickWrap = document.getElementById("quick-objectives");
    if (quickWrap) {
      var allActive = state.objetivo === "" ? " active" : "";
      var html = '<button type="button" class="chip' + allActive + '" data-obj="">Todos</button>';
      OBJETIVOS.forEach(function (obj) {
        var active = state.objetivo === obj ? " active" : "";
        var special = "";
        var label = obj;
        if (obj === "Jugadas preparadas") {
          special = " chip-special";
          label = "⭐ " + obj;
        } else if (obj === "Juego por el piso y Movimientos") {
          special = " chip-movement";
          label = "🏃 " + obj;
        }
        html += '<button type="button" class="chip' + special + active + '" data-obj="' + esc(obj) + '">' + esc(label) + "</button>";
      });
      quickWrap.innerHTML = html;
    }

    // Subfiltros de Jugadas preparadas (Laterales, Córners, Tiros libres, Saque de arquero)
    var subBar = document.getElementById("setpiece-subfilters");
    if (subBar) {
      var showSub = state.seccion === "f6-infantiles" && state.objetivo === "Jugadas preparadas";
      subBar.hidden = !showSub;
      if (showSub) {
        var spDrills = getDrillsForSection("f6-infantiles").filter(function (d) { return d.objetivo === "Jugadas preparadas"; });
        var subTypes = [
          { key: "", label: "Todas (" + spDrills.length + ")" },
          { key: "Lateral", label: "Laterales (" + spDrills.filter(function (d) { return d.subtipo === "Lateral"; }).length + ")" },
          { key: "Córner", label: "Córners (" + spDrills.filter(function (d) { return d.subtipo === "Córner"; }).length + ")" },
          { key: "Tiro libre", label: "Tiros libres (" + spDrills.filter(function (d) { return d.subtipo === "Tiro libre"; }).length + ")" },
          { key: "Saque de arquero", label: "Saque arquero (" + spDrills.filter(function (d) { return d.subtipo === "Saque de arquero"; }).length + ")" }
        ];
        subBar.innerHTML = subTypes.map(function (st) {
          return '<button type="button" class="chip chip-special' + (state.subtipo === st.key ? " active" : "") + '" data-subtipo="' + esc(st.key) + '">' + esc(st.label) + "</button>";
        }).join("");
      }
    }

    var catGroup = document.getElementById("filter-group-categoria");
    var catWrap = document.getElementById("filter-categoria");
    var sectionCats = (SECTION_META[state.seccion] || SECTION_META["f6-infantiles"]).categories;

    if (catGroup) {
      catGroup.hidden = sectionCats.length <= 1;
    }
    if (catWrap && sectionCats.length > 1) {
      var cHtml = '<button type="button" class="chip' + (state.categoria === "" ? " active" : "") + '" data-cat="">Todas</button>';
      sectionCats.forEach(function (c) {
        cHtml += '<button type="button" class="chip' + (state.categoria === c ? " active" : "") + '" data-cat="' + esc(c) + '">' + esc(c) + "</button>";
      });
      catWrap.innerHTML = cHtml;
    }

    // Jugadores
    var jugWrap = document.getElementById("filter-jugadores");
    if (jugWrap) {
      var jHtml = "";
      JUGADORES_OPTS.forEach(function (opt) {
        jHtml += '<button type="button" class="chip' + (state.jugadoresMaxDisp === opt.value ? " active" : "") + '" data-jug="' + opt.value + '">' + esc(opt.label) + "</button>";
      });
      jugWrap.innerHTML = jHtml;
    }

    // Materiales
    var matWrap = document.getElementById("filter-materiales");
    if (matWrap) {
      var matHtml = "";
      MATERIALES_OPTS.forEach(function (mat) {
        var isSelected = state.materiales.indexOf(mat) >= 0;
        matHtml += '<button type="button" class="chip' + (isSelected ? " active" : "") + '" data-mat="' + esc(mat) + '">' + esc(mat) + "</button>";
      });
      matWrap.innerHTML = matHtml;
    }

    var activeCount = countActiveFilters();
    var pill = document.getElementById("active-filters-count");
    var inlineReset = document.getElementById("btn-reset-filters-inline");
    if (pill) {
      pill.textContent = String(activeCount);
      pill.hidden = activeCount === 0;
    }
    if (inlineReset) {
      inlineReset.hidden = activeCount === 0 && !state.query.trim();
    }
  }

  function renderGrid() {
    var sectionAll = getDrillsForSection(state.seccion);
    var filtered = sectionAll.filter(matchesFilters);

    var grid = document.getElementById("drills-grid");
    var empty = document.getElementById("catalog-empty");
    var resultsCount = document.getElementById("results-count");
    var secLabel = state.seccion === "f6-infantiles" ? "en F6 Infantiles (2-1-2)" : "en Futsal";

    if (resultsCount) {
      resultsCount.textContent = "Mostrando " + filtered.length + " de " + sectionAll.length + " ejercicios " + secLabel;
    }

    if (!grid) return;

    if (filtered.length === 0) {
      grid.innerHTML = "";
      if (empty) empty.hidden = false;
      return;
    }

    if (empty) empty.hidden = true;

    grid.innerHTML = filtered.map(function (drill, idx) {
      var isSetPiece = drill.objetivo === "Jugadas preparadas";
      var isMovement = drill.objetivo === "Juego por el piso y Movimientos";
      var isNoBall = drill.diagrama && Array.isArray(drill.diagrama.pelotas) && drill.diagrama.pelotas.length === 0;
      var dorsalNum = String(idx + 1).padStart(2, "0");
      var objBadgeClass = isSetPiece ? "badge-amber" : (isMovement ? "badge-green" : "badge-accent");
      var objText = isSetPiece ? ("⭐ " + (drill.subtipo || drill.objetivo)) : (isMovement ? "🏃 " + drill.objetivo : drill.objetivo);
      var cardExtraClass = isSetPiece ? " card-setpiece" : (isMovement ? " card-movement" : (isNoBall ? " card-noball" : ""));
      var formatBadge = drill.formato
        ? '<span class="badge badge-format">' + esc(drill.formato) + "</span>"
        : "";
      var noBallBadge = isNoBall
        ? '<span class="badge badge-noball">SIN PELOTA</span>'
        : "";

      var propioHtml = drill.propio ? '<span class="badge badge-green">Propio</span>' : "";
      var cardSummary = drill.propositoPartido || drill.descripcion;
      var matsHtml = (drill.materiales || []).map(function (mat) {
        return '<span class="material-tag">' + esc(mat) + "</span>";
      }).join("");

      var diagramSvg = global.PizarraSVG.render(drill.diagrama, {
        showLegend: false,
        flowArrows: true,
        ariaLabel: "Diagrama de " + drill.titulo
      });

      var animBadgeText = (drill.animacion && drill.animacion.pasos) ? "▶ 4 PASOS" : "▶ ANIMADO";

      return (
        '<article class="drill-card' + cardExtraClass + '" data-drill-id="' + esc(drill.id) + '">' +
          '<div class="card-editorial-rail">' +
            '<span class="card-dorsal" aria-hidden="true">' + dorsalNum + "</span>" +
            '<div class="card-rail-tags">' +
              noBallBadge +
              formatBadge +
              '<span class="badge ' + objBadgeClass + '">' + esc(objText) + "</span>" +
              propioHtml +
            "</div>" +
          "</div>" +
          '<div class="drill-card-diagram" data-action="open-detail" data-id="' + esc(drill.id) + '">' +
            '<span class="card-anim-pill">' + animBadgeText + "</span>" +
            diagramSvg +
          "</div>" +
          '<div class="drill-card-body">' +
            '<h3 class="drill-card-title" data-action="open-detail" data-id="' + esc(drill.id) + '">' + esc(drill.titulo) + "</h3>" +
            '<p class="drill-card-desc">' + esc(cardSummary) + "</p>" +
            '<div class="drill-meta-row">' +
              '<span class="drill-meta-item">⏱ <strong>' + drill.duracionMin + ' min</strong></span>' +
              '<span class="drill-meta-item">👥 <strong>' + drill.jugadoresMin + "–" + drill.jugadoresMax + "</strong> jug.</span>" +
              '<span class="drill-meta-item">📐 ' + esc(drill.espacio || "Cancha adaptada") + "</span>" +
            "</div>" +
            '<div class="drill-materials-row">' + matsHtml + "</div>" +
            '<div class="drill-card-actions">' +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="open-detail" data-id="' + esc(drill.id) + '">▶ Pizarra animada</button>' +
              '<button type="button" class="btn btn-primary btn-sm" data-action="quick-add" data-id="' + esc(drill.id) + '">+ Sesión</button>' +
            "</div>" +
          "</div>" +
        "</article>"
      );
    }).join("");
  }

  function openDetail(drillId) {
    var all = callbacks.getAllDrills();
    var drill = all.find(function (d) { return d.id === drillId; });
    if (!drill) return;

    var modal = document.getElementById("modal-detail");
    var titleEl = document.getElementById("detail-title");
    var objBadge = document.getElementById("detail-objective-badge");
    var fmtBadge = document.getElementById("detail-format-badge");
    var bodyEl = document.getElementById("detail-body");
    var footerEl = document.getElementById("detail-footer");

    if (!modal || !bodyEl || !footerEl) return;

    var secName = resolveSection(drill) === "f6-infantiles" ? "F6 Infantiles" : "Futsal";
    titleEl.textContent = drill.titulo;
    objBadge.textContent = (drill.subtipo || drill.objetivo) + " · " + secName + (drill.propio ? " · Propio" : "");
    objBadge.className = drill.objetivo === "Jugadas preparadas"
      ? "badge badge-amber"
      : (drill.objetivo === "Juego por el piso y Movimientos" ? "badge badge-green" : "badge badge-accent");
    if (fmtBadge) {
      fmtBadge.textContent = drill.formato || (secName === "F6 Infantiles" ? "6 vs 6" : "Futsal");
      fmtBadge.hidden = !fmtBadge.textContent;
    }

    if (activeDetailAnimator) {
      activeDetailAnimator.destroy();
      activeDetailAnimator = null;
    }

    var purposeHtml = drill.propositoPartido
      ? '<div class="purpose-callout"><strong>🎯 ¿Para qué sirve en el partido?</strong><p>' + esc(drill.propositoPartido) + "</p></div>"
      : "";

    var cuesHtml = (drill.claves && drill.claves.length)
      ? '<div class="detail-section"><h4>Claves del entrenador</h4><ul class="cues-list">' +
          drill.claves.map(function (c) { return "<li>" + esc(c) + "</li>"; }).join("") +
        "</ul></div>"
      : "";

    var matsHtml = (drill.materiales && drill.materiales.length)
      ? drill.materiales.map(function (m) { return '<span class="badge badge-neutral">' + esc(m) + "</span>"; }).join(" ")
      : '<span class="badge badge-neutral">Sin material extra</span>';

    bodyEl.innerHTML =
      '<div id="detail-diagram-stage" class="detail-diagram-wrap"></div>' +
      purposeHtml +
      '<div class="detail-stats">' +
        '<div class="detail-stat-box"><span>Duración</span><strong>' + drill.duracionMin + " min</strong></div>" +
        '<div class="detail-stat-box"><span>Jugadores</span><strong>' + drill.jugadoresMin + " a " + drill.jugadoresMax + "</strong></div>" +
        '<div class="detail-stat-box"><span>Sección</span><strong>' + esc(secName) + "</strong></div>" +
      "</div>" +
      '<div class="detail-section">' +
        "<h4>Categorías y materiales</h4>" +
        '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px">' +
          (drill.categorias || []).map(function (c) { return '<span class="badge badge-white">' + esc(c) + "</span>"; }).join("") +
        "</div>" +
        '<div style="display:flex;flex-wrap:wrap;gap:6px">' + matsHtml + "</div>" +
      "</div>" +
      '<div class="detail-section">' +
        "<h4>Descripción paso a paso</h4>" +
        "<p>" + esc(drill.descripcion) + "</p>" +
      "</div>" +
      cuesHtml +
      '<div class="detail-section">' +
        "<h4>Variantes de progresión</h4>" +
        '<div class="variants-grid">' +
          '<div class="variant-box variant-box-easy">' +
            "<strong>⬇ Bajar dificultad (Más fácil)</strong>" +
            "<p>" + esc(drill.varianteFacil || "Ampliar el espacio y dar más toques libres.") + "</p>" +
          "</div>" +
          '<div class="variant-box variant-box-hard">' +
            "<strong>⬆ Subir dificultad (Más difícil)</strong>" +
            "<p>" + esc(drill.varianteDificil || "Reducir el espacio y limitar toques.") + "</p>" +
          "</div>" +
        "</div>" +
      "</div>";

    var defaultBlock = 1;
    if (drill.objetivo === "Entrada en calor") defaultBlock = 0;
    else if (drill.objetivo === "Jugadas preparadas") defaultBlock = 2;
    else if (drill.objetivo === "Juegos lúdicos") defaultBlock = 3;

    var customBtns = drill.propio
      ? '<div style="display:flex;gap:8px">' +
          '<button type="button" class="btn btn-secondary btn-sm" id="detail-btn-edit" data-id="' + esc(drill.id) + '">Editar</button>' +
          '<button type="button" class="btn btn-ghost btn-danger-text btn-sm" id="detail-btn-delete" data-id="' + esc(drill.id) + '">Eliminar</button>' +
        "</div>"
      : "";

    footerEl.innerHTML =
      customBtns +
      '<div class="add-to-block-bar">' +
        '<select id="detail-block-select" aria-label="Elegir bloque del entrenamiento">' +
          '<option value="0"' + (defaultBlock === 0 ? " selected" : "") + ">Entrada en calor</option>" +
          '<option value="1"' + (defaultBlock === 1 ? " selected" : "") + ">Bloque Principal 1</option>" +
          '<option value="2"' + (defaultBlock === 2 ? " selected" : "") + ">Bloque Principal 2</option>" +
          '<option value="3"' + (defaultBlock === 3 ? " selected" : "") + ">Cierre</option>" +
        "</select>" +
        '<button type="button" class="btn btn-primary" id="detail-btn-add" data-id="' + esc(drill.id) + '">+ Agregar</button>' +
      "</div>";

    if (typeof modal.showModal === "function") {
      if (!modal.open) modal.showModal();
    } else {
      modal.setAttribute("open", "");
    }

    var stageEl = document.getElementById("detail-diagram-stage");
    if (stageEl && global.PizarraAnimator) {
      activeDetailAnimator = global.PizarraAnimator.mount(stageEl, drill, {
        autoPlay: true,
        showLegend: true
      });
    }

    var addBtn = document.getElementById("detail-btn-add");
    if (addBtn) {
      addBtn.onclick = function () {
        var blockIdx = parseInt(document.getElementById("detail-block-select").value, 10);
        callbacks.onAddToSpecificBlock(drill.id, blockIdx);
        closeDetail();
      };
    }

    var editBtn = document.getElementById("detail-btn-edit");
    if (editBtn) {
      editBtn.onclick = function () {
        closeDetail();
        callbacks.onEditCustomDrill(drill.id);
      };
    }

    var delBtn = document.getElementById("detail-btn-delete");
    if (delBtn) {
      delBtn.onclick = function () {
        closeDetail();
        callbacks.onDeleteCustomDrill(drill.id);
      };
    }
  }

  function cleanupDetailAnimator() {
    if (activeDetailAnimator) {
      activeDetailAnimator.destroy();
      activeDetailAnimator = null;
    }
  }

  function closeDetail() {
    cleanupDetailAnimator();
    var modal = document.getElementById("modal-detail");
    if (modal && modal.open && typeof modal.close === "function") {
      modal.close();
    } else if (modal) {
      modal.removeAttribute("open");
    }
  }

  function setSection(seccion, silent) {
    var target = seccion === "f5-infantiles" ? "f6-infantiles" : seccion;
    if (target !== "f6-infantiles" && target !== "futsal") return;
    state.seccion = target;
    state.categoria = "";
    state.subtipo = "";
    renderSectionHeader();
    renderFilterChips();
    renderGrid();
    if (!silent) callbacks.onSectionChanged(target);
  }

  function getSection() {
    return state.seccion;
  }

  function resetFilters() {
    state.query = "";
    state.categoria = "";
    state.objetivo = "";
    state.subtipo = "";
    state.jugadoresMaxDisp = 0;
    state.materiales = [];

    var searchInput = document.getElementById("search-input");
    var clearBtn = document.getElementById("btn-clear-search");
    if (searchInput) searchInput.value = "";
    if (clearBtn) clearBtn.hidden = true;

    renderSectionHeader();
    renderFilterChips();
    renderGrid();
  }

  function bindEvents() {
    // Selector superior de las 2 secciones
    document.querySelectorAll("[data-section-switch]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        setSection(btn.getAttribute("data-section-switch"));
      });
    });

    var heroMovement = document.getElementById("btn-hero-movement");
    if (heroMovement) {
      heroMovement.addEventListener("click", function () {
        state.objetivo = state.objetivo === "Juego por el piso y Movimientos" ? "" : "Juego por el piso y Movimientos";
        state.subtipo = "";
        renderSectionHeader();
        renderFilterChips();
        renderGrid();
      });
    }

    var heroSetPieces = document.getElementById("btn-hero-setpieces");
    if (heroSetPieces) {
      heroSetPieces.addEventListener("click", function () {
        state.objetivo = state.objetivo === "Jugadas preparadas" ? "" : "Jugadas preparadas";
        state.subtipo = "";
        renderSectionHeader();
        renderFilterChips();
        renderGrid();
      });
    }

    var heroAutoGen = document.getElementById("btn-hero-autogen");
    if (heroAutoGen) {
      heroAutoGen.addEventListener("click", function () {
        callbacks.onGenerateForSection(state.seccion);
      });
    }

    var searchInput = document.getElementById("search-input");
    var clearSearchBtn = document.getElementById("btn-clear-search");

    if (searchInput) {
      searchInput.addEventListener("input", function (e) {
        state.query = e.target.value;
        if (clearSearchBtn) clearSearchBtn.hidden = !state.query;
        renderFilterChips();
        renderGrid();
      });
    }

    if (clearSearchBtn) {
      clearSearchBtn.addEventListener("click", function () {
        state.query = "";
        if (searchInput) {
          searchInput.value = "";
          searchInput.focus();
        }
        clearSearchBtn.hidden = true;
        renderFilterChips();
        renderGrid();
      });
    }

    var toggleFiltersBtn = document.getElementById("btn-toggle-filters");
    var filtersPanel = document.getElementById("filters-panel");
    var closeFiltersBtn = document.getElementById("btn-close-filters");

    if (toggleFiltersBtn && filtersPanel) {
      toggleFiltersBtn.addEventListener("click", function () {
        var isHidden = filtersPanel.hidden;
        filtersPanel.hidden = !isHidden;
        toggleFiltersBtn.setAttribute("aria-expanded", String(isHidden));
      });
    }

    if (closeFiltersBtn && filtersPanel && toggleFiltersBtn) {
      closeFiltersBtn.addEventListener("click", function () {
        filtersPanel.hidden = true;
        toggleFiltersBtn.setAttribute("aria-expanded", "false");
      });
    }

    var quickObj = document.getElementById("quick-objectives");
    if (quickObj) {
      quickObj.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-obj]");
        if (!btn) return;
        state.objetivo = btn.getAttribute("data-obj") || "";
        state.subtipo = "";
        renderSectionHeader();
        renderFilterChips();
        renderGrid();
      });
    }

    var subBar = document.getElementById("setpiece-subfilters");
    if (subBar) {
      subBar.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-subtipo]");
        if (!btn) return;
        state.subtipo = btn.getAttribute("data-subtipo") || "";
        renderFilterChips();
        renderGrid();
      });
    }

    var catWrap = document.getElementById("filter-categoria");
    if (catWrap) {
      catWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-cat]");
        if (!btn) return;
        state.categoria = btn.getAttribute("data-cat") || "";
        renderFilterChips();
        renderGrid();
      });
    }

    var jugWrap = document.getElementById("filter-jugadores");
    if (jugWrap) {
      jugWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-jug]");
        if (!btn) return;
        state.jugadoresMaxDisp = parseInt(btn.getAttribute("data-jug"), 10) || 0;
        renderFilterChips();
        renderGrid();
      });
    }

    var matWrap = document.getElementById("filter-materiales");
    if (matWrap) {
      matWrap.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-mat]");
        if (!btn) return;
        var mat = btn.getAttribute("data-mat");
        if (mat === "Solo pelota") {
          state.materiales = state.materiales.indexOf("Solo pelota") >= 0 ? [] : ["Solo pelota"];
        } else {
          state.materiales = state.materiales.filter(function (m) { return m !== "Solo pelota"; });
          var idx = state.materiales.indexOf(mat);
          if (idx >= 0) state.materiales.splice(idx, 1);
          else state.materiales.push(mat);
        }
        renderFilterChips();
        renderGrid();
      });
    }

    ["btn-reset-filters", "btn-reset-filters-inline", "btn-empty-reset"].forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.addEventListener("click", resetFilters);
    });

    var grid = document.getElementById("drills-grid");
    if (grid) {
      grid.addEventListener("click", function (e) {
        var target = e.target.closest("[data-action]");
        if (!target) return;
        var action = target.getAttribute("data-action");
        var id = target.getAttribute("data-id");
        if (action === "open-detail") {
          openDetail(id);
        } else if (action === "quick-add") {
          callbacks.onQuickAddToSession(id);
        }
      });
    }

    // Limpiar animación si el usuario cierra <dialog> con Escape
    var detailDialog = document.getElementById("modal-detail");
    if (detailDialog) {
      detailDialog.addEventListener("close", cleanupDetailAnimator);
    }
  }

  function init(opts) {
    callbacks = Object.assign(callbacks, opts || {});
    bindEvents();
    renderSectionHeader();
    renderFilterChips();
    renderGrid();
  }

  function refresh() {
    renderSectionHeader();
    renderFilterChips();
    renderGrid();
  }

  global.PizarraCatalog = {
    init: init,
    refresh: refresh,
    setSection: setSection,
    getSection: getSection,
    resolveSection: resolveSection,
    openDetail: openDetail,
    closeDetail: closeDetail,
    OBJETIVOS: OBJETIVOS
  };
})(window);

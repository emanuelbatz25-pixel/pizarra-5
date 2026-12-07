/**
 * Pizarra 5 — Catálogo dividido en 2 Secciones:
 *   1) "f5-infantiles": Fútbol 5 Infantiles Competitivo (con jugadas preparadas)
 *   2) "futsal": Futsal Completo (40x20, Juveniles y Adultos)
 */
(function (global) {
  "use strict";

  var SECTION_META = {
    "f5-infantiles": {
      eyebrow: "Sección 1 · Fútbol 5 Infantiles Competitivo (Torneo 5 vs 5)",
      title: "Fútbol 5 Infantiles Competitivo",
      subtitle: "Entrenamiento de elite para pasar por arriba a cualquier rival respetando nuestras reglas: todo por el piso, dominio 5 vs 5, invasión de zona y pelota parada letal.",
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
    "Juego por el piso y Movimientos",
    "Jugadas preparadas",
    "Entrada en calor",
    "Pase y control",
    "Conducción",
    "Definición",
    "Transiciones/Táctica",
    "Juegos lúdicos"
  ];

  var JUGADORES_OPTS = [
    { value: 0, label: "Cualquiera" },
    { value: 4, label: "≤ 4" },
    { value: 6, label: "≤ 6" },
    { value: 8, label: "≤ 8" },
    { value: 10, label: "≤ 10" },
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
    seccion: "f5-infantiles",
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
    if (drill.seccion === "f5-infantiles" || drill.seccion === "futsal") {
      return drill.seccion;
    }
    var mods = drill.modalidades || [];
    if (mods.indexOf("Futsal") >= 0 && mods.indexOf("Fútbol 5") === -1) {
      return "futsal";
    }
    return "f5-infantiles";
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
    var meta = SECTION_META[state.seccion] || SECTION_META["f5-infantiles"];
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
    if (rulesStrip) rulesStrip.hidden = state.seccion !== "f5-infantiles";
    if (autogenBtn) {
      autogenBtn.textContent = state.seccion === "f5-infantiles"
        ? "🏆 Clase Torneo 60 min"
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

    // Actualizar pills del selector de 2 secciones
    document.querySelectorAll("[data-section-switch]").forEach(function (btn) {
      var sec = btn.getAttribute("data-section-switch");
      var isActive = sec === state.seccion;
      btn.classList.toggle("active", isActive);
      btn.setAttribute("aria-selected", String(isActive));
    });

    var countF5 = document.getElementById("count-f5-infantiles");
    var countFut = document.getElementById("count-futsal");
    if (countF5) countF5.textContent = String(getDrillsForSection("f5-infantiles").length);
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
      var showSub = state.seccion === "f5-infantiles" && state.objetivo === "Jugadas preparadas";
      subBar.hidden = !showSub;
      if (showSub) {
        var spDrills = getDrillsForSection("f5-infantiles").filter(function (d) { return d.objetivo === "Jugadas preparadas"; });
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

    // Categoría (en F5 Infantiles se oculta porque todos son Infantiles Competitivo; en Futsal permite filtrar Juveniles/Adultos)
    var catGroup = document.getElementById("filter-group-categoria");
    var catWrap = document.getElementById("filter-categoria");
    var sectionCats = (SECTION_META[state.seccion] || SECTION_META["f5-infantiles"]).categories;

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
    var secLabel = state.seccion === "f5-infantiles" ? "en F5 Infantiles" : "en Futsal";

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

    grid.innerHTML = filtered.map(function (drill) {
      var isSetPiece = drill.objetivo === "Jugadas preparadas";
      var isMovement = drill.objetivo === "Juego por el piso y Movimientos";
      var objBadgeClass = isSetPiece ? "badge-amber" : (isMovement ? "badge-green" : "badge-accent");
      var objText = isSetPiece ? ("⭐ " + (drill.subtipo || drill.objetivo)) : (isMovement ? "🏃 " + drill.objetivo : drill.objetivo);
      var cardExtraClass = isSetPiece ? " card-setpiece" : (isMovement ? " card-movement" : "");
      var secBadge = resolveSection(drill) === "f5-infantiles"
        ? '<span class="badge badge-white">F5 Infantiles</span>'
        : '<span class="badge badge-sky">Futsal 40×20</span>';

      var propioHtml = drill.propio ? '<span class="badge badge-green">Propio</span>' : "";
      var matsHtml = (drill.materiales || []).map(function (mat) {
        return '<span class="material-tag">' + esc(mat) + "</span>";
      }).join("");

      var diagramSvg = global.PizarraSVG.render(drill.diagrama, {
        showLegend: false,
        flowArrows: true,
        ariaLabel: "Diagrama de " + drill.titulo
      });

      var animBadgeText = (drill.animacion && drill.animacion.pasos) ? "▶ Paso a paso" : "▶ Animado";

      return (
        '<article class="drill-card' + cardExtraClass + '" data-drill-id="' + esc(drill.id) + '">' +
          '<div class="drill-card-diagram" data-action="open-detail" data-id="' + esc(drill.id) + '">' +
            '<span class="card-anim-pill">' + animBadgeText + "</span>" +
            diagramSvg +
          "</div>" +
          '<div class="drill-card-body">' +
            '<div class="drill-card-badges-top">' +
              '<span class="badge ' + objBadgeClass + '">' + esc(objText) + "</span>" +
              secBadge +
              propioHtml +
            "</div>" +
            '<h3 class="drill-card-title" data-action="open-detail" data-id="' + esc(drill.id) + '">' + esc(drill.titulo) + "</h3>" +
            '<p class="drill-card-desc">' + esc(drill.descripcion) + "</p>" +
            '<div class="drill-meta-row">' +
              '<span class="drill-meta-item">⏱ <strong>' + drill.duracionMin + ' min</strong></span>' +
              '<span class="drill-meta-item">👥 <strong>' + drill.jugadoresMin + "–" + drill.jugadoresMax + "</strong> jug.</span>" +
              '<span class="drill-meta-item">🎯 ' + esc((drill.categorias || []).join(", ")) + "</span>" +
            "</div>" +
            '<div class="drill-materials-row">' + matsHtml + "</div>" +
            '<div class="drill-card-actions">' +
              '<button type="button" class="btn btn-secondary btn-sm" data-action="open-detail" data-id="' + esc(drill.id) + '">▶ Ver animación</button>' +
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
    var bodyEl = document.getElementById("detail-body");
    var footerEl = document.getElementById("detail-footer");

    if (!modal || !bodyEl || !footerEl) return;

    var secName = resolveSection(drill) === "f5-infantiles" ? "F5 Infantiles" : "Futsal";
    titleEl.textContent = drill.titulo;
    objBadge.textContent = drill.objetivo + " · " + secName + (drill.propio ? " · Propio" : "");
    objBadge.className = drill.objetivo === "Jugadas preparadas"
      ? "badge badge-amber"
      : (drill.objetivo === "Juego por el piso y Movimientos" ? "badge badge-green" : "badge badge-accent");

    if (activeDetailAnimator) {
      activeDetailAnimator.destroy();
      activeDetailAnimator = null;
    }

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

    modal.hidden = false;
    document.body.style.overflow = "hidden";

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

  function closeDetail() {
    if (activeDetailAnimator) {
      activeDetailAnimator.destroy();
      activeDetailAnimator = null;
    }
    var modal = document.getElementById("modal-detail");
    if (modal) modal.hidden = true;
    document.body.style.overflow = "";
  }

  function setSection(seccion, silent) {
    if (seccion !== "f5-infantiles" && seccion !== "futsal") return;
    state.seccion = seccion;
    state.categoria = "";
    state.subtipo = "";
    renderSectionHeader();
    renderFilterChips();
    renderGrid();
    if (!silent) callbacks.onSectionChanged(seccion);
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

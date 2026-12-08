/**
 * Pizarra 5 — Armador de Entrenamiento, Generador Automático de 60 min (por sección) y Favoritos
 */
(function (global) {
  "use strict";

  var BLOCK_DEFS = [
    {
      index: 0,
      nombre: "Entrada en calor (Sin pelota)",
      targetMin: 10,
      objetivosSugeridos: ["Entrada en calor"]
    },
    {
      index: 1,
      nombre: "Técnica (1–3 jugadores)",
      targetMin: 15,
      objetivosSugeridos: ["Pase y control", "Conducción"]
    },
    {
      index: 2,
      nombre: "Definición / Movimientos",
      targetMin: 15,
      objetivosSugeridos: ["Definición", "Juego por el piso y Movimientos", "Jugadas preparadas"]
    },
    {
      index: 3,
      nombre: "Cancha y Partido (7–8 jug.)",
      targetMin: 20,
      objetivosSugeridos: ["Transiciones/Táctica", "Juegos lúdicos", "Juego por el piso y Movimientos"]
    }
  ];

  var blocks = BLOCK_DEFS.map(function (b) {
    return { drillId: null, durationMin: b.targetMin };
  });

  var pickerBlockIndex = 0;

  var callbacks = {
    getAllDrills: function () { return []; },
    getCustomDrills: function () { return []; },
    onOpenDetail: function () {},
    onLaunchTimer: function () {},
    onEditCustomDrill: function () {},
    onDeleteCustomDrill: function () {},
    onGoToTab: function () {},
    onToast: function () {},
    onStateChanged: function () {}
  };

  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function norm(str) {
    return String(str || "")
      .toLowerCase()
      .normalize("NFD")
      .replace(/[\u0300-\u036f]/g, "");
  }

  function resolveSection(drill) {
    return global.PizarraCatalog && global.PizarraCatalog.resolveSection
      ? global.PizarraCatalog.resolveSection(drill)
      : (drill.seccion === "futsal" ? "futsal" : "f6-infantiles");
  }

  function findDrill(id) {
    if (!id) return null;
    return callbacks.getAllDrills().find(function (d) { return d.id === id; }) || null;
  }

  function getActiveBlocksResolved() {
    var result = [];
    blocks.forEach(function (slot, idx) {
      var drill = findDrill(slot.drillId);
      if (drill) {
        result.push({
          blockIndex: idx,
          blockName: BLOCK_DEFS[idx].nombre,
          durationMin: slot.durationMin,
          drill: drill
        });
      }
    });
    return result;
  }

  function getTotalMinutes() {
    return blocks.reduce(function (acc, slot) {
      return acc + (slot.drillId && findDrill(slot.drillId) ? slot.durationMin : 0);
    }, 0);
  }

  function getFilledCount() {
    return blocks.filter(function (slot) {
      return slot.drillId && findDrill(slot.drillId);
    }).length;
  }

  function persistDraft() {
    global.PizarraStorage.saveDraftSession(blocks);
    callbacks.onStateChanged();
  }

  function setDrillInBlock(blockIdx, drillId, durationOverride) {
    if (blockIdx < 0 || blockIdx >= blocks.length) return;
    var drill = findDrill(drillId);
    if (!drill) return;

    blocks[blockIdx].drillId = drill.id;
    blocks[blockIdx].durationMin = durationOverride || BLOCK_DEFS[blockIdx].targetMin || drill.duracionMin;
    persistDraft();
    renderBuilder();
  }

  function quickAddDrill(drillId) {
    var drill = findDrill(drillId);
    if (!drill) return;

    var preferred = [];
    if (drill.objetivo === "Entrada en calor") preferred = [0, 1, 2, 3];
    else if (drill.objetivo === "Jugadas preparadas") preferred = [2, 1, 0, 3];
    else if (drill.objetivo === "Juegos lúdicos") preferred = [3, 2, 1, 0];
    else preferred = [1, 2, 0, 3];

    var chosenIdx = preferred[0];
    for (var i = 0; i < preferred.length; i++) {
      if (!blocks[preferred[i]].drillId) {
        chosenIdx = preferred[i];
        break;
      }
    }

    setDrillInBlock(chosenIdx, drill.id, BLOCK_DEFS[chosenIdx].targetMin);
    callbacks.onToast('Agregado a "' + BLOCK_DEFS[chosenIdx].nombre + '"');
  }

  function pickRandom(arr) {
    if (!arr.length) return null;
    return arr[Math.floor(Math.random() * arr.length)];
  }

  function filterCandidates(all, opts, allowedObjectives, excludeIds) {
    function runFilter(level) {
      return all.filter(function (d) {
        if (excludeIds.indexOf(d.id) >= 0) return false;
        if (opts.seccion && resolveSection(d) !== opts.seccion) return false;
        if (level <= 2 && allowedObjectives && allowedObjectives.indexOf(d.objetivo) === -1) return false;
        if (level === 1 && opts.categoria && (d.categorias || []).indexOf(opts.categoria) === -1) return false;
        if (level === 1 && opts.jugadores > 0 && d.jugadoresMin > opts.jugadores) return false;
        return true;
      });
    }

    var res = runFilter(1);
    if (res.length > 0) return res;
    res = runFilter(2);
    if (res.length > 0) return res;
    res = runFilter(3);
    if (res.length > 0) return res;
    return all.filter(function (d) { return excludeIds.indexOf(d.id) === -1; });
  }

  function generateAuto60(forcedSection) {
    var all = callbacks.getAllDrills();
    if (!all.length) return;

    var secEl = document.getElementById("gen-seccion");
    var catEl = document.getElementById("gen-categoria");
    var jugEl = document.getElementById("gen-jugadores");
    var enfEl = document.getElementById("gen-enfoque");

    if (forcedSection && secEl) {
      secEl.value = forcedSection;
      if (catEl) catEl.value = "";
    }

    var seccion = forcedSection || (secEl ? secEl.value : "f6-infantiles");
    var opts = {
      seccion: seccion,
      categoria: catEl ? catEl.value : "",
      jugadores: jugEl ? parseInt(jugEl.value, 10) || 8 : 8,
      enfoque: enfEl ? enfEl.value : "semanal"
    };

    var focusMap = {
      semanal: [
        ["Pase y control", "Conducción"],
        ["Definición", "Juego por el piso y Movimientos"],
        ["Transiciones/Táctica", "Juegos lúdicos"]
      ],
      torneo: [
        ["Juego por el piso y Movimientos"],
        ["Jugadas preparadas"],
        ["Transiciones/Táctica", "Juegos lúdicos"]
      ],
      movimientos: [
        ["Pase y control", "Juego por el piso y Movimientos"],
        ["Juego por el piso y Movimientos"],
        ["Juegos lúdicos", "Transiciones/Táctica"]
      ],
      jugadas: [
        ["Pase y control", "Definición"],
        ["Jugadas preparadas"],
        ["Jugadas preparadas", "Juegos lúdicos"]
      ],
      tecnica: [
        ["Pase y control"],
        ["Conducción", "Definición"],
        ["Juegos lúdicos", "Transiciones/Táctica"]
      ],
      tactica: [
        ["Conducción", "Pase y control"],
        ["Transiciones/Táctica"],
        ["Juegos lúdicos", "Juego por el piso y Movimientos"]
      ]
    };

    var mainTargets = focusMap[opts.enfoque] || focusMap.semanal;
    var usedIds = [];

    var b0 = pickRandom(filterCandidates(all, opts, ["Entrada en calor"], usedIds));
    if (b0) usedIds.push(b0.id);

    var b1 = pickRandom(filterCandidates(all, opts, mainTargets[0], usedIds));
    if (b1) usedIds.push(b1.id);

    var b2 = pickRandom(filterCandidates(all, opts, mainTargets[1], usedIds));
    if (b2) usedIds.push(b2.id);

    var b3 = pickRandom(filterCandidates(all, opts, mainTargets[2] || ["Juegos lúdicos", "Transiciones/Táctica"], usedIds));
    if (b3) usedIds.push(b3.id);

    var picks = [b0, b1, b2, b3];
    var durations = [10, 15, 15, 20]; // Exactamente 60 minutos: Sin pelota -> Técnica 1-3 -> Definición -> Partido 7-8

    for (var i = 0; i < 4; i++) {
      blocks[i] = {
        drillId: picks[i] ? picks[i].id : null,
        durationMin: durations[i]
      };
    }

    persistDraft();
    renderBuilder();
    var secLabel = seccion === "f6-infantiles" ? "F6 Infantiles (7–8 jug.)" : "Futsal";
    callbacks.onToast("Sesión real de 60 min generada para " + secLabel);
  }

  function shuffleSingleBlock(blockIdx) {
    var all = callbacks.getAllDrills();
    var secEl = document.getElementById("gen-seccion");
    var catEl = document.getElementById("gen-categoria");
    var jugEl = document.getElementById("gen-jugadores");

    var opts = {
      seccion: secEl ? secEl.value : "f6-infantiles",
      categoria: catEl ? catEl.value : "",
      jugadores: jugEl ? parseInt(jugEl.value, 10) || 12 : 12
    };

    var usedIds = blocks.map(function (b) { return b.drillId; }).filter(Boolean);
    var candidates = filterCandidates(all, opts, BLOCK_DEFS[blockIdx].objetivosSugeridos, usedIds);
    var pick = pickRandom(candidates);
    if (!pick) {
      callbacks.onToast("No hay más ejercicios distintos para este bloque");
      return;
    }

    blocks[blockIdx].drillId = pick.id;
    persistDraft();
    renderBuilder();
    callbacks.onToast("Ejercicio rotado en " + BLOCK_DEFS[blockIdx].nombre);
  }

  function renderBuilder() {
    var container = document.getElementById("builder-blocks");
    var totalEl = document.getElementById("builder-total-minutes");
    var fillEl = document.getElementById("builder-progress-fill");
    var hintEl = document.getElementById("builder-status-hint");

    var totalMin = getTotalMinutes();
    var filled = getFilledCount();

    if (totalEl) totalEl.textContent = totalMin + " min";
    if (fillEl) {
      var pct = Math.min(100, Math.round((totalMin / 60) * 100));
      fillEl.style.width = pct + "%";
    }
    if (hintEl) {
      if (filled === 0) {
        hintEl.textContent = 'Elegí una sección arriba y tocá "Generar 60 min" o armá bloque por bloque.';
      } else if (totalMin === 60) {
        hintEl.textContent = "Sesión exacta de 60 minutos (" + filled + " de 4 bloques listos).";
      } else if (totalMin < 60) {
        hintEl.textContent = "Faltan " + (60 - totalMin) + " min para completar los 60 min sugeridos (" + filled + "/4 bloques).";
      } else {
        hintEl.textContent = "Sesión extendida de " + totalMin + " min (" + filled + "/4 bloques).";
      }
    }

    if (!container) return;

    container.innerHTML = BLOCK_DEFS.map(function (def, idx) {
      var slot = blocks[idx];
      var drill = findDrill(slot.drillId);

      var contentHtml = "";
      if (!drill) {
        contentHtml =
          '<div class="block-empty-box">' +
            "<p>Sin ejercicio asignado todavía.</p>" +
            '<button type="button" class="btn btn-secondary btn-sm" data-b-action="pick" data-idx="' + idx + '">+ Elegir ejercicio</button>' +
          "</div>";
      } else {
        var isSetPiece = drill.objetivo === "Jugadas preparadas";
        var isMovement = drill.objetivo === "Juego por el piso y Movimientos";
        var badgeClass = isSetPiece ? "badge-amber" : (isMovement ? "badge-green" : "badge-accent");
        var secTag = resolveSection(drill) === "f6-infantiles" ? "F6 Infantiles" : "Futsal";

        contentHtml =
          '<div class="block-drill-box">' +
            '<div class="block-drill-top">' +
              "<div>" +
                '<div style="display:flex;flex-wrap:wrap;gap:6px;margin-bottom:6px">' +
                  '<span class="badge ' + badgeClass + '">' + esc(drill.objetivo) + "</span>" +
                  '<span class="badge badge-white">' + esc(secTag) + "</span>" +
                "</div>" +
                '<h4 class="block-drill-title">' + esc(drill.titulo) + "</h4>" +
                '<div class="block-drill-meta">👥 ' + drill.jugadoresMin + "–" + drill.jugadoresMax + " jug. · " + esc((drill.materiales || []).join(", ")) + "</div>" +
              "</div>" +
              '<div class="duration-stepper" aria-label="Duración en minutos">' +
                '<button type="button" class="stepper-btn" data-b-action="dec" data-idx="' + idx + '" aria-label="Restar 1 minuto">−</button>' +
                '<span class="stepper-value">' + slot.durationMin + " min</span>" +
                '<button type="button" class="stepper-btn" data-b-action="inc" data-idx="' + idx + '" aria-label="Sumar 1 minuto">+</button>' +
              "</div>" +
            "</div>" +
            '<div class="block-drill-actions">' +
              '<button type="button" class="btn btn-secondary btn-sm" data-b-action="detail" data-id="' + esc(drill.id) + '">Ver pizarra</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-b-action="pick" data-idx="' + idx + '">Cambiar</button>' +
              '<button type="button" class="btn btn-secondary btn-sm" data-b-action="shuffle" data-idx="' + idx + '">↻ Rotar</button>' +
              '<button type="button" class="btn btn-ghost btn-danger-text btn-sm" data-b-action="remove" data-idx="' + idx + '">Quitar</button>' +
            "</div>" +
          "</div>";
      }

      return (
        '<article class="block-card">' +
          '<div class="block-card-header">' +
            '<div class="block-step-pill">' +
              '<span class="block-num">' + (idx + 1) + "</span>" +
              '<h3 class="block-title">' + esc(def.nombre) + "</h3>" +
            "</div>" +
            '<span class="block-target">Sugerido: ' + def.targetMin + " min</span>" +
          "</div>" +
          contentHtml +
        "</article>"
      );
    }).join("");
  }

  function openPicker(blockIdx) {
    pickerBlockIndex = blockIdx;
    var modal = document.getElementById("modal-picker");
    var subtitle = document.getElementById("picker-subtitle");
    var search = document.getElementById("picker-search");
    var showAll = document.getElementById("picker-show-all");
    var bothSections = document.getElementById("picker-both-sections");

    if (subtitle) subtitle.textContent = "Asignar a: " + BLOCK_DEFS[blockIdx].nombre;
    if (search) search.value = "";
    if (showAll) showAll.checked = false;
    if (bothSections) bothSections.checked = false;

    renderPickerList();
    if (modal) {
      if (typeof modal.showModal === "function") {
        if (!modal.open) modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
    }
  }

  function closePicker() {
    var modal = document.getElementById("modal-picker");
    if (modal && modal.open && typeof modal.close === "function") {
      modal.close();
    } else if (modal) {
      modal.removeAttribute("open");
    }
  }

  function renderPickerList() {
    var listEl = document.getElementById("picker-list");
    var searchEl = document.getElementById("picker-search");
    var showAllEl = document.getElementById("picker-show-all");
    var bothSecEl = document.getElementById("picker-both-sections");
    var secEl = document.getElementById("gen-seccion");
    if (!listEl) return;

    var q = norm(searchEl ? searchEl.value.trim() : "");
    var showAll = showAllEl ? showAllEl.checked : false;
    var bothSections = bothSecEl ? bothSecEl.checked : false;
    var activeSec = secEl ? secEl.value : "f6-infantiles";
    var suggestedObjs = BLOCK_DEFS[pickerBlockIndex].objetivosSugeridos;

    var items = callbacks.getAllDrills().filter(function (d) {
      if (!bothSections && resolveSection(d) !== activeSec) return false;
      if (!showAll && suggestedObjs.indexOf(d.objetivo) === -1) return false;
      if (q && norm(d.titulo + " " + d.objetivo + " " + d.descripcion).indexOf(q) === -1) return false;
      return true;
    });

    if (items.length === 0) {
      listEl.innerHTML = '<p style="text-align:center;color:var(--text-secondary);padding:20px 0">No hay ejercicios que coincidan. Probá activar "Todos los objetivos" o "Incluir ambas secciones".</p>';
      return;
    }

    listEl.innerHTML = items.map(function (d) {
      var secTag = resolveSection(d) === "f6-infantiles" ? "F6 Inf." : "Futsal";
      return (
        '<button type="button" class="picker-item" data-pick-id="' + esc(d.id) + '">' +
          "<div>" +
            "<strong>" + esc(d.titulo) + "</strong>" +
            "<span>" + esc(secTag) + " · " + esc(d.objetivo) + " · " + d.duracionMin + " min · " + d.jugadoresMin + "–" + d.jugadoresMax + " jug.</span>" +
          "</div>" +
          '<span class="badge badge-accent">Elegir</span>' +
        "</button>"
      );
    }).join("");
  }

  function openSaveSessionModal() {
    if (getFilledCount() === 0) {
      callbacks.onToast("Agregá al menos un ejercicio antes de guardar");
      return;
    }

    var modal = document.getElementById("modal-save-session");
    var nameInput = document.getElementById("session-name-input");
    var notesInput = document.getElementById("session-notes-input");
    var secEl = document.getElementById("gen-seccion");
    var secPrefix = (secEl && secEl.value === "futsal") ? "Futsal" : "F6 Infantiles";

    if (nameInput) {
      var fecha = new Date().toLocaleDateString("es-AR", { day: "2-digit", month: "short" });
      nameInput.value = secPrefix + " " + getTotalMinutes() + " min (" + fecha + ")";
    }
    if (notesInput) notesInput.value = "";

    if (modal) {
      if (typeof modal.showModal === "function") {
        if (!modal.open) modal.showModal();
      } else {
        modal.setAttribute("open", "");
      }
      if (nameInput) nameInput.focus();
    }
  }

  function closeSaveSessionModal() {
    var modal = document.getElementById("modal-save-session");
    if (modal && modal.open && typeof modal.close === "function") {
      modal.close();
    } else if (modal) {
      modal.removeAttribute("open");
    }
  }

  function renderFavorites() {
    var listEl = document.getElementById("favorites-list");
    var emptyEl = document.getElementById("favorites-empty");
    var sessions = global.PizarraStorage.getSavedSessions();

    if (listEl) {
      if (sessions.length === 0) {
        listEl.innerHTML = "";
        if (emptyEl) emptyEl.hidden = false;
      } else {
        if (emptyEl) emptyEl.hidden = true;
        listEl.innerHTML = sessions.map(function (ses) {
          var dateStr = "";
          try {
            dateStr = new Date(ses.createdAt).toLocaleDateString("es-AR", {
              day: "2-digit",
              month: "short",
              year: "numeric"
            });
          } catch (e) {
            dateStr = "";
          }

          var itemsHtml = (ses.blocks || []).filter(function (b) { return b.drillId; }).map(function (b, i) {
            var d = findDrill(b.drillId);
            var title = d ? d.titulo : (b.drillTitle || "Ejercicio eliminado");
            return (
              "<li>" +
                "<strong>" + (i + 1) + ". " + esc(title) + "</strong>" +
                "<span>" + b.durationMin + " min</span>" +
              "</li>"
            );
          }).join("");

          var notesHtml = ses.notes
            ? '<p class="favorite-notes">📝 ' + esc(ses.notes) + "</p>"
            : "";

          return (
            '<article class="favorite-card">' +
              '<div class="favorite-card-head">' +
                "<div>" +
                  "<h3>" + esc(ses.name) + "</h3>" +
                  '<span class="favorite-date">Guardada el ' + esc(dateStr) + "</span>" +
                "</div>" +
                '<span class="badge badge-accent">' + ses.totalMin + " min</span>" +
              "</div>" +
              notesHtml +
              '<ul class="favorite-blocks-preview">' + itemsHtml + "</ul>" +
              '<div class="favorite-actions">' +
                '<button type="button" class="btn btn-primary btn-sm" data-fav-action="run" data-fav-id="' + esc(ses.id) + '">▶ Cronómetro</button>' +
                '<button type="button" class="btn btn-secondary btn-sm" data-fav-action="load" data-fav-id="' + esc(ses.id) + '">Cargar en armador</button>' +
                '<button type="button" class="btn btn-ghost btn-danger-text btn-sm" data-fav-action="delete" data-fav-id="' + esc(ses.id) + '">Eliminar</button>' +
              "</div>" +
            "</article>"
          );
        }).join("");
      }
    }

    var customDrills = callbacks.getCustomDrills();
    var summaryEl = document.getElementById("custom-drills-summary");
    var customListEl = document.getElementById("custom-drills-list");
    if (summaryEl) {
      summaryEl.textContent = customDrills.length === 1
        ? "1 ejercicio creado por vos."
        : customDrills.length + " ejercicios creados por vos.";
    }
    if (customListEl) {
      if (customDrills.length === 0) {
        customListEl.innerHTML = "";
      } else {
        customListEl.innerHTML = customDrills.map(function (d) {
          var secTag = resolveSection(d) === "f6-infantiles" ? "F6 Infantiles" : "Futsal";
          return (
            '<div class="custom-drill-row">' +
              "<div>" +
                "<strong>" + esc(d.titulo) + "</strong>" +
                '<div style="font-size:0.8rem;color:var(--text-secondary)">' + esc(secTag) + " · " + esc(d.objetivo) + " · " + d.duracionMin + " min</div>" +
              "</div>" +
              '<div class="custom-drill-row-actions">' +
                '<button type="button" class="btn btn-secondary btn-sm" data-custom-action="edit" data-id="' + esc(d.id) + '">Editar</button>' +
                '<button type="button" class="btn btn-ghost btn-danger-text btn-sm" data-custom-action="delete" data-id="' + esc(d.id) + '">Borrar</button>' +
              "</div>" +
            "</div>"
          );
        }).join("");
      }
    }
  }

  function loadSessionById(sessionId, launchTimerAfter) {
    var sessions = global.PizarraStorage.getSavedSessions();
    var ses = sessions.find(function (s) { return s.id === sessionId; });
    if (!ses) return;

    blocks = BLOCK_DEFS.map(function (def, idx) {
      var saved = ses.blocks && ses.blocks[idx] ? ses.blocks[idx] : null;
      return {
        drillId: saved && findDrill(saved.drillId) ? saved.drillId : null,
        durationMin: saved && saved.durationMin ? saved.durationMin : def.targetMin
      };
    });

    persistDraft();
    renderBuilder();

    if (launchTimerAfter) {
      var active = getActiveBlocksResolved();
      if (active.length > 0) {
        callbacks.onLaunchTimer(active);
      } else {
        callbacks.onToast("Esta sesión ya no tiene ejercicios disponibles");
      }
    } else {
      callbacks.onGoToTab("builder");
      callbacks.onToast('Sesión "' + ses.name + '" cargada');
    }
  }

  function syncGeneratorSection(seccion) {
    var secEl = document.getElementById("gen-seccion");
    if (secEl && (seccion === "f6-infantiles" || seccion === "futsal")) {
      secEl.value = seccion;
    }
  }

  function bindEvents() {
    var genBtn = document.getElementById("btn-generate-session");
    if (genBtn) genBtn.addEventListener("click", function () { generateAuto60(); });

    var saveBtn = document.getElementById("btn-save-session");
    if (saveBtn) saveBtn.addEventListener("click", openSaveSessionModal);

    var clearBtn = document.getElementById("btn-clear-session");
    if (clearBtn) {
      clearBtn.addEventListener("click", function () {
        blocks = BLOCK_DEFS.map(function (b) {
          return { drillId: null, durationMin: b.targetMin };
        });
        persistDraft();
        renderBuilder();
        callbacks.onToast("Sesión vaciada");
      });
    }

    var timerBtn = document.getElementById("btn-launch-timer");
    if (timerBtn) {
      timerBtn.addEventListener("click", function () {
        var active = getActiveBlocksResolved();
        if (active.length === 0) {
          callbacks.onToast("Generá o elegí al menos 1 ejercicio para usar el cronómetro");
          return;
        }
        callbacks.onLaunchTimer(active);
      });
    }

    var blocksContainer = document.getElementById("builder-blocks");
    if (blocksContainer) {
      blocksContainer.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-b-action]");
        if (!btn) return;
        var action = btn.getAttribute("data-b-action");
        var idx = parseInt(btn.getAttribute("data-idx"), 10);

        if (action === "pick") {
          openPicker(idx);
        } else if (action === "inc") {
          blocks[idx].durationMin = Math.min(45, blocks[idx].durationMin + 1);
          persistDraft();
          renderBuilder();
        } else if (action === "dec") {
          blocks[idx].durationMin = Math.max(2, blocks[idx].durationMin - 1);
          persistDraft();
          renderBuilder();
        } else if (action === "shuffle") {
          shuffleSingleBlock(idx);
        } else if (action === "remove") {
          blocks[idx].drillId = null;
          persistDraft();
          renderBuilder();
        } else if (action === "detail") {
          callbacks.onOpenDetail(btn.getAttribute("data-id"));
        }
      });
    }

    var pickerSearch = document.getElementById("picker-search");
    var pickerShowAll = document.getElementById("picker-show-all");
    var pickerBoth = document.getElementById("picker-both-sections");
    var pickerList = document.getElementById("picker-list");

    if (pickerSearch) pickerSearch.addEventListener("input", renderPickerList);
    if (pickerShowAll) pickerShowAll.addEventListener("change", renderPickerList);
    if (pickerBoth) pickerBoth.addEventListener("change", renderPickerList);
    if (pickerList) {
      pickerList.addEventListener("click", function (e) {
        var item = e.target.closest("[data-pick-id]");
        if (!item) return;
        setDrillInBlock(pickerBlockIndex, item.getAttribute("data-pick-id"));
        closePicker();
        callbacks.onToast("Ejercicio asignado a " + BLOCK_DEFS[pickerBlockIndex].nombre);
      });
    }

    var saveForm = document.getElementById("save-session-form");
    if (saveForm) {
      saveForm.addEventListener("submit", function (e) {
        e.preventDefault();
        var name = (document.getElementById("session-name-input").value || "").trim();
        var notes = (document.getElementById("session-notes-input").value || "").trim();
        if (!name) return;

        var snapshot = blocks.map(function (b) {
          var d = findDrill(b.drillId);
          return {
            drillId: d ? d.id : null,
            drillTitle: d ? d.titulo : "",
            durationMin: b.durationMin
          };
        });

        global.PizarraStorage.saveFavoriteSession({
          name: name,
          notes: notes,
          totalMin: getTotalMinutes(),
          blocks: snapshot
        });

        closeSaveSessionModal();
        renderFavorites();
        callbacks.onStateChanged();
        callbacks.onToast("Sesión guardada en Favoritos");
      });
    }

    var favList = document.getElementById("favorites-list");
    if (favList) {
      favList.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-fav-action]");
        if (!btn) return;
        var action = btn.getAttribute("data-fav-action");
        var id = btn.getAttribute("data-fav-id");

        if (action === "load") {
          loadSessionById(id, false);
        } else if (action === "run") {
          loadSessionById(id, true);
        } else if (action === "delete") {
          global.PizarraStorage.deleteFavoriteSession(id);
          renderFavorites();
          callbacks.onStateChanged();
          callbacks.onToast("Sesión eliminada");
        }
      });
    }

    var customList = document.getElementById("custom-drills-list");
    if (customList) {
      customList.addEventListener("click", function (e) {
        var btn = e.target.closest("[data-custom-action]");
        if (!btn) return;
        var action = btn.getAttribute("data-custom-action");
        var id = btn.getAttribute("data-id");
        if (action === "edit") callbacks.onEditCustomDrill(id);
        else if (action === "delete") callbacks.onDeleteCustomDrill(id);
      });
    }

    var goBuilder = document.getElementById("btn-go-builder-from-fav");
    if (goBuilder) goBuilder.addEventListener("click", function () { callbacks.onGoToTab("builder"); });

    var goCreate = document.getElementById("btn-go-create-from-fav");
    if (goCreate) goCreate.addEventListener("click", function () { callbacks.onGoToTab("create"); });
  }

  function init(opts) {
    callbacks = Object.assign(callbacks, opts || {});
    var draft = global.PizarraStorage.getDraftSession();
    if (Array.isArray(draft) && draft.length === 4) {
      blocks = draft.map(function (b, idx) {
        return {
          drillId: b && b.drillId ? b.drillId : null,
          durationMin: (b && b.durationMin) || BLOCK_DEFS[idx].targetMin
        };
      });
    }
    bindEvents();
    renderBuilder();
    renderFavorites();
  }

  function refresh() {
    renderBuilder();
    renderFavorites();
  }

  global.PizarraBuilder = {
    init: init,
    refresh: refresh,
    quickAddDrill: quickAddDrill,
    setDrillInBlock: setDrillInBlock,
    getActiveBlocksResolved: getActiveBlocksResolved,
    getFilledCount: getFilledCount,
    generateAuto60: generateAuto60,
    syncGeneratorSection: syncGeneratorSection,
    closePicker: closePicker,
    closeSaveSessionModal: closeSaveSessionModal
  };
})(window);

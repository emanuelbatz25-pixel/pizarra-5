/**
 * Pizarra 5 — Formulario simple para crear y editar ejercicios propios (F5 Infantiles o Futsal)
 */
(function (global) {
  "use strict";

  var callbacks = {
    onSaved: function () {},
    onCancel: function () {}
  };

  function getCheckedValues(name) {
    var nodes = document.querySelectorAll('#custom-drill-form input[name="' + name + '"]:checked');
    return Array.prototype.map.call(nodes, function (n) { return n.value; });
  }

  function setCheckedValues(name, values) {
    var nodes = document.querySelectorAll('#custom-drill-form input[name="' + name + '"]');
    var set = values || [];
    Array.prototype.forEach.call(nodes, function (n) {
      n.checked = set.indexOf(n.value) >= 0;
    });
  }

  var previewAnimator = null;

  function updateDiagramPreview() {
    var presetEl = document.getElementById("drill-diagram-preset");
    var previewEl = document.getElementById("custom-diagram-preview");
    if (!presetEl || !previewEl) return;

    if (previewAnimator) {
      previewAnimator.destroy();
      previewAnimator = null;
    }

    var diagram = global.PizarraSVG.getPreset(presetEl.value);
    if (global.PizarraAnimator) {
      previewAnimator = global.PizarraAnimator.mount(previewEl, {
        titulo: "Vista previa",
        diagrama: diagram
      }, { autoPlay: true, showLegend: false });
    } else {
      previewEl.innerHTML = global.PizarraSVG.render(diagram, {
        showLegend: false,
        ariaLabel: "Vista previa del diagrama elegido"
      });
    }
  }

  function syncCategoriesForSection(sec) {
    if (sec === "f6-infantiles" || sec === "f5-infantiles") {
      setCheckedValues("categoria", ["Infantiles"]);
    } else {
      setCheckedValues("categoria", ["Juveniles", "Adultos"]);
    }
  }

  function resetForm(defaultSection) {
    var form = document.getElementById("custom-drill-form");
    if (form) form.reset();

    var editId = document.getElementById("drill-edit-id");
    var secEl = document.getElementById("drill-seccion");
    var heading = document.getElementById("create-heading");
    var submitBtn = document.getElementById("btn-submit-drill");
    var cancelBtn = document.getElementById("btn-cancel-edit");
    var errorEl = document.getElementById("form-error");

    if (editId) editId.value = "";
    if (secEl && defaultSection) secEl.value = defaultSection === "f5-infantiles" ? "f6-infantiles" : defaultSection;
    var activeSec = secEl ? secEl.value : "f6-infantiles";

    if (heading) heading.textContent = "Crear ejercicio propio";
    if (submitBtn) submitBtn.textContent = "Guardar en mi pizarra";
    if (cancelBtn) cancelBtn.hidden = true;
    if (errorEl) errorEl.hidden = true;

    syncCategoriesForSection(activeSec);
    setCheckedValues("material", ["Pelotas", "Conos"]);
    updateDiagramPreview();
  }

  function loadForEdit(drill) {
    if (!drill) return;

    var sec = drill.seccion === "futsal" ? "futsal" : "f6-infantiles";
    document.getElementById("drill-edit-id").value = drill.id;
    document.getElementById("drill-titulo").value = drill.titulo || "";
    document.getElementById("drill-seccion").value = sec;
    document.getElementById("drill-objetivo").value = drill.objetivo || "Jugadas preparadas";
    document.getElementById("drill-duracion").value = drill.duracionMin || 15;
    document.getElementById("drill-jug-min").value = drill.jugadoresMin || 6;
    document.getElementById("drill-jug-max").value = drill.jugadoresMax || 12;
    document.getElementById("drill-descripcion").value = drill.descripcion || "";
    document.getElementById("drill-claves").value = (drill.claves || []).join("\n");
    document.getElementById("drill-facil").value = drill.varianteFacil || "";
    document.getElementById("drill-dificil").value = drill.varianteDificil || "";

    var presetEl = document.getElementById("drill-diagram-preset");
    if (presetEl && drill.diagramaPreset) {
      presetEl.value = drill.diagramaPreset;
    }

    setCheckedValues("categoria", drill.categorias || (sec === "f6-infantiles" ? ["Infantiles"] : ["Juveniles", "Adultos"]));
    setCheckedValues("material", drill.materiales || []);

    document.getElementById("create-heading").textContent = "Editar ejercicio propio";
    document.getElementById("btn-submit-drill").textContent = "Guardar cambios";
    document.getElementById("btn-cancel-edit").hidden = false;
    document.getElementById("form-error").hidden = true;

    updateDiagramPreview();
  }

  function showError(msg) {
    var errorEl = document.getElementById("form-error");
    if (!errorEl) return;
    errorEl.textContent = msg;
    errorEl.hidden = false;
  }

  function bindEvents() {
    var form = document.getElementById("custom-drill-form");
    var presetEl = document.getElementById("drill-diagram-preset");
    var secEl = document.getElementById("drill-seccion");
    var cancelBtn = document.getElementById("btn-cancel-edit");

    if (presetEl) presetEl.addEventListener("change", updateDiagramPreview);
    if (secEl) {
      secEl.addEventListener("change", function () {
        if (!document.getElementById("drill-edit-id").value) {
          syncCategoriesForSection(secEl.value);
        }
      });
    }

    if (cancelBtn) {
      cancelBtn.addEventListener("click", function () {
        resetForm();
        callbacks.onCancel();
      });
    }

    if (form) {
      form.addEventListener("submit", function (e) {
        e.preventDefault();
        var errorEl = document.getElementById("form-error");
        if (errorEl) errorEl.hidden = true;

        var editId = (document.getElementById("drill-edit-id").value || "").trim();
        var titulo = (document.getElementById("drill-titulo").value || "").trim();
        var seccion = document.getElementById("drill-seccion").value || "f6-infantiles";
        var objetivo = document.getElementById("drill-objetivo").value;
        var duracionMin = parseInt(document.getElementById("drill-duracion").value, 10);
        var jugMin = parseInt(document.getElementById("drill-jug-min").value, 10);
        var jugMax = parseInt(document.getElementById("drill-jug-max").value, 10);
        var categorias = getCheckedValues("categoria");
        var materiales = getCheckedValues("material");
        var descripcion = (document.getElementById("drill-descripcion").value || "").trim();
        var clavesRaw = (document.getElementById("drill-claves").value || "").trim();
        var varianteFacil = (document.getElementById("drill-facil").value || "").trim();
        var varianteDificil = (document.getElementById("drill-dificil").value || "").trim();
        var presetName = document.getElementById("drill-diagram-preset").value || "jugadaCorner";

        if (!titulo) return showError("Ingresá un nombre para el ejercicio o jugada.");
        if (!categorias.length) return showError("Seleccioná al menos una categoría.");
        if (isNaN(duracionMin) || duracionMin < 3) return showError("La duración debe ser de al menos 3 minutos.");
        if (isNaN(jugMin) || isNaN(jugMax) || jugMin < 2 || jugMax < jugMin) {
          return showError("Verificá el rango de jugadores (el máximo debe ser mayor o igual al mínimo).");
        }
        if (!descripcion) return showError("Escribí una descripción clara del ejercicio o jugada.");
        if (!varianteFacil || !varianteDificil) {
          return showError("Completá ambas variantes (para bajar y subir la dificultad).");
        }

        var claves = clavesRaw
          ? clavesRaw.split(/\r?\n/).map(function (s) { return s.trim(); }).filter(Boolean)
          : [];

        var drillRecord = {
          id: editId || ("propio-" + Date.now()),
          seccion: seccion,
          formato: seccion === "f6-infantiles" ? "6 vs 6" : "Futsal",
          titulo: titulo,
          modalidades: seccion === "f6-infantiles" ? ["Fútbol 6"] : ["Futsal"],
          categorias: categorias,
          objetivo: objetivo,
          duracionMin: duracionMin,
          jugadoresMin: jugMin,
          jugadoresMax: jugMax,
          materiales: materiales.length ? materiales : ["Pelotas"],
          descripcion: descripcion,
          claves: claves,
          varianteFacil: varianteFacil,
          varianteDificil: varianteDificil,
          diagramaPreset: presetName,
          diagrama: global.PizarraSVG.getPreset(presetName),
          propio: true
        };

        global.PizarraStorage.saveCustomDrill(drillRecord);
        var wasEdit = Boolean(editId);
        resetForm(seccion);
        callbacks.onSaved(drillRecord, wasEdit);
      });
    }
  }

  function init(opts) {
    callbacks = Object.assign(callbacks, opts || {});
    bindEvents();
    updateDiagramPreview();
  }

  global.PizarraCustomDrill = {
    init: init,
    loadForEdit: loadForEdit,
    resetForm: resetForm
  };
})(window);

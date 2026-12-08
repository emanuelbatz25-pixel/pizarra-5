/**
 * Pizarra 5 — Controlador principal (2 Secciones: F5 Infantiles Competitivo y Futsal)
 */
(function (global) {
  "use strict";

  var baseDrills = [];

  function getAllDrills() {
    var custom = global.PizarraStorage.getCustomDrills();
    return custom.concat(baseDrills);
  }

  function showToast(message) {
    var container = document.getElementById("toast-container");
    if (!container) return;
    var el = document.createElement("div");
    el.className = "toast";
    el.textContent = message;
    container.appendChild(el);

    setTimeout(function () {
      el.style.opacity = "0";
      el.style.transition = "opacity 0.25s";
      setTimeout(function () {
        if (el.parentNode) el.parentNode.removeChild(el);
      }, 260);
    }, 2400);
  }

  function updateNavHighlight(tabKey) {
    document.querySelectorAll("[data-tab]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-tab") === tabKey);
    });
  }

  function switchTab(tabName) {
    var isCatalogSection = tabName === "f6-infantiles" || tabName === "f5-infantiles" || tabName === "futsal" || tabName === "catalog";
    var targetViewKey = isCatalogSection ? "catalog" : tabName;

    var views = {
      catalog: document.getElementById("view-catalog"),
      builder: document.getElementById("view-builder"),
      favorites: document.getElementById("view-favorites"),
      create: document.getElementById("view-create")
    };

    Object.keys(views).forEach(function (k) {
      if (!views[k]) return;
      var isTarget = k === targetViewKey;
      views[k].hidden = !isTarget;
      views[k].classList.toggle("active", isTarget);
    });

    if (tabName === "f6-infantiles" || tabName === "f5-infantiles" || tabName === "futsal") {
      var normalized = tabName === "f5-infantiles" ? "f6-infantiles" : tabName;
      global.PizarraCatalog.setSection(normalized, true);
      global.PizarraBuilder.syncGeneratorSection(normalized);
      updateNavHighlight(normalized);
    } else if (tabName === "catalog") {
      updateNavHighlight(global.PizarraCatalog.getSection());
    } else {
      updateNavHighlight(tabName);
    }

    if (tabName === "builder" || tabName === "favorites") {
      global.PizarraBuilder.refresh();
    }

    if (tabName === "create") {
      var editId = document.getElementById("drill-edit-id");
      if (!editId || !editId.value) {
        global.PizarraCustomDrill.resetForm(global.PizarraCatalog.getSection());
      }
    }

    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function updateBadges() {
    var sessionCount = global.PizarraBuilder.getFilledCount();
    var favCount = global.PizarraStorage.getSavedSessions().length;

    ["desktop-session-badge", "mobile-session-badge"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.textContent = String(sessionCount);
      el.hidden = sessionCount === 0;
    });

    ["desktop-fav-badge", "mobile-fav-badge"].forEach(function (id) {
      var el = document.getElementById(id);
      if (!el) return;
      el.textContent = String(favCount);
      el.hidden = favCount === 0;
    });
  }

  function handleEditCustomDrill(id) {
    var drill = global.PizarraStorage.getCustomDrills().find(function (d) { return d.id === id; });
    if (!drill) return;
    global.PizarraCustomDrill.loadForEdit(drill);
    switchTab("create");
  }

  function handleDeleteCustomDrill(id) {
    global.PizarraStorage.deleteCustomDrill(id);
    global.PizarraCatalog.refresh();
    global.PizarraBuilder.refresh();
    updateBadges();
    showToast("Ejercicio propio eliminado");
  }

  function loadBaseDrills() {
    if (window.location.protocol === "file:" && Array.isArray(global.PIZARRA5_DEFAULT_DRILLS)) {
      return Promise.resolve(global.PIZARRA5_DEFAULT_DRILLS);
    }

    return fetch("data/ejercicios.json")
      .then(function (resp) {
        if (!resp.ok) throw new Error("HTTP " + resp.status);
        return resp.json();
      })
      .catch(function () {
        return Array.isArray(global.PIZARRA5_DEFAULT_DRILLS)
          ? global.PIZARRA5_DEFAULT_DRILLS
          : [];
      });
  }

  function bindGlobalEvents() {
    document.querySelectorAll("[data-tab]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        switchTab(btn.getAttribute("data-tab"));
      });
    });

    var headerTimerBtn = document.getElementById("btn-open-timer-header");
    if (headerTimerBtn) {
      headerTimerBtn.addEventListener("click", function () {
        var active = global.PizarraBuilder.getActiveBlocksResolved();
        if (active.length === 0) {
          global.PizarraBuilder.generateAuto60(global.PizarraCatalog.getSection());
          active = global.PizarraBuilder.getActiveBlocksResolved();
        }
        if (active.length > 0) {
          global.PizarraTimer.open(active);
        }
      });
    }

    document.querySelectorAll("[data-close-modal]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var modalId = btn.getAttribute("data-close-modal");
        if (modalId === "modal-detail") global.PizarraCatalog.closeDetail();
        else if (modalId === "modal-picker") global.PizarraBuilder.closePicker();
        else if (modalId === "modal-save-session") global.PizarraBuilder.closeSaveSessionModal();
      });
    });

    ["modal-detail", "modal-picker", "modal-save-session"].forEach(function (id) {
      var dialog = document.getElementById(id);
      if (!dialog) return;
      dialog.addEventListener("click", function (e) {
        if (e.target !== dialog) return;
        if (id === "modal-detail") global.PizarraCatalog.closeDetail();
        else if (id === "modal-picker") global.PizarraBuilder.closePicker();
        else if (id === "modal-save-session") global.PizarraBuilder.closeSaveSessionModal();
      });
    });
  }

  function bootstrap() {
    bindGlobalEvents();
    global.PizarraTimer.init();

    loadBaseDrills().then(function (drills) {
      baseDrills = drills;

      global.PizarraCatalog.init({
        getAllDrills: getAllDrills,
        onSectionChanged: function (sec) {
          updateNavHighlight(sec);
          global.PizarraBuilder.syncGeneratorSection(sec);
        },
        onQuickAddToSession: function (id) {
          global.PizarraBuilder.quickAddDrill(id);
          updateBadges();
        },
        onAddToSpecificBlock: function (id, blockIdx) {
          global.PizarraBuilder.setDrillInBlock(blockIdx, id);
          updateBadges();
          showToast("Ejercicio agregado al entrenamiento");
        },
        onGenerateForSection: function (sec) {
          global.PizarraBuilder.generateAuto60(sec);
          switchTab("builder");
        },
        onEditCustomDrill: handleEditCustomDrill,
        onDeleteCustomDrill: handleDeleteCustomDrill
      });

      global.PizarraBuilder.init({
        getAllDrills: getAllDrills,
        getCustomDrills: global.PizarraStorage.getCustomDrills,
        onOpenDetail: function (id) { global.PizarraCatalog.openDetail(id); },
        onLaunchTimer: function (resolvedBlocks) { global.PizarraTimer.open(resolvedBlocks); },
        onEditCustomDrill: handleEditCustomDrill,
        onDeleteCustomDrill: handleDeleteCustomDrill,
        onGoToTab: switchTab,
        onToast: showToast,
        onStateChanged: updateBadges
      });

      global.PizarraCustomDrill.init({
        onSaved: function (record, wasEdit) {
          global.PizarraCatalog.refresh();
          global.PizarraBuilder.refresh();
          updateBadges();
          showToast(wasEdit ? "Ejercicio actualizado" : "Ejercicio guardado en " + (record.seccion === "futsal" ? "Futsal" : "F6 Infantiles"));
          switchTab(record.seccion || "f6-infantiles");
        },
        onCancel: function () {
          switchTab("favorites");
        }
      });

      updateBadges();
      setupPWA();
    });
  }

  function setupPWA() {
    if ("serviceWorker" in navigator && (location.protocol === "https:" || location.protocol === "http:")) {
      navigator.serviceWorker.register("./sw.js").catch(function () {});
    }

    var installBtn = document.getElementById("btn-install-pwa");
    var deferredPrompt = null;

    window.addEventListener("beforeinstallprompt", function (e) {
      e.preventDefault();
      deferredPrompt = e;
      if (installBtn) installBtn.hidden = false;
    });

    if (installBtn) {
      installBtn.addEventListener("click", function () {
        if (!deferredPrompt) return;
        deferredPrompt.prompt();
        deferredPrompt.userChoice.then(function (choice) {
          if (choice && choice.outcome === "accepted") {
            showToast("Pizarra 5 instalada en tu Android");
          }
          deferredPrompt = null;
          installBtn.hidden = true;
        });
      });
    }

    window.addEventListener("appinstalled", function () {
      if (installBtn) installBtn.hidden = true;
      deferredPrompt = null;
    });
  }

  document.addEventListener("DOMContentLoaded", bootstrap);
})(window);

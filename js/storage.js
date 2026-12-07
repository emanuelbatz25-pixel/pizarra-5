/**
 * Pizarra 5 — Persistencia en localStorage
 * Maneja ejercicios propios, sesiones favoritas y borrador activo.
 */
(function (global) {
  "use strict";

  var KEYS = {
    CUSTOM_DRILLS: "pizarra5_custom_drills_v1",
    SAVED_SESSIONS: "pizarra5_saved_sessions_v1",
    DRAFT_SESSION: "pizarra5_draft_session_v1"
  };

  function safeRead(key, fallback) {
    try {
      var raw = global.localStorage.getItem(key);
      if (!raw) return fallback;
      var parsed = JSON.parse(raw);
      return parsed !== null && parsed !== undefined ? parsed : fallback;
    } catch (e) {
      return fallback;
    }
  }

  function safeWrite(key, value) {
    try {
      global.localStorage.setItem(key, JSON.stringify(value));
      return true;
    } catch (e) {
      return false;
    }
  }

  function getCustomDrills() {
    var list = safeRead(KEYS.CUSTOM_DRILLS, []);
    return Array.isArray(list) ? list : [];
  }

  function saveCustomDrill(drill) {
    var list = getCustomDrills();
    var idx = list.findIndex(function (d) { return d.id === drill.id; });
    var record = Object.assign({}, drill, { propio: true });
    if (idx >= 0) {
      list[idx] = record;
    } else {
      list.unshift(record);
    }
    safeWrite(KEYS.CUSTOM_DRILLS, list);
    return record;
  }

  function deleteCustomDrill(id) {
    var list = getCustomDrills().filter(function (d) { return d.id !== id; });
    safeWrite(KEYS.CUSTOM_DRILLS, list);
    return list;
  }

  function getSavedSessions() {
    var list = safeRead(KEYS.SAVED_SESSIONS, []);
    return Array.isArray(list) ? list : [];
  }

  function saveFavoriteSession(session) {
    var list = getSavedSessions();
    var record = Object.assign({}, session, {
      id: session.id || ("ses-" + Date.now()),
      createdAt: session.createdAt || new Date().toISOString()
    });
    list.unshift(record);
    safeWrite(KEYS.SAVED_SESSIONS, list);
    return record;
  }

  function deleteFavoriteSession(id) {
    var list = getSavedSessions().filter(function (s) { return s.id !== id; });
    safeWrite(KEYS.SAVED_SESSIONS, list);
    return list;
  }

  function getDraftSession() {
    return safeRead(KEYS.DRAFT_SESSION, null);
  }

  function saveDraftSession(blocks) {
    safeWrite(KEYS.DRAFT_SESSION, blocks);
  }

  global.PizarraStorage = {
    getCustomDrills: getCustomDrills,
    saveCustomDrill: saveCustomDrill,
    deleteCustomDrill: deleteCustomDrill,
    getSavedSessions: getSavedSessions,
    saveFavoriteSession: saveFavoriteSession,
    deleteFavoriteSession: deleteFavoriteSession,
    getDraftSession: getDraftSession,
    saveDraftSession: saveDraftSession
  };
})(window);

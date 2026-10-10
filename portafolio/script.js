/* ============================================================
   Luis Silva — Portafolio side-scroller
   El scroll vertical del navegador mueve la escena en horizontal.
   En móvil / sin puntero fino / reduced-motion -> recorrido vertical normal.
   ============================================================ */
(function () {
  "use strict";
  var RM = matchMedia("(prefers-reduced-motion: reduce)").matches;
  var mqVert = matchMedia("(max-width: 760px), (pointer: coarse), (hover: none)");
  var SPEED = 1; // avance horizontal por unidad de scroll

  var scene = document.getElementById("scene");
  var track = document.getElementById("track");
  var spacer = document.getElementById("spacer");
  var charEl = document.getElementById("char");
  var plFar = document.getElementById("plFar");
  var plMid = document.getElementById("plMid");
  var prog = document.getElementById("prog");
  var hint = document.getElementById("hint");
  var minimap = document.getElementById("minimap");

  var STAGES = ["inicio", "perfil", "stack", "proyectos", "contacto", "fin"];
  var stageEls = STAGES.map(function (_, i) { return document.getElementById("s" + i); });
  var vert = false, W = 0, worldW = 0, maxT = 0, spacerH = 0;
  var stageY = [];
  var lastProg = 0, walkTimer = 0, curStage = -1;

  // Tras pulsar un control con el ratón, devolvemos el foco al documento para
  // que las flechas del teclado sigan navegando (si el foco se queda en el
  // botón, el manejador de teclado lo ignoraría).
  function release(el) {
    if (el && el.blur) el.blur();
    if (track && track.focus) { try { track.focus({ preventScroll: true }); } catch (e) {} }
  }

  /* ---- minimap ---- */
  STAGES.forEach(function (name, i) {
    var b = document.createElement("button");
    b.textContent = (i < 10 ? "0" + i : i) + " " + name;
    b.addEventListener("click", function () { jumpTo(i); release(b); });
    minimap.appendChild(b);
  });
  var mmBtns = Array.prototype.slice.call(minimap.children);

  function setHash(i) {
    var url = i > 0 ? "#" + STAGES[i] : location.pathname + location.search;
    try { history.replaceState(null, "", url); } catch (e) {}
  }

  // posición de scroll exacta que encuadra cada sección, según el modo
  function stageTargets() {
    if (vert) {
      return stageEls.map(function (el) {
        return el.getBoundingClientRect().top + window.scrollY - 84;
      });
    }
    return stageY;
  }
  function jumpTo(i) {
    i = Math.max(0, Math.min(STAGES.length - 1, i));
    var y = Math.max(0, stageTargets()[i]);
    window.scrollTo({ top: y, behavior: RM ? "auto" : "smooth" });
    setHash(i);
  }
  // salta a la sección anterior / siguiente, nunca a medias
  function step(dir) {
    var t = stageTargets();
    var y = window.scrollY;
    var target;
    if (dir > 0) {
      target = t.length - 1;
      for (var i = 0; i < t.length; i++) { if (t[i] > y + 6) { target = i; break; } }
    } else {
      target = 0;
      for (var j = t.length - 1; j >= 0; j--) { if (t[j] < y - 6) { target = j; break; } }
    }
    jumpTo(target);
  }

  function measure() {
    vert = mqVert.matches;
    document.body.classList.toggle("vert", vert);
    if (vert) {
      spacer.style.height = "0px";
      track.style.transform = "";
      setActive(currentVertStage());
      return;
    }
    W = window.innerWidth;
    worldW = track.scrollWidth;
    maxT = Math.max(0, worldW - W);
    spacerH = maxT / SPEED + window.innerHeight;
    spacer.style.height = spacerH + "px";

    var scrollRange = spacerH - window.innerHeight;
    stageY = stageEls.map(function (el) {
      var mid = el.offsetLeft + el.offsetWidth / 2 - W / 2;
      var p = maxT ? Math.min(1, Math.max(0, mid / maxT)) : 0;
      return p * scrollRange;
    });
    apply();
  }

  function currentVertStage() {
    var best = 0, bestD = Infinity;
    stageEls.forEach(function (el, i) {
      var d = Math.abs(el.getBoundingClientRect().top - 80);
      if (d < bestD) { bestD = d; best = i; }
    });
    return best;
  }

  function setActive(i) {
    if (i === curStage) return;
    curStage = i;
    mmBtns.forEach(function (b, k) { b.setAttribute("aria-current", k === i ? "true" : "false"); });
    setHash(i);
  }

  function apply() {
    if (vert) { setActive(currentVertStage()); return; }
    var range = spacerH - window.innerHeight;
    var p = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    track.style.transform = "translate3d(" + (-p * maxT) + "px,0,0)";
    if (!RM) {
      plFar.style.transform = "translate3d(" + (-p * maxT * 0.28) + "px,0,0)";
      plMid.style.transform = "translate3d(" + (-p * maxT * 0.58) + "px,0,0)";
    }
    prog.style.width = (p * 100) + "%";

    var dp = p - lastProg;
    if (Math.abs(dp) > 0.0004) {
      charEl.classList.add("walk");
      charEl.classList.toggle("rev", dp < 0);
      clearTimeout(walkTimer);
      walkTimer = setTimeout(function () { charEl.classList.remove("walk"); }, 140);
    }
    lastProg = p;

    var near = 0, nd = Infinity;
    stageY.forEach(function (y, i) { var d = Math.abs(y - window.scrollY); if (d < nd) { nd = d; near = i; } });
    setActive(near);
  }

  /* ---- input ---- */
  var raf = 0;
  window.addEventListener("scroll", function () {
    if (raf) return;
    raf = requestAnimationFrame(function () { raf = 0; apply(); });
  }, { passive: true });

  var rt = 0;
  window.addEventListener("resize", function () {
    clearTimeout(rt); rt = setTimeout(measure, 150);
  });

  // trackpad horizontal / shift + rueda -> scroll vertical (que mueve la escena)
  window.addEventListener("wheel", function (e) {
    if (vert) return;
    if (Math.abs(e.deltaX) > Math.abs(e.deltaY)) window.scrollBy(0, e.deltaX);
  }, { passive: true });

  // arrastrar para recorrer (solo pasado un umbral, para no romper clics ni selección)
  var drag = null;
  scene.addEventListener("pointerdown", function (e) {
    if (vert || e.button !== 0 || e.target.closest("a, button")) return;
    drag = { y: window.scrollY, x: e.clientX, active: false, id: e.pointerId };
  });
  scene.addEventListener("pointermove", function (e) {
    if (!drag) return;
    var dx = e.clientX - drag.x;
    if (!drag.active) {
      if (Math.abs(dx) < 6) return;
      drag.active = true;
      try { scene.setPointerCapture(drag.id); } catch (err) {}
    }
    window.scrollTo(0, drag.y - dx * 1.4 * SPEED);
  });
  function endDrag() { drag = null; }
  scene.addEventListener("pointerup", endDrag);
  scene.addEventListener("pointercancel", endDrag);

  // flechas / botones -> siempre encuadran una sección
  var nextBtn = document.getElementById("next"), prevBtn = document.getElementById("prev");
  nextBtn.addEventListener("click", function () { step(1); release(nextBtn); });
  prevBtn.addEventListener("click", function () { step(-1); release(prevBtn); });
  window.addEventListener("keydown", function (e) {
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    var t = e.target;
    if (t && t.closest && t.closest("input, textarea, select, [contenteditable]")) return;
    if (e.key === "ArrowRight" || e.key === "ArrowDown" || e.key === "PageDown") { e.preventDefault(); step(1); }
    else if (e.key === "ArrowLeft" || e.key === "ArrowUp" || e.key === "PageUp") { e.preventDefault(); step(-1); }
    else if (e.key === "Home") { e.preventDefault(); jumpTo(0); }
    else if (e.key === "End") { e.preventDefault(); jumpTo(STAGES.length - 1); }
  });

  // ocultar la pista tras el primer movimiento
  var hid = false;
  ["scroll", "pointerdown", "keydown"].forEach(function (ev) {
    window.addEventListener(ev, function () {
      if (hid) return; hid = true;
      hint.classList.add("gone");
    }, { once: true, passive: true });
  });

  var restartBtn = document.getElementById("restart");
  restartBtn.addEventListener("click", function () { jumpTo(0); release(restartBtn); });

  // tema (claro / oscuro), recordado en el navegador del visitante
  var themeBtn = document.getElementById("theme");
  themeBtn.addEventListener("click", function () {
    var cur = document.documentElement.getAttribute("data-theme");
    var isDark = cur ? cur === "dark" : matchMedia("(prefers-color-scheme: dark)").matches;
    var next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    try { localStorage.setItem("pf-theme", next); } catch (e) {}
    if (!vert) requestAnimationFrame(measure);
    release(themeBtn);
  });

  // enlace directo a una sección (#stack, #contacto, ...)
  function goToHash() {
    var i = STAGES.indexOf((location.hash || "").slice(1));
    if (i > 0) {
      var y = Math.max(0, stageTargets()[i]);
      window.scrollTo(0, y);
    }
  }
  window.addEventListener("hashchange", function () {
    var i = STAGES.indexOf((location.hash || "").slice(1));
    if (i >= 0) jumpTo(i);
  });

  try { mqVert.addEventListener("change", measure); }
  catch (e) { if (mqVert.addListener) mqVert.addListener(measure); }
  // foco al documento para que el teclado navegue sin tener que hacer clic antes
  try { track.focus({ preventScroll: true }); } catch (e) {}
  window.addEventListener("load", function () { measure(); goToHash(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { measure(); goToHash(); });
  setTimeout(function () { measure(); }, 500);
  measure();
  goToHash();
})();

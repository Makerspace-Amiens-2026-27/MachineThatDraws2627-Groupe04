/*
 * Interactivité du site Machine That Draws (Groupe 04)
 * - barre de progression de lecture en haut de page
 * - zoom sur les images (clic ou Entrée, Échap pour fermer)
 * - menu : la page active reste visible dans la barre latérale
 * - frise du journal : recherche et filtres par thème
 * - journal : flèches gauche / droite pour changer de séance
 */
(function () {
  "use strict";

  function ready(fn) {
    if (document.readyState !== "loading") fn();
    else document.addEventListener("DOMContentLoaded", fn);
  }

  function isTyping(e) {
    var t = e.target;
    return t && (t.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(t.tagName));
  }

  // Barre de progression de lecture
  function progressBar() {
    var bar = document.createElement("div");
    bar.className = "mtd-readbar";
    bar.setAttribute("aria-hidden", "true");
    document.body.appendChild(bar);
    var ticking = false;
    function update() {
      var doc = document.documentElement;
      var max = doc.scrollHeight - window.innerHeight;
      var ratio = max > 0 ? Math.min(1, Math.max(0, window.pageYOffset / max)) : 0;
      bar.style.transform = "scaleX(" + ratio + ")";
      ticking = false;
    }
    window.addEventListener("scroll", function () {
      if (!ticking) { ticking = true; window.requestAnimationFrame(update); }
    }, { passive: true });
    window.addEventListener("resize", update);
    update();
  }

  // Zoom sur les images du contenu
  function lightbox() {
    var imgs = document.querySelectorAll(".main-content img");
    if (!imgs.length) return;

    var box = document.createElement("div");
    box.className = "mtd-lightbox";
    box.setAttribute("role", "dialog");
    box.setAttribute("aria-modal", "true");
    box.setAttribute("aria-label", "Image agrandie");
    box.innerHTML = '<figure><img alt=""><figcaption></figcaption></figure>' +
      '<button type="button" class="mtd-lightbox-close" aria-label="Fermer">&times;</button>';
    document.body.appendChild(box);

    var big = box.querySelector("img");
    var cap = box.querySelector("figcaption");
    var closeBtn = box.querySelector("button");
    var last = null;

    function open(img) {
      last = img;
      big.src = img.currentSrc || img.src;
      big.alt = img.alt || "";
      cap.textContent = img.alt && img.alt.toLowerCase() !== "alt text" ? img.alt : "";
      box.classList.add("is-open");
      document.documentElement.classList.add("mtd-noscroll");
      closeBtn.focus();
    }
    function close() {
      box.classList.remove("is-open");
      document.documentElement.classList.remove("mtd-noscroll");
      if (last) last.focus();
    }

    Array.prototype.forEach.call(imgs, function (img) {
      if (img.closest("a") || img.closest(".mtd-hero")) return;
      img.classList.add("mtd-zoomable");
      img.setAttribute("tabindex", "0");
      img.setAttribute("title", "Cliquer pour agrandir");
      img.addEventListener("click", function () { open(img); });
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(img); }
      });
    });

    box.addEventListener("click", function (e) { if (e.target !== big) close(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && box.classList.contains("is-open")) close();
    });
  }

  // Garde la page active visible dans le menu latéral
  function keepActiveNavVisible() {
    var nav = document.querySelector(".site-nav");
    var active = document.querySelector(".site-nav .nav-list-link.active");
    if (!nav || !active || window.innerWidth < 800) return;
    if (nav.scrollHeight <= nav.clientHeight) return;
    var offset = active.getBoundingClientRect().top - nav.getBoundingClientRect().top;
    nav.scrollTop += offset - nav.clientHeight / 3;
  }

  // Frise du journal : recherche et filtres
  function timelines() {
    var blocks = document.querySelectorAll("[data-timeline]");
    Array.prototype.forEach.call(blocks, function (block) {
      var items = Array.prototype.slice.call(block.querySelectorAll(".mtd-timeline-item"));
      var search = block.querySelector(".mtd-timeline-search");
      var chipsBox = block.querySelector(".mtd-chips");
      var empty = block.querySelector(".mtd-timeline-empty");
      var active = "";

      var counts = {};
      items.forEach(function (it) {
        (it.getAttribute("data-tags") || "").split("|").forEach(function (t) {
          if (t) counts[t] = (counts[t] || 0) + 1;
        });
      });
      var tags = Object.keys(counts).sort(function (a, b) { return a.localeCompare(b, "fr"); });

      function chip(label, value, count) {
        var b = document.createElement("button");
        b.type = "button";
        b.className = "mtd-chip";
        b.setAttribute("data-value", value);
        b.textContent = label + " ";
        var c = document.createElement("span");
        c.className = "mtd-chip-count";
        c.textContent = count;
        b.appendChild(c);
        b.addEventListener("click", function () {
          active = (active === value) ? "" : value;
          refreshChips();
          apply();
        });
        return b;
      }

      function refreshChips() {
        if (!chipsBox) return;
        Array.prototype.forEach.call(chipsBox.children, function (el) {
          var on = el.getAttribute("data-value") === active;
          el.classList.toggle("is-active", on);
          el.setAttribute("aria-pressed", on ? "true" : "false");
        });
      }

      if (chipsBox) {
        if (tags.length) {
          chipsBox.appendChild(chip("Toutes", "", items.length));
          tags.forEach(function (t) { chipsBox.appendChild(chip(t, t, counts[t])); });
          refreshChips();
        } else {
          chipsBox.remove();
        }
      }

      function normalize(s) {
        return (s || "").toLowerCase().normalize("NFD").replace(/[̀-ͯ]/g, "");
      }

      function apply() {
        var q = normalize(search ? search.value.trim() : "");
        var shown = 0;
        items.forEach(function (it) {
          var tagsOk = !active || ("|" + it.getAttribute("data-tags") + "|").indexOf("|" + active + "|") !== -1;
          var textOk = !q || normalize(it.textContent).indexOf(q) !== -1;
          var ok = tagsOk && textOk;
          it.hidden = !ok;
          if (ok) shown++;
        });
        if (empty) empty.hidden = shown !== 0;
      }

      if (search) search.addEventListener("input", apply);
    });
  }

  // Flèches du clavier pour passer d'une séance à l'autre
  function keyboardJournal() {
    var nav = document.querySelector(".mtd-journal-nav");
    if (!nav) return;
    document.addEventListener("keydown", function (e) {
      if (isTyping(e) || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
      if (document.documentElement.classList.contains("mtd-noscroll")) return;
      var link = null;
      if (e.key === "ArrowLeft") link = nav.querySelector("a[rel=prev]");
      if (e.key === "ArrowRight") link = nav.querySelector("a[rel=next]");
      if (link) window.location.href = link.href;
    });
  }

  ready(function () {
    progressBar();
    lightbox();
    keepActiveNavVisible();
    timelines();
    keyboardJournal();
  });
})();

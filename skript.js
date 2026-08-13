/* Maajagamine OÜ, skript.js */
(function () {
  "use strict";

  var rahulik = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* --- Aasta --- */
  var aasta = document.getElementById("aasta");
  if (aasta) { aasta.textContent = String(new Date().getFullYear()); }

  /* --- Päis kerimisel --- */
  var pais = document.getElementById("pais");
  if (pais) {
    var uuendaPais = function () {
      pais.classList.toggle("kitsam", window.scrollY > 60);
    };
    uuendaPais();
    window.addEventListener("scroll", uuendaPais, { passive: true });
  }

  /* --- Mobiilimenüü --- */
  var nupp = document.getElementById("menuu-nupp");
  var menuu = document.getElementById("menuu");
  if (nupp && menuu) {
    nupp.addEventListener("click", function () {
      var avatud = menuu.classList.toggle("avatud");
      if (pais) { pais.classList.toggle("avatud-menuu", avatud); }
      nupp.setAttribute("aria-expanded", avatud ? "true" : "false");
      nupp.setAttribute("aria-label", avatud ? "Sulge menüü" : "Ava menüü");
    });
    menuu.addEventListener("click", function (e) {
      if (e.target.tagName === "A") {
        menuu.classList.remove("avatud");
        if (pais) { pais.classList.remove("avatud-menuu"); }
        nupp.setAttribute("aria-expanded", "false");
      }
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && menuu.classList.contains("avatud")) {
        menuu.classList.remove("avatud");
        if (pais) { pais.classList.remove("avatud-menuu"); }
        nupp.setAttribute("aria-expanded", "false");
        nupp.focus();
      }
    });
  }

  /* --- Aktiivne menüüpunkt --- */
  var lingid = Array.prototype.slice.call(document.querySelectorAll('.menuu a[href^="#"]'));
  if (lingid.length && "IntersectionObserver" in window) {
    var kaart = {};
    lingid.forEach(function (a) {
      var el = document.querySelector(a.getAttribute("href"));
      if (el) { kaart[el.id] = a; }
    });
    var menuuVaatleja = new IntersectionObserver(function (kirjed) {
      kirjed.forEach(function (k) {
        var a = kaart[k.target.id];
        if (a && k.isIntersecting) {
          lingid.forEach(function (l) { l.classList.remove("aktiivne"); });
          a.classList.add("aktiivne");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(kaart).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) { menuuVaatleja.observe(el); }
    });
  }

  /* --- Sisu ilmumine kerimisel --- */
  var ilmuvad = Array.prototype.slice.call(document.querySelectorAll(".ilmu"));
  if (ilmuvad.length) {
    if (!("IntersectionObserver" in window) || rahulik) {
      ilmuvad.forEach(function (el) { el.classList.add("nahtav"); });
    } else {
      var ilmuVaatleja = new IntersectionObserver(function (kirjed) {
        kirjed.forEach(function (k, i) {
          if (!k.isIntersecting) { return; }
          var el = k.target;
          window.setTimeout(function () { el.classList.add("nahtav"); }, i * 70);
          ilmuVaatleja.unobserve(el);
        });
      }, { rootMargin: "0px 0px -12% 0px", threshold: 0.12 });
      ilmuvad.forEach(function (el) { ilmuVaatleja.observe(el); });
      /* turvavõrk: kui vaatleja ei käivitu, näita vähemalt ekraanil olevat */
      window.setTimeout(function () {
        ilmuvad.forEach(function (el) {
          if (el.getBoundingClientRect().top < window.innerHeight) {
            el.classList.add("nahtav");
          }
        });
      }, 2500);
    }
  }

  /* --- Hero taustaslaidid --- */
  var slaidid = Array.prototype.slice.call(document.querySelectorAll("#taust .slaid"));
  if (slaidid.length > 1) {
    var nupudAla = document.getElementById("slaidinupud");
    var tekst = document.getElementById("slaiditekst");
    var praegune = 0;
    var kell = null;
    var nupud = [];

    var naita = function (i) {
      praegune = (i + slaidid.length) % slaidid.length;
      slaidid.forEach(function (img, n) { img.classList.toggle("aktiivne", n === praegune); });
      nupud.forEach(function (n, j) { n.setAttribute("aria-current", j === praegune ? "true" : "false"); });
      if (tekst) {
        var t = slaidid[praegune].getAttribute("data-tekst");
        if (t) { tekst.textContent = t; }
      }
    };
    var kaima = function () {
      if (rahulik || kell) { return; }
      kell = window.setInterval(function () { naita(praegune + 1); }, 5200);
    };
    var seis = function () {
      if (kell) { window.clearInterval(kell); kell = null; }
    };

    if (nupudAla) {
      slaidid.forEach(function (img, i) {
        var n = document.createElement("button");
        n.type = "button";
        n.className = "slaidinupp";
        n.setAttribute("aria-label", "Näita pilti " + (i + 1) + " kokku " + slaidid.length);
        n.setAttribute("aria-current", i === 0 ? "true" : "false");
        n.addEventListener("click", function () { naita(i); seis(); kaima(); });
        nupudAla.appendChild(n);
        nupud.push(n);
      });
    }

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) { seis(); } else { kaima(); }
    });
    kaima();
  }

  /* --- Ristik hero peal --- */
  var hero = document.getElementById("esileht");
  var risti = document.getElementById("risti");
  if (hero && risti && !rahulik && window.matchMedia("(hover: hover)").matches) {
    var h = risti.querySelector(".risti-h");
    var v = risti.querySelector(".risti-v");
    var ootel = false;
    hero.addEventListener("mousemove", function (e) {
      if (ootel) { return; }
      ootel = true;
      window.requestAnimationFrame(function () {
        var kast = hero.getBoundingClientRect();
        h.style.setProperty("--y", (e.clientY - kast.top) + "px");
        v.style.setProperty("--x", (e.clientX - kast.left) + "px");
        ootel = false;
      });
    });
    hero.addEventListener("mouseenter", function () { risti.classList.add("nahtav"); });
    hero.addEventListener("mouseleave", function () { risti.classList.remove("nahtav"); });
  }

  /* --- Päringu abiline --- */
  var saadaNupp = document.getElementById("saada-nupp");
  if (saadaNupp) {
    saadaNupp.addEventListener("click", function () {
      var vali = function (id) {
        var el = document.getElementById(id);
        return el && el.value ? el.value.trim() : "";
      };
      var asukoht = vali("asukoht");
      var too = vali("too");
      var kontakt = vali("kontaktandmed");
      var read = [
        "Tere!",
        "",
        "Objekti asukoht: " + (asukoht || "(täpsustan)"),
        "",
        "Mida on vaja:",
        too || "(kirjeldan siin oma olukorda)",
        "",
        "Minu kontakt: " + (kontakt || "(nimi ja telefon)")
      ];
      window.location.href = "mailto:maajagamine@gmail.com"
        + "?subject=" + encodeURIComponent(asukoht ? "Päring: " + asukoht : "Päring maamõõdistuse kohta")
        + "&body=" + encodeURIComponent(read.join("\n"));
    });
  }

  /* --- Puuduv pilt --- */
  Array.prototype.forEach.call(document.images, function (img) {
    img.addEventListener("error", function () {
      if (img.dataset.asendatud) { return; }
      img.dataset.asendatud = "1";
      var nimi = (img.getAttribute("src") || "tundmatu").split("/").pop();
      var kast = document.createElement("div");
      kast.className = "pilt-puudub";
      kast.textContent = "Pilt puudub: " + nimi;
      if (img.parentNode) { img.parentNode.replaceChild(kast, img); }
    });
  });
})();

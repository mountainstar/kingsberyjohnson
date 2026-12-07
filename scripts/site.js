(function () {
  "use strict";

  function normalizePath(pathname) {
    if (!pathname) return "/";
    if (pathname.length > 1 && pathname.endsWith("/")) return pathname.slice(0, -1);
    return pathname;
  }

  function syncSectionMedia() {
    var sections = document.querySelectorAll(
      "[data-home-section], [data-who-section], [data-what-section], [data-contact-section], [data-practice-section], [data-profile-section]"
    );
    sections.forEach(function (section) {
      var visible = !section.hidden;
      section.querySelectorAll("img[src], img[data-src]").forEach(function (img) {
        if (img.classList.contains("wa-parallax-bg__img")) return;
        var src = img.getAttribute("src");
        var stored = img.getAttribute("data-src");
        if (visible) {
          if (!src && stored) {
            img.setAttribute("src", stored);
            img.removeAttribute("data-src");
          }
        } else if (src) {
          img.setAttribute("data-src", src);
          img.removeAttribute("src");
        }
      });
    });
  }

  var cmsHome = null;

  function applyRouteSections() {
    var path = normalizePath(window.location.pathname);
    var isHome = path === "/" || path === "/welcome";
    var isWho = path === "/who" || path === "/who-we-are";
    var isWhat = path === "/what" || path === "/what-we-do";
    var isContact = path === "/contact" || path === "/contact-us";
    var profileSlugs = ["love", "lehman", "boyd", "kingsber", "labrie", "wiggins"];
    var practiceSlugs = ["estateplanning", "estateprobatetrust"];
    var activeProfile = null;
    var activePractice = null;
    var i;

    for (i = 0; i < profileSlugs.length; i++) {
      if (path === "/" + profileSlugs[i]) {
        activeProfile = profileSlugs[i];
        break;
      }
    }
    for (i = 0; i < practiceSlugs.length; i++) {
      if (path === "/" + practiceSlugs[i]) {
        activePractice = practiceSlugs[i];
        break;
      }
    }

    document.querySelectorAll("[data-home-section]").forEach(function (el) {
      el.hidden = !isHome;
    });
    document.querySelectorAll("[data-who-section]").forEach(function (el) {
      el.hidden = !isWho;
    });
    document.querySelectorAll("[data-what-section]").forEach(function (el) {
      el.hidden = !isWhat;
    });
    document.querySelectorAll("[data-contact-section]").forEach(function (el) {
      el.hidden = !isContact;
    });
    document.querySelectorAll("[data-practice-section]").forEach(function (el) {
      el.hidden = el.getAttribute("data-practice-section") !== activePractice;
    });
    document.querySelectorAll("[data-profile-section]").forEach(function (el) {
      el.hidden = el.getAttribute("data-profile-section") !== activeProfile;
    });

    // The page's CMS content ({squarespace.main-content}) is printed once, in
    // .cms-main-content, because Squarespace's editor needs a single editable
    // region. On /contact that region holds the Form Block, so move it into
    // the contact card; on every other route, keep it in its original spot.
    var cmsMain = document.querySelector(".cms-main-content");
    if (cmsMain) {
      if (!cmsHome) {
        cmsHome = document.createComment("cms-main-content");
        cmsMain.parentNode.insertBefore(cmsHome, cmsMain);
      }
      var contactSlot = document.querySelector(".wa-contact-form-slot");
      if (isContact && contactSlot) {
        if (cmsMain.parentNode !== contactSlot) contactSlot.appendChild(cmsMain);
        cmsMain.hidden = false;
      } else {
        if (cmsMain.previousSibling !== cmsHome) {
          cmsHome.parentNode.insertBefore(cmsMain, cmsHome.nextSibling);
        }
        cmsMain.hidden = isHome || isWho || isWhat || isContact || !!activePractice || !!activeProfile;
      }
    }

    syncSectionMedia();
  }

  applyRouteSections();

  var modernHeader = document.querySelector(".wa-header");
  var modernToggle = document.querySelector(".wa-menu-btn");
  var modernNav = document.querySelector("#wa-nav");

  if (modernHeader && modernToggle && modernNav) {
    modernToggle.addEventListener("click", function () {
      var open = modernHeader.classList.toggle("is-open");
      modernToggle.setAttribute("aria-expanded", open ? "true" : "false");
      modernToggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
    modernNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        modernHeader.classList.remove("is-open");
        modernToggle.setAttribute("aria-expanded", "false");
        modernToggle.setAttribute("aria-label", "Open menu");
      });
    });
  }

  var parallaxBg = document.querySelector("[data-parallax-bg]");
  if (!parallaxBg && document.body.classList.contains("wa-body")) {
    parallaxBg = document.createElement("div");
    parallaxBg.className = "wa-parallax-bg";
    parallaxBg.setAttribute("data-parallax-bg", "");
    parallaxBg.setAttribute("aria-hidden", "true");
    var bgImg = document.createElement("img");
    bgImg.className = "wa-parallax-bg__img";
    bgImg.src = "assets/kingsbery-johnson/IMG_2427.jpeg";
    bgImg.alt = "";
    bgImg.width = 1600;
    bgImg.height = 1200;
    bgImg.setAttribute("fetchpriority", "high");
    bgImg.decoding = "async";
    parallaxBg.appendChild(bgImg);
    document.body.insertBefore(parallaxBg, document.body.firstChild);
  }

  if (parallaxBg && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    var ticking = false;
    var scrollEndTimer = null;
    function updateParallax() {
      var scrollY = window.scrollY || window.pageYOffset;
      var y = (scrollY * 0.07).toFixed(2);
      parallaxBg.style.transform = "translate3d(0, " + y + "px, 0)";
      ticking = false;
    }
    function onScroll() {
      parallaxBg.classList.add("is-scrolling");
      if (scrollEndTimer) window.clearTimeout(scrollEndTimer);
      scrollEndTimer = window.setTimeout(function () {
        parallaxBg.classList.remove("is-scrolling");
      }, 120);
      if (!ticking) {
        window.requestAnimationFrame(updateParallax);
        ticking = true;
      }
    }
    window.addEventListener("scroll", onScroll, { passive: true });
    updateParallax();
  }

  window.addEventListener("popstate", applyRouteSections);
})();

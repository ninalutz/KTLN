// KTLN Consulting — small progressive enhancements for the static site.
(function () {
  document.documentElement.classList.add("js");

  // Pink callout: draw the vine line art when it scrolls into view.
  var callouts = document.querySelectorAll(".callout");
  if ("IntersectionObserver" in window) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.35 });
    callouts.forEach(function (el) { observer.observe(el); });
  } else {
    callouts.forEach(function (el) { el.classList.add("is-visible"); });
  }

  // Sticky header: add a soft shadow once the page has scrolled.
  var header = document.querySelector(".site-header");
  if (header) {
    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  // Mobile navigation toggle
  var menuButton = document.querySelector(".menu-button");
  var nav = document.querySelector(".site-header nav");
  if (menuButton && nav) {
    var setMenu = function (open) {
      nav.classList.toggle("open", open);
      document.body.classList.toggle("menu-open", open);
      menuButton.setAttribute("aria-expanded", String(open));
    };
    menuButton.addEventListener("click", function () {
      setMenu(!nav.classList.contains("open"));
    });
    nav.addEventListener("click", function (event) {
      if (event.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape") setMenu(false);
    });
  }

  // Intro animation: play once per browser session, then remove it from the page.
  var intro = document.querySelector(".intro");
  if (intro) {
    try { sessionStorage.setItem("ktln-intro-seen", "1"); } catch (e) {}
    window.setTimeout(function () { intro.remove(); }, 2600);
  }

  // Footer year
  document.querySelectorAll("[data-year]").forEach(function (el) {
    el.textContent = new Date().getFullYear();
  });

  // Contact form: sent to info@ktln.org through FormSubmit (https://formsubmit.co).
  // Without JavaScript, the form still posts to FormSubmit directly.
  var form = document.querySelector(".contact-form");
  var success = document.querySelector(".form-success");
  if (form && success) {
    var submitButton = form.querySelector('button[type="submit"]');
    var submitLabel = submitButton.firstChild.textContent;
    var errorBox = form.querySelector(".form-error");
    var endpoint = form.action.replace("formsubmit.co/", "formsubmit.co/ajax/");

    form.addEventListener("submit", function (event) {
      event.preventDefault();
      if (errorBox) errorBox.hidden = true;

      var data = new FormData(form);
      if (data.get("_honey")) return; // bot filled the hidden field

      var name = (data.get("name") || "").toString().trim();
      var org = (data.get("organization") || "").toString().trim();
      data.set("_subject", "New inquiry from " + name + (org ? " (" + org + ")" : "") + " via ktln.org");
      data.set("_replyto", (data.get("email") || "").toString().trim());

      submitButton.disabled = true;
      submitButton.firstChild.textContent = "Sending… ";

      fetch(endpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data
      })
        .then(function (response) {
          return response.json().catch(function () { return {}; }).then(function (body) {
            if (!response.ok || String(body.success) === "false") {
              throw new Error(body.message || "Request failed");
            }
          });
        })
        .then(function () {
          form.reset();
          form.hidden = true;
          success.hidden = false;
          success.focus();
        })
        .catch(function () {
          if (errorBox) errorBox.hidden = false;
        })
        .then(function () {
          submitButton.disabled = false;
          submitButton.firstChild.textContent = submitLabel;
        });
    });

    var again = success.querySelector(".text-button");
    if (again) {
      again.addEventListener("click", function () {
        success.hidden = true;
        form.hidden = false;
        form.querySelector('input[name="name"]').focus();
      });
    }
  }
})();

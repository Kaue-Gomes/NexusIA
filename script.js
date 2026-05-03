(function () {
    "use strict";

    var nav = document.getElementById("navbar");
    var navToggle = document.getElementById("navToggle");
    var navMenu = document.getElementById("navMenu");
    var headerOffset = 64;

    function closeNav() {
        if (!nav || !navToggle) return;
        nav.classList.remove("nav--open");
        navToggle.setAttribute("aria-expanded", "false");
        document.body.style.overflow = "";
    }

    function openNav() {
        if (!nav || !navToggle) return;
        nav.classList.add("nav--open");
        navToggle.setAttribute("aria-expanded", "true");
        document.body.style.overflow = "hidden";
    }

    if (navToggle && navMenu && nav) {
        navToggle.addEventListener("click", function (e) {
            e.stopPropagation();
            if (nav.classList.contains("nav--open")) closeNav();
            else openNav();
        });

        navMenu.querySelectorAll("a").forEach(function (a) {
            a.addEventListener("click", closeNav);
        });

        document.addEventListener("click", function (e) {
            if (
                nav.classList.contains("nav--open") &&
                !navToggle.contains(e.target) &&
                !navMenu.contains(e.target)
            ) {
                closeNav();
            }
        });
    }

    window.addEventListener("scroll", function () {
        if (!nav) return;
        if (window.scrollY > 8) nav.classList.add("nav--scrolled");
        else nav.classList.remove("nav--scrolled");
    });

    document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
        anchor.addEventListener("click", function (e) {
            var id = this.getAttribute("href");
            if (!id || id === "#") return;
            var el = document.querySelector(id);
            if (!el) return;
            e.preventDefault();
            var y = el.getBoundingClientRect().top + window.scrollY - headerOffset;
            window.scrollTo({ top: y, behavior: "smooth" });
        });
    });

    /* Reveal on scroll */
    if ("IntersectionObserver" in window) {
        var revealEls = document.querySelectorAll(".reveal");
        var revObs = new IntersectionObserver(
            function (entries) {
                entries.forEach(function (entry) {
                    if (entry.isIntersecting) {
                        entry.target.classList.add("is-visible");
                        revObs.unobserve(entry.target);
                    }
                });
            },
            { root: null, rootMargin: "0px 0px -40px 0px", threshold: 0.08 }
        );
        revealEls.forEach(function (el) {
            revObs.observe(el);
        });
    } else {
        document.querySelectorAll(".reveal").forEach(function (el) {
            el.classList.add("is-visible");
        });
    }

    /* Theme */
    var themeBtn = document.getElementById("themeToggle");
    if (themeBtn) {
        var moon = '<i class="fa-solid fa-moon" aria-hidden="true"></i>';
        var sun = '<i class="fa-solid fa-sun" aria-hidden="true"></i>';

        function setIcon(isLight) {
            themeBtn.innerHTML = isLight ? sun : moon;
        }

        if (localStorage.getItem("nexus-theme") === "light") {
            document.documentElement.setAttribute("data-theme", "light");
            setIcon(true);
        }

        themeBtn.addEventListener("click", function () {
            var light = document.documentElement.getAttribute("data-theme") === "light";
            if (light) {
                document.documentElement.removeAttribute("data-theme");
                localStorage.setItem("nexus-theme", "dark");
                setIcon(false);
            } else {
                document.documentElement.setAttribute("data-theme", "light");
                localStorage.setItem("nexus-theme", "light");
                setIcon(true);
            }
        });
    }

    /* Newsletter */
    var form = document.getElementById("newsletter-form");
    function validEmail(v) {
        return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);
    }

    if (form) {
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            var input = form.querySelector('input[type="email"]');
            var email = input.value.trim();
            var errEl = form.querySelector(".error-message");
            var okEl = form.querySelector(".success-message");
            if (errEl) errEl.remove();
            if (okEl) okEl.remove();

            if (!validEmail(email)) {
                input.classList.add("error");
                var p = document.createElement("p");
                p.className = "error-message";
                p.textContent = "Informe um e-mail corporativo válido.";
                form.appendChild(p);
            } else {
                input.classList.remove("error");
                var s = document.createElement("p");
                s.className = "success-message";
                s.textContent = "Inscrição registrada. Obrigado.";
                form.appendChild(s);
                input.value = "";
                setTimeout(function () {
                    s.remove();
                }, 4000);
            }
        });
    }
})();

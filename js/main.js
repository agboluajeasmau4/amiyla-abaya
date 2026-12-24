
/* =========================================
   AMIYLA ABAYA
   MAIN INTERACTION ENGINE
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;


    /* =====================================
       1. CURRENT YEAR
    ===================================== */

    const yearElement = document.getElementById("current-year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =====================================
       2. MOBILE NAVIGATION
    ===================================== */

    const mobileMenu = document.querySelector(".mobile-menu");

    document.addEventListener("click", (event) => {

        if (!mobileMenu) return;

        if (!mobileMenu.contains(event.target)) {
            mobileMenu.removeAttribute("open");
        }

    });


    /* =====================================
       3. 3D HERO INTERACTION
    ===================================== */

    const hero = document.querySelector(".hero-section");
    const heroFrame = document.querySelector(".hero-image-frame");

    if (hero && heroFrame && !prefersReducedMotion) {

        const maxRotation = 5;

        hero.addEventListener("pointermove", (event) => {

            if (event.pointerType !== "mouse") return;

            const rect = hero.getBoundingClientRect();

            const x = event.clientX - rect.left;
            const y = event.clientY - rect.top;

            const centerX = rect.width / 2;
            const centerY = rect.height / 2;

            const rotateY =
                ((x - centerX) / centerX) * maxRotation;

            const rotateX =
                ((centerY - y) / centerY) * maxRotation;

            heroFrame.style.setProperty(
                "--hero-rotate-x",
                `${rotateX}deg`
            );

            heroFrame.style.setProperty(
                "--hero-rotate-y",
                `${rotateY}deg`
            );

            heroFrame.style.setProperty(
                "--hero-scroll-scale",
                "1.015"
            );

        });


        hero.addEventListener("pointerleave", () => {

            heroFrame.style.setProperty(
                "--hero-rotate-x",
                "0deg"
            );

            heroFrame.style.setProperty(
                "--hero-rotate-y",
                "-5deg"
            );

            heroFrame.style.setProperty(
                "--hero-scroll-scale",
                "1"
            );

        });

    }


    /* =====================================
       4. IMAGE HOVER DEPTH
    ===================================== */

    if (!prefersReducedMotion) {

        const collectionCards = document.querySelectorAll(
            ".collection-card"
        );

        collectionCards.forEach((card) => {

            const image = card.querySelector("img");

            if (!image) return;

            card.addEventListener("pointerenter", () => {

                image.style.transform = "scale(1.07)";

            });

            card.addEventListener("pointerleave", () => {

                image.style.transform = "";

            });

        });

    }


    console.log("AMIYLA interaction engine initialized.");

});

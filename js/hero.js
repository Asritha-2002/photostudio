// =============================================
// HERO SECTION FUNCTIONALITY
// =============================================

function initHero() {

    // -----------------------------------------
    // Generate Floating Particles
    // -----------------------------------------

    const container = document.getElementById("particlesContainer");

    if (!container) return;

    for (let i = 0; i < 50; i++) {

        const particle = document.createElement("div");

        const size = Math.random() * 8 + 3;
        const left = Math.random() * 100;
        const duration = Math.random() * 15 + 10;
        const delay = Math.random() * 10;

        particle.className = "hero-particle";

        particle.style.width = `${size}px`;
        particle.style.height = `${size}px`;
        particle.style.left = `${left}%`;
        particle.style.animationDuration = `${duration}s`;
        particle.style.animationDelay = `${delay}s`;

        container.appendChild(particle);
    }

    // -----------------------------------------
    // Smooth Scroll
    // -----------------------------------------

    const heroLinks = document.querySelectorAll(
        '#hero a[href^="#"]'
    );

    heroLinks.forEach(link => {

        link.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            const target = document.querySelector(targetId);

            if (!target) return;

            e.preventDefault();

            target.scrollIntoView({
                behavior: "smooth"
            });

        });

    });

    // -----------------------------------------
    // Fade In Hero Content
    // -----------------------------------------

    const heroContent = document.querySelector("#hero .max-w-7xl");

    if (heroContent) {

        heroContent.style.opacity = "0";
        heroContent.style.transform = "translateY(30px)";

        setTimeout(() => {

            heroContent.style.transition =
                "all 1s ease";

            heroContent.style.opacity = "1";

            heroContent.style.transform =
                "translateY(0)";

        }, 200);

    }
}
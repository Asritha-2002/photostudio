function initWhyChooseUs() {

    const particlesContainer =
        document.getElementById("whyParticles");

    if(!particlesContainer) return;

    for(let i = 0; i < 60; i++){

        const particle =
            document.createElement("div");

        particle.classList.add("why-particle");

        particle.style.left =
            `${Math.random() * 100}%`;

        particle.style.width =
            `${4 + Math.random() * 6}px`;

        particle.style.height =
            particle.style.width;

        particle.style.animationDuration =
            `${10 + Math.random() * 10}s`;

        particle.style.animationDelay =
            `${Math.random() * 8}s`;

        particlesContainer.appendChild(
            particle
        );
    }

    if(window.lucide){
        lucide.createIcons();
    }
}

document.addEventListener(
    "DOMContentLoaded",
    initWhyChooseUs
);
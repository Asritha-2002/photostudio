function initializePortfolio() {

    const filters =
        document.querySelectorAll(".filter-btn");

    const items =
        document.querySelectorAll(".portfolio-item");

    // Tracks whichever items are currently visible under the active filter,
    // plus where we are within that set -- this is what prev/next step through.
    let visibleItems = Array.from(items);
    let currentIndex = 0;

    filters.forEach(btn => {

        btn.addEventListener("click", () => {

            filters.forEach(f =>
                f.classList.remove("active"));

            btn.classList.add("active");

            const category =
                btn.dataset.filter;

            items.forEach(item => {

                if (
                    category === "All" ||
                    item.dataset.category === category
                ) {
                    item.style.display = "block";
                }
                else {
                    item.style.display = "none";
                }

            });

            visibleItems = Array.from(items).filter(item =>
                category === "All" || item.dataset.category === category
            );

        });

    });

    const lightbox =
        document.getElementById(
            "portfolioLightbox"
        );

    const lightboxImg =
        document.getElementById(
            "lightboxImage"
        );

    const lightboxLabel =
        document.getElementById(
            "lightboxLabel"
        );

    const lightboxCat =
        document.getElementById(
            "lightboxCat"
        );

    const lightboxCounter =
        document.getElementById(
            "lightboxCounter"
        );

    function openLightboxAt(index) {

        if (visibleItems.length === 0) return;

        currentIndex =
            (index + visibleItems.length) % visibleItems.length;

        const item = visibleItems[currentIndex];

        lightboxImg.src =
            item.querySelector("img").src;

        if (lightboxLabel) lightboxLabel.textContent = item.dataset.label || "";
        if (lightboxCat) lightboxCat.textContent = item.dataset.cat || "";
        if (lightboxCounter) {
            lightboxCounter.textContent =
                (currentIndex + 1) + " / " + visibleItems.length;
        }

        lightbox.classList.add("active");

    }

    items.forEach(item => {

        item.addEventListener("click", () => {

            const index = visibleItems.indexOf(item);

            if (index !== -1) {
                openLightboxAt(index);
            }

        });

    });

    document
        .getElementById("closeLightbox")
        .addEventListener("click", () => {

            lightbox.classList.remove(
                "active"
            );

        });

    document
        .getElementById("lightboxNext")
        .addEventListener("click", () => {

            openLightboxAt(currentIndex + 1);

        });

    document
        .getElementById("lightboxPrev")
        .addEventListener("click", () => {

            openLightboxAt(currentIndex - 1);

        });

    document.addEventListener("keydown", (e) => {

        if (!lightbox.classList.contains("active")) return;

        if (e.key === "Escape") {
            lightbox.classList.remove("active");
        }
        if (e.key === "ArrowRight") {
            openLightboxAt(currentIndex + 1);
        }
        if (e.key === "ArrowLeft") {
            openLightboxAt(currentIndex - 1);
        }

    });

}

initializePortfolio();
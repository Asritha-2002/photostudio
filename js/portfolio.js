function initializePortfolio() {

    const filters =
        document.querySelectorAll(".filter-btn");

    const items =
        document.querySelectorAll(".portfolio-item");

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

    items.forEach(item => {

        item.addEventListener("click", () => {

            lightbox.classList.add("active");

            lightboxImg.src =
                item.querySelector("img").src;

        });

    });

    document
        .getElementById("closeLightbox")
        .addEventListener("click", () => {

            lightbox.classList.remove(
                "active"
            );

        });
}
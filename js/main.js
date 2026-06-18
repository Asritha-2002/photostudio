lucide.createIcons();

const navbar = document.getElementById("mainNavbar");
const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");
const menuIcon = document.getElementById("menuIcon");

let isOpen = false;

/* Mobile Menu */

menuBtn.addEventListener("click", () => {


isOpen = !isOpen;

mobileMenu.classList.toggle("hidden");

menuIcon.setAttribute(
    "data-lucide",
    isOpen ? "x" : "menu"
);

lucide.createIcons();


});

/* Navbar Scroll Effect */

window.addEventListener("scroll", () => {


if (window.scrollY > 80) {

    navbar.classList.add(
        "bg-white/95",
        "backdrop-blur-xl",
        "border-b",
        "border-blue-100"
    );

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("text-white/80");
        link.classList.add("text-slate-600");
    });

    document.getElementById("logoText").className =
        "font-heading text-xl font-bold tracking-tight text-slate-800";

    document.getElementById("logoDot").className =
        "font-heading text-2xl font-bold text-blue-600";

    document.getElementById("logoSub").className =
        "text-[9px] uppercase tracking-[0.25em] -mt-1 text-slate-400";

} else {

    navbar.classList.remove(
        "bg-white/95",
        "backdrop-blur-xl",
        "border-b",
        "border-blue-100"
    );

    document.querySelectorAll(".nav-link").forEach(link => {
        link.classList.remove("text-slate-600");
        link.classList.add("text-white/80");
    });

    document.getElementById("logoText").className =
        "font-heading text-xl font-bold tracking-tight text-white";

    document.getElementById("logoDot").className =
        "font-heading text-2xl font-bold text-blue-300";

    document.getElementById("logoSub").className =
        "text-[9px] uppercase tracking-[0.25em] -mt-1 text-white/50";
}


});

/* Smooth Scroll */

document.querySelectorAll('a[href^="#"]').forEach(link => {


link.addEventListener("click", function (e) {

    const target = document.querySelector(this.getAttribute("href"));

    if (!target) return;

    e.preventDefault();

    target.scrollIntoView({
        behavior: "smooth"
    });

    mobileMenu.classList.add("hidden");

    isOpen = false;
});


});

function initTestimonials() {

  const testimonials = [
    {
      name: "Priya & Arjun Mehta",
      role: "Wedding — Delhi",
      image: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200",
      text: "LensFlow captured our wedding with such grace and artistry.",
      rating: 5,
    },
    {
      name: "Sarah Thompson",
      role: "Corporate Event — New York",
      image: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=200",
      text: "Absolutely professional! Stunning images delivered on time.",
      rating: 5,
    },
    {
      name: "Michael Chen",
      role: "Pre-Wedding — Bali",
      image: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=200",
      text: "Our pre-wedding shoot was a dream come true.",
      rating: 5,
    }
  ];

  let index = 0;

  const textEl = document.getElementById("testimonialText");
  const nameEl = document.getElementById("testimonialName");
  const roleEl = document.getElementById("testimonialRole");
  const imgEl = document.getElementById("testimonialImg");
  const starsEl = document.getElementById("stars");
  const card = document.getElementById("testimonialCard");
  const dotsContainer = document.getElementById("dots");

  // 🚨 safety check (VERY IMPORTANT)
  if (!textEl || !card) {
    console.log("Testimonials DOM not loaded");
    return;
  }

  function renderStars(rating) {
  starsEl.innerHTML = "";

  for (let i = 0; i < rating; i++) {
    const star = document.createElement("span");
    star.textContent = "★";
    starsEl.appendChild(star);
  }
}

  function updateDots() {
    dotsContainer.innerHTML = "";

    testimonials.forEach((_, i) => {
      const dot = document.createElement("div");
      dot.classList.add("dot");

      if (i === index) dot.classList.add("active");

      dot.addEventListener("click", () => {
        index = i;
        updateTestimonial();
      });

      dotsContainer.appendChild(dot);
    });
  }

  function updateTestimonial() {

    card.classList.remove("show");

    setTimeout(() => {

      const t = testimonials[index];

      textEl.textContent = t.text;
      nameEl.textContent = t.name;
      roleEl.textContent = t.role;
      imgEl.src = t.image;

      renderStars(t.rating);
      updateDots();

      card.classList.add("show");

    }, 200);
  }

  // next
  const nextBtn = document.getElementById("nextBtn");
  const prevBtn = document.getElementById("prevBtn");

  if (nextBtn) {
    nextBtn.addEventListener("click", () => {
      index = (index + 1) % testimonials.length;
      updateTestimonial();
    });
  }

  if (prevBtn) {
    prevBtn.addEventListener("click", () => {
      index = (index - 1 + testimonials.length) % testimonials.length;
      updateTestimonial();
    });
  }

  // auto slide
  setInterval(() => {
    index = (index + 1) % testimonials.length;
    updateTestimonial();
  }, 6000);

  // init
  updateTestimonial();
}
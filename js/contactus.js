function initContact() {
  const form = document.getElementById("contactForm");
  const successBox = document.getElementById("successMessage");
  const submitBtn = document.getElementById("submitBtn");
  const btnText = document.getElementById("btnText");
  const btnLoader = document.getElementById("btnLoader");

  const WHATSAPP_NUMBER = "916305531544";

  function buildWhatsAppMessage() {
    const fullName = document.getElementById("fullName").value.trim();
    const email = document.getElementById("email").value.trim();
    const phone = document.getElementById("phone").value.trim();
    const serviceSelect = document.getElementById("service");
    const service = serviceSelect.options[serviceSelect.selectedIndex]?.text || "";
    const eventDate = document.getElementById("eventDate").value;
    const message = document.getElementById("message").value.trim();

    const formattedDate = eventDate
      ? new Date(eventDate).toLocaleDateString("en-IN", {
          day: "numeric",
          month: "long",
          year: "numeric",
        })
      : "Not specified";

    return [
      "*New Inquiry — LensFlow Studio*",
      "",
      `*Name:* ${fullName}`,
      `*Email:* ${email}`,
      `*Phone:* ${phone || "Not provided"}`,
      `*Service:* ${service}`,
      `*Event Date:* ${formattedDate}`,
      "",
      "*Vision/Details:*",
      message,
    ].join("\n");
  }

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const text = buildWhatsAppMessage();
    const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(text)}`;

    // Must run synchronously, in direct response to the click,
    // or the browser's popup blocker silently kills it.
    window.open(whatsappUrl, "_blank");

    submitBtn.disabled = true;
    btnText.classList.add("hidden-form");
    btnLoader.classList.remove("hidden-form");

    setTimeout(() => {
      form.classList.add("hidden-form");
      successBox.classList.remove("hidden-form");

      submitBtn.disabled = false;
      btnText.classList.remove("hidden-form");
      btnLoader.classList.add("hidden-form");

      form.reset();
    }, 1200);
  });

  window.resetContactForm = function () {
    successBox.classList.add("hidden-form");
    form.classList.remove("hidden-form");
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.15 }
  );

  document
    .querySelectorAll(
      ".fade-up, .fade-left, .fade-right, .info-card, .studio-image, .contact-form"
    )
    .forEach((el) => observer.observe(el));
}
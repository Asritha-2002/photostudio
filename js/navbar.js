/* ===================================================
   navbar.js  —  Injects navbar.html into #navbar-container
   Usage: <script src="components/navbar.js"></script>
=================================================== */

(async function loadNavbar() {
  const container = document.getElementById("navbar-container");
  if (!container) return;

  try {
    const res  = await fetch("sections/navbar.html");
    const html = await res.text();
    container.innerHTML = html;

    // Re-run any inline scripts injected via innerHTML
    container.querySelectorAll("script").forEach(oldScript => {
      const newScript = document.createElement("script");
      newScript.textContent = oldScript.textContent;
      document.body.appendChild(newScript);
      oldScript.remove();
    });
  } catch (err) {
    console.error("Failed to load navbar:", err);
  }
})();
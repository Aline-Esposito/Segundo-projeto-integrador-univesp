document.addEventListener("DOMContentLoaded", () => {
  // Menu responsivo
  const menuToggle = document.getElementById("menu-toggle");
  const menuMobile = document.getElementById("menu-mobile");
  const menuDesktop = document.getElementById("menu-desktop");

  menuToggle.addEventListener("click", () => {
    const isOpen = !menuMobile.classList.contains("hidden");
    menuMobile.classList.toggle("hidden", isOpen);
    menuToggle.setAttribute("aria-expanded", !isOpen);
  });

  function handleResize() {
    if (window.innerWidth <= 900) {
      menuDesktop.classList.add("hidden");
    } else {
      menuDesktop.classList.remove("hidden");
      menuMobile.classList.add("hidden");
    }
  }

  window.addEventListener("resize", handleResize);
  handleResize();
});

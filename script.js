const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".nav-links");

// Mobile navigation: open/close the menu and keep its accessibility state in sync.
menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  navigation.classList.toggle("open", !isOpen);
});

// Close the mobile menu after a navigation link is selected.
navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
  });
});

// Close the menu when the user clicks outside the header.
document.addEventListener("click", (event) => {
  if (!event.target.closest(".site-header")) {
    menuButton.setAttribute("aria-expanded", "false");
    navigation.classList.remove("open");
  }
});

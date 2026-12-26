const dropdownBtn = document.querySelector(".dropdown-btn");
const dropdownMenu = document.querySelector(".dropdown-menu");

dropdownBtn.addEventListener("click", (event) => {
  event.stopPropagation(); // Stops the click from immediately triggering the window listener below
  dropdownMenu.classList.toggle("show");
});

// Close the menu if the user clicks or taps anywhere else on the page
window.addEventListener("click", () => {
  dropdownMenu.classList.remove("show");
});
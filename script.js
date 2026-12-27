"use strict";

const filterButtons = document.querySelectorAll(".filter-button");
const serviceCards = document.querySelectorAll(".service-card");
const filterStatus = document.querySelector("#filter-status");

function showServices(category, activeButton) {
  let visibleCount = 0;

  serviceCards.forEach((card) => {
    const matches = category === "all" || card.dataset.category === category;
    card.hidden = !matches;
    if (matches) visibleCount += 1;
  });

  filterButtons.forEach((button) => {
    const isActive = button === activeButton;
    button.classList.toggle("is-active", isActive);
    button.setAttribute("aria-pressed", String(isActive));
  });

  const categoryName = category === "all"
    ? "all"
    : category.charAt(0).toUpperCase() + category.slice(1);
  filterStatus.textContent = `Showing ${visibleCount} ${categoryName} service${visibleCount === 1 ? "" : "s"}.`;
}

filterButtons.forEach((button) => {
  button.addEventListener("click", () => showServices(button.dataset.filter, button));
});

"use strict";

const navigationToggle = document.querySelector(".nav-toggle");
const navigationMenu = document.querySelector("#primary-navigation");
const currentYear = document.querySelector("#current-year");

function closeNavigation() {
  if (!navigationToggle || !navigationMenu) {
    return;
  }

  navigationToggle.setAttribute("aria-expanded", "false");
  navigationToggle.setAttribute("aria-label", "Open navigation");
  navigationMenu.classList.remove("is-open");
}

if (navigationToggle && navigationMenu) {
  navigationToggle.addEventListener("click", () => {
    const isExpanded = navigationToggle.getAttribute("aria-expanded") === "true";
    navigationToggle.setAttribute("aria-expanded", String(!isExpanded));
    navigationToggle.setAttribute(
      "aria-label",
      isExpanded ? "Open navigation" : "Close navigation",
    );
    navigationMenu.classList.toggle("is-open", !isExpanded);
  });

  navigationMenu.addEventListener("click", (event) => {
    if (event.target instanceof Element && event.target.closest("a")) {
      closeNavigation();
    }
  });

  document.addEventListener("dragstart", (event) => {
    if (event.target instanceof Element && event.target.closest("img, video")) {
      event.preventDefault();
    }
  });

  document.addEventListener("contextmenu", (event) => {
    event.preventDefault();
  });

  document.addEventListener("keydown", (event) => {
    if (
      event.key === "Escape" &&
      navigationToggle.getAttribute("aria-expanded") === "true"
    ) {
      closeNavigation();
      navigationToggle.focus();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.ctrlKey || event.metaKey) {
      if (event.key === "+" || event.key === "-" || event.key === "_" || event.key === "=" || event.key === "0") {
        event.preventDefault();
      }
    }
  }, { passive: false });

  document.addEventListener("wheel", (event) => {
    if (event.ctrlKey || event.metaKey) {
      event.preventDefault();
    }
  }, { passive: false });

  window.addEventListener("resize", () => {
    if (window.innerWidth > 680) {
      closeNavigation();
    }
  });
}

if (currentYear) {
  currentYear.textContent = String(new Date().getFullYear());
}

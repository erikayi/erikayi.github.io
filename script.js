"use strict";

const navigationToggle = document.querySelector(".nav-toggle");
const navigationMenu = document.querySelector("#primary-navigation");
const currentYear = document.querySelector("#current-year");
const midjourneySection = document.querySelector("#midjourney");
const midjourneyDialog = document.querySelector(".midjourney-dialog");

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

if (
  midjourneySection &&
  midjourneyDialog instanceof HTMLDialogElement
) {
  const dialogImage = midjourneyDialog.querySelector(".midjourney-dialog-image");
  const dialogTitle = midjourneyDialog.querySelector("#midjourney-dialog-title");
  const dialogDescription = midjourneyDialog.querySelector(
    ".midjourney-dialog-description",
  );
  const dialogInsight = midjourneyDialog.querySelector(".midjourney-dialog-insight");
  const dialogInsightText = midjourneyDialog.querySelector(
    ".midjourney-dialog-insight-text",
  );
  const closeButton = midjourneyDialog.querySelector(".midjourney-dialog-close");
  const artworkImages = midjourneySection.querySelectorAll(".project-grid img");
  let lastArtworkTrigger = null;

  function openArtworkDetails(image) {
    if (
      !dialogImage ||
      !dialogTitle ||
      !dialogDescription ||
      !dialogInsight ||
      !dialogInsightText
    ) {
      return;
    }

    const title = image.dataset.title || "Artwork details";
    const description = image.dataset.description || image.alt;
    const insight = image.dataset.insight || "";
    lastArtworkTrigger = image;
    dialogImage.src = image.currentSrc || image.src;
    dialogImage.alt = description;
    dialogTitle.textContent = title;
    dialogDescription.textContent = description;
    dialogInsightText.textContent = insight;
    dialogInsight.hidden = !insight || image.hasAttribute("data-insight-draft");
    midjourneyDialog.showModal();
  }

  artworkImages.forEach((image) => {
    const title = image.dataset.title || "Artwork details";
    const description = image.dataset.description || image.alt;
    image.alt = description;
    image.tabIndex = 0;
    image.setAttribute("role", "button");
    image.setAttribute("aria-haspopup", "dialog");
    image.setAttribute("aria-label", `View artwork details: ${title}`);
  });

  midjourneySection.addEventListener("click", (event) => {
    if (event.target instanceof HTMLImageElement && event.target.closest(".project-grid")) {
      openArtworkDetails(event.target);
    }
  });

  midjourneySection.addEventListener("keydown", (event) => {
    if (
      event.target instanceof HTMLImageElement &&
      event.target.closest(".project-grid") &&
      (event.key === "Enter" || event.key === " ")
    ) {
      event.preventDefault();
      openArtworkDetails(event.target);
    }
  });

  closeButton?.addEventListener("click", () => midjourneyDialog.close());

  midjourneyDialog.addEventListener("keydown", (event) => {
    if (event.key === "Escape") {
      event.preventDefault();
      midjourneyDialog.close();
    }
  });

  midjourneyDialog.addEventListener("click", (event) => {
    if (event.target === midjourneyDialog) {
      midjourneyDialog.close();
    }
  });

  midjourneyDialog.addEventListener("close", () => {
    lastArtworkTrigger?.focus();
  });
}

// js/components.js

/**
 * Loads a component HTML file and injects it into a specific placeholder element.
 * @param {string} componentPath - Path to the HTML component file (e.g., 'components/header.html')
 * @param {string} placeholderId - ID of the element to inject the component into.
 * @returns {Promise} A promise that resolves when the component is loaded.
 */
async function loadComponent(componentPath, placeholderId) {
  try {
    const response = await fetch(componentPath);
    if (!response.ok) throw new Error(`Failed to load ${componentPath}`);
    const html = await response.text();
    const placeholder = document.getElementById(placeholderId);
    if (placeholder) {
      placeholder.outerHTML = html;
    }
  } catch (error) {
    console.error("Error loading component:", error);
  }
}

/**
 * Initializes all global components (Header, Footer).
 * Once components are loaded, we re-trigger any necessary animations or listeners
 * (like magnetic nav items or particles) that depend on these elements existing in the DOM.
 */
async function loadAllComponents() {
  const promises = [];

  if (document.getElementById("header-placeholder")) {
    promises.push(
      loadComponent("components/header.html", "header-placeholder")
    );
  }

  if (document.getElementById("footer-placeholder")) {
    promises.push(
      loadComponent("components/footer.html", "footer-placeholder")
    );
  }

  // Wait for all fetches to finish before re-initializing scripts mapped to them.
  await Promise.all(promises);

  // After DOM injection, dispatch a custom event so main.js/animations.js know
  // it's safe to target header/footer elements
  document.dispatchEvent(new Event("ComponentsLoaded"));
}

document.addEventListener("DOMContentLoaded", loadAllComponents);

/**
 * js/transitions.js
 * Handles smooth fade-in and fade-out animations for page navigation
 * to simulate a Single Page Application (SPA) feel.
 */

document.addEventListener("DOMContentLoaded", () => {
  // Reveal page on load
  gsap.fromTo(
    "body",
    { opacity: 0 },
    { opacity: 1, duration: 0.8, ease: "power2.inOut" }
  );

  // Attach listener to all internal links
  const setupTransitionLinks = () => {
    const links = document.querySelectorAll("a[href]");
    links.forEach((link) => {
      const url = link.getAttribute("href");
      // Check if link is an internal HTML page navigation
      if (
        url &&
        !url.startsWith("http") &&
        !url.startsWith("#") &&
        !link.hasAttribute("target")
      ) {
        link.addEventListener("click", (e) => {
          e.preventDefault();
          // Fade out the current page
          gsap.to("body", {
            opacity: 0,
            duration: 0.6,
            ease: "power2.inOut",
            onComplete: () => {
              window.location.href = url;
            },
          });
        });
      }
    });
  };

  // Setup initial links immediately
  setupTransitionLinks();

  // Re-setup if dynamic components (like header/footer) load extra links
  document.addEventListener("ComponentsLoaded", () => {
    setupTransitionLinks();
  });
});

document.addEventListener("ComponentsLoaded", () => {
  // 1. Initialize Splitting.js for Text Splits
  if (typeof Splitting !== "undefined") {
    Splitting();
  }

  // Register ScrollTrigger if available
  if (typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined") {
    gsap.registerPlugin(ScrollTrigger);

    // --- Hero Animations ---
    const heroTimeline = gsap.timeline({ defaults: { ease: "power3.out" } });

    // Split text reveal on load
    heroTimeline
      .from(".title-display .char", {
        y: 80,
        opacity: 0,
        scale: 0.9,
        duration: 1.2,
        stagger: 0.04,
        ease: "power4.out",
        delay: 0.2,
      })
      .fromTo(
        ".availability-badge",
        { opacity: 0, scale: 0.9, filter: "blur(4px)" },
        { opacity: 1, scale: 1, filter: "blur(0px)", duration: 1 },
        "-=0.8"
      )
      .fromTo(
        ".nav-container",
        { y: -30, opacity: 0, filter: "blur(8px)" },
        { y: 0, opacity: 1, filter: "blur(0px)", duration: 1 },
        "-=1"
      );

    // --- Projects Array Stagger Reveal ---
    const projectCards = document.querySelectorAll(".project-card");

    if (projectCards.length > 0) {
      gsap.fromTo(
        projectCards,
        { y: 100, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.8,
          stagger: 0.2,
          ease: "power2.out",
          scrollTrigger: {
            trigger: ".projects-grid",
            start: "top 80%",
            // toggleActions: "play none none reverse" // optional
          },
        }
      );
    }

    // --- About Text Blur Reveal ---
    // Splits words to individually unblur them
    const aboutText = document.querySelector(".blur-reveal-text");
    if (aboutText) {
      // Manual simple split by words if Splitting.js didn't hit it
      const words = aboutText.innerText.split(" ");
      aboutText.innerHTML = "";
      words.forEach((word) => {
        const span = document.createElement("span");
        span.className = "word";
        span.innerText = word + " ";
        aboutText.appendChild(span);
      });

      gsap.to(".blur-reveal-text .word", {
        filter: "blur(0px)",
        opacity: 1,
        stagger: 0.05,
        duration: 0.8,
        ease: "power2.out",
        scrollTrigger: {
          trigger: ".about-section",
          start: "top 60%",
        },
      });
    }

    // Profile Photo & Skills Reveal
    gsap.fromTo(
      ".profile-photo-container",
      { y: 50, opacity: 0, scale: 0.95 },
      {
        y: 0,
        opacity: 1,
        scale: 1,
        duration: 1,
        ease: "power3.out",
        scrollTrigger: { trigger: ".about-section", start: "top 60%" },
      }
    );

    gsap.fromTo(
      ".skills-list li",
      { y: 30, opacity: 0 },
      {
        y: 0,
        opacity: 1,
        duration: 0.6,
        stagger: 0.1,
        ease: "back.out(1.7)",
        scrollTrigger: { trigger: ".skills-section", start: "top 80%" },
      }
    );
  }
});

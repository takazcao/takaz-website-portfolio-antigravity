document.addEventListener("ComponentsLoaded", () => {
  const cursorDot = document.querySelector(".cursor-dot");
  const cursorOutline = document.querySelector(".cursor-outline");

  // Check if device supports hover
  const isTouchDevice =
    "ontouchstart" in window || navigator.maxTouchPoints > 0;

  if (isTouchDevice || !cursorDot || !cursorOutline) {
    if (cursorDot) cursorDot.style.display = "none";
    if (cursorOutline) cursorOutline.style.display = "none";
    document.body.style.cursor = "auto"; // Fallback
    return;
  }

  // GSAP quickSetts for performance
  const setDotX = gsap.quickSetter(cursorDot, "x", "px");
  const setDotY = gsap.quickSetter(cursorDot, "y", "px");
  const setOutX = gsap.quickSetter(cursorOutline, "x", "px");
  const setOutY = gsap.quickSetter(cursorOutline, "y", "px");

  // Mouse coordinates tracker
  let mouse = { x: 0, y: 0 };
  // Outline position tracker (for trailing effect)
  let outlinePos = { x: 0, y: 0 };

  window.addEventListener("mousemove", (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;

    // Dot follows instantly
    setDotX(mouse.x);
    setDotY(mouse.y);
  });

  // RAF loop for smooth outline trailing
  gsap.ticker.add(() => {
    // Linear interpolation for smoothing
    const dt = 1.0 - Math.pow(1.0 - 0.2, gsap.ticker.deltaRatio());

    outlinePos.x += (mouse.x - outlinePos.x) * dt;
    outlinePos.y += (mouse.y - outlinePos.y) * dt;

    setOutX(outlinePos.x);
    setOutY(outlinePos.y);
  });

  // Hover Effects on link and interactable elements
  const interactables = document.querySelectorAll("a, button, .magnetic-item");

  interactables.forEach((el) => {
    el.addEventListener("mouseenter", () => {
      gsap.to(cursorOutline, {
        scale: 1.5,
        backgroundColor: "rgba(255, 255, 255, 1)",
        borderWidth: 0,
        mixBlendMode: "difference",
        duration: 0.3,
      });
      gsap.to(cursorDot, { opacity: 0, duration: 0.3 });
    });

    el.addEventListener("mouseleave", () => {
      gsap.to(cursorOutline, {
        scale: 1,
        backgroundColor: "transparent",
        borderWidth: 1,
        mixBlendMode: "normal",
        duration: 0.3,
      });
      gsap.to(cursorDot, { opacity: 1, duration: 0.3 });
    });
  });

  // Magnetic Effect for Nav Items (from Aura/ReactBits studies)
  const magnetics = document.querySelectorAll(".magnetic-item");

  magnetics.forEach((btn) => {
    btn.addEventListener("mousemove", (e) => {
      const rect = btn.getBoundingClientRect();
      const h = rect.width / 2;
      const v = rect.height / 2;

      const x = e.clientX - rect.left - h;
      const y = e.clientY - rect.top - v;

      // Move item slightly towards cursor
      gsap.to(btn, {
        x: x * 0.4,
        y: y * 0.4,
        duration: 0.4,
        ease: "power2.out",
      });
    });

    btn.addEventListener("mouseleave", () => {
      // Reset position
      gsap.to(btn, {
        x: 0,
        y: 0,
        duration: 0.7,
        ease: "elastic.out(1, 0.3)",
      });
    });
  });
});

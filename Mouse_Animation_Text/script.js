const colors = ["#FF0055", "#00FF99", "#00D4FF", "#FFCC00", "#9D00FF"];

document.addEventListener("mousemove", (e) => {
  const trail = document.createElement("div");
  trail.className = "trail";
  trail.textContent = "Follow Me";

  // Pick a random color from our array
  const color = colors[Math.floor(Math.random() * colors.length)];
  trail.style.color = color;

  // Initial positioning
  trail.style.left = e.clientX + "px";
  trail.style.top = e.clientY + "px";

  document.body.appendChild(trail);

  // GSAP Animation
  gsap.fromTo(
    trail,
    {
      x: (Math.random() - 0.5) * 50, // Slight random drift
      y: (Math.random() - 0.5) * 50,
      rotation: Math.random() * 90,
      opacity: 1,
      scale: 0.5,
    },
    {
      duration: 1.2,
      x: (Math.random() - 0.5) * 150,
      y: (Math.random() - 0.5) * 150,
      rotation: Math.random() * 360,
      scale: 2.5,
      opacity: 0,
      ease: "power2.out",
      onComplete: () => trail.remove(),
    },
  );
});

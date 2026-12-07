
  document.querySelectorAll(".card-scene").forEach((scene) => {
    const card = scene.querySelector(".tilt-card");

    scene.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "touch") return;

      card.style.transition = "none";
      card.style.setProperty("--light", "1");
    });

    scene.addEventListener("pointermove", (event) => {
      if (event.pointerType === "touch") return;

      const rect = scene.getBoundingClientRect();

      const x = Math.max(
        0,
        Math.min(1, (event.clientX - rect.left) / rect.width)
      );

      const y = Math.max(
        0,
        Math.min(1, (event.clientY - rect.top) / rect.height)
      );

      card.style.transform = `
        rotateX(${-(y - 0.5) * 16}deg)
        rotateY(${(x - 0.5) * 16}deg)
      `;

      card.style.setProperty("--mx", `${x * 100}%`);
      card.style.setProperty("--my", `${y * 100}%`);
      card.style.setProperty("--angle", `${100 + x * 80}deg`);
    });

    function resetCard() {
      card.style.transition = "transform 0.35s ease";
      card.style.transform = "rotateX(0deg) rotateY(0deg)";
      card.style.setProperty("--light", "0");
    }

    scene.addEventListener("pointerleave", resetCard);
    scene.addEventListener("pointercancel", resetCard);
  });
document.querySelectorAll(".tilt-card").forEach((card) => {
  const image = card.querySelector(".card-base");
  const effects = card.querySelector(".card-effects");

  if (!image || !effects) return;

  const maskURL = `url("${image.src}")`;

  effects.style.webkitMaskImage = maskURL;
  effects.style.maskImage = maskURL;

  effects.style.webkitMaskSize = "100% 100%";
  effects.style.maskSize = "100% 100%";

  effects.style.webkitMaskRepeat = "no-repeat";
  effects.style.maskRepeat = "no-repeat";
});
window.addEventListener("load", () => {
  document.body.classList.remove("container");

  const btn = document.getElementById("btnScreebook");
  const text = document.getElementById("birthdayText");
  const balloonContainer = document.getElementById("balloon-container");

  let clicked = false;

  setTimeout(() => {
    btn?.classList.add("show");
    text?.classList.add("show");
  }, 6000);

  btn.addEventListener("click", () => {
    if (clicked) return;
    clicked = true;

    balloonContainer.innerHTML = "";

    const balloons = [
      { left: 0,   bottom: 0,  color: "red",  hex: "#ff4d4d" },
      { left: 110, bottom: 20, color: "pink", hex: "#ff6fb7" },
      { left: 220, bottom: 0,  color: "blue", hex: "#4da6ff" }
    ];

    balloons.forEach(item => {
      const balloon = document.createElement("div");
      balloon.className = `balloon ${item.color}`;

      balloon.style.left = item.left + "px";
      balloon.style.bottom = item.bottom + "px";

      balloonContainer.appendChild(balloon);

      // meledak setelah naik
      setTimeout(() => {
        const rect = balloon.getBoundingClientRect();
        balloon.remove();
        createParticles(
          rect.left + rect.width / 2,
          rect.top + rect.height / 2,
          item.hex
        );
      }, 3000);
    });

    setTimeout(() => {
      window.location.href = "screebook.html";
    }, 4200);
  });function createParticles(x, y, color) {
  for (let i = 0; i < 120; i++) { // 🔥 lebih banyak
    const p = document.createElement("div");
    p.className = "particle";
    p.style.background = color;

    p.style.left = x + "px";
    p.style.top = y + "px";

    const dx = (Math.random() - 0.5) * 800;
    const dy = (Math.random() - 0.5) * 800;

    p.style.setProperty("--x", `${dx}px`);
    p.style.setProperty("--y", `${dy}px`);

    document.body.appendChild(p);
    setTimeout(() => p.remove(), 1200);
  }
}

});

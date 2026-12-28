document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(isOpen));
      toggle.textContent = isOpen ? "×" : "☰";
    });
  }

  const colourButton = document.getElementById("colour-toggle");
  const glass = document.getElementById("colour-glass");
  const caption = document.getElementById("colour-caption");
  if (colourButton && glass) {
    colourButton.addEventListener("click", () => {
      const changed = glass.classList.toggle("purple");
      caption.textContent = changed
        ? "A citrus twist! The demo colour has shifted towards violet."
        : "Your drink is showing its signature blue.";
      colourButton.textContent = changed ? "Return to blue ✦" : "Add a citrus twist ✦";
    });
  }

  const count = document.getElementById("points-count");
  const fill = document.getElementById("progress-fill");
  const message = document.getElementById("progress-message");
  const add = document.getElementById("add-point");
  const reset = document.getElementById("reset-points");
  if (count && fill && add && reset) {
    let points = Math.min(10, Math.max(0, Number(localStorage.getItem("cloud9DemoPoints") || 0)));
    const render = () => {
      count.textContent = points;
      fill.style.width = `${points * 10}%`;
      message.textContent = points >= 10
        ? "Amazing! The demo tracker shows 10 points — your free-drink reward is unlocked in this demonstration."
        : `${10 - points} more ${10 - points === 1 ? "point" : "points"} to reach your demo reward.`;
    };
    add-point
    add.addEventListener("click", () => {
      points = Math.min(10, points + 1);
      localStorage.setItem("cloud9DemoPoints", String(points));
      render();
    });
    reset.addEventListener("click", () => {
      points = 0;
      localStorage.setItem("cloud9DemoPoints", "0");
      render();
    });
    render();
  }
});

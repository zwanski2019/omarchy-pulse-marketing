const root = document.documentElement;
const themeButton = document.querySelector("#theme-toggle");

themeButton?.addEventListener("click", () => {
  const light = root.dataset.theme !== "light";
  root.dataset.theme = light ? "light" : "dark";
  themeButton.setAttribute("aria-pressed", String(light));
  themeButton.setAttribute(
    "aria-label",
    `Switch to ${light ? "dark" : "light"} theme`,
  );
  themeButton.textContent = `${light ? "Dark" : "Light"} theme`;
  document.querySelector('meta[name="theme-color"]').content = light
    ? "#eef2ed"
    : "#141a1b";
});

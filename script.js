const themeToggle = document.querySelector("#theme-toggle");
const savedTheme = localStorage.getItem("site-theme");
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
const initialTheme = savedTheme || (prefersDark ? "dark" : "light");

function updateBrowserThemeColor(theme) {
  const color = theme === "dark" ? "#0d1117" : "#f6f8fa";

  document.querySelectorAll('meta[name="theme-color"]').forEach((meta) => {
    meta.setAttribute("content", color);
  });
}

document.documentElement.dataset.theme = initialTheme;
updateBrowserThemeColor(initialTheme);
themeToggle.setAttribute("aria-pressed", String(initialTheme === "dark"));

themeToggle.addEventListener("click", () => {
  const nextTheme =
    document.documentElement.dataset.theme === "dark" ? "light" : "dark";

  document.documentElement.dataset.theme = nextTheme;
  updateBrowserThemeColor(nextTheme);
  localStorage.setItem("site-theme", nextTheme);
  themeToggle.setAttribute("aria-pressed", String(nextTheme === "dark"));
});

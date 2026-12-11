(() => {
  const key = "it-specialist-color-theme";
  const system = window.matchMedia("(prefers-color-scheme: dark)");
  let preference;
  try {
    const saved = localStorage.getItem(key);
    if (saved === "light" || saved === "dark") preference = saved;
  } catch {
    // The toggle still works for the current visit when storage is blocked.
  }

  const root = document.documentElement;
  function applyTheme() {
    const theme = preference ?? (system.matches ? "dark" : "light");
    root.dataset.theme = theme;
    document.querySelector("#theme-toggle")?.setAttribute("aria-pressed", String(theme === "dark"));
  }

  applyTheme();
  system.addEventListener("change", applyTheme);
  document.addEventListener("DOMContentLoaded", () => {
    const toggle = document.querySelector("#theme-toggle");
    toggle.addEventListener("click", () => {
      preference = root.dataset.theme === "dark" ? "light" : "dark";
      applyTheme();
      try {
        localStorage.setItem(key, preference);
      } catch {
        // The current theme is already applied.
      }
    });
    applyTheme();
    toggle.hidden = false;
  });
})();

const root = document.documentElement;
const read = (key) => { try { return localStorage.getItem(key); } catch { return null; } };
const apply = (key, value) => {
  root.dataset[key] = value;
  try { localStorage.setItem(key, value); } catch {}
  root.lang = root.dataset.lang;
  document.getElementById("theme").textContent = root.dataset.theme === "dark" ? "☀️" : "🌙";
  document.getElementById("lang").textContent = root.dataset.lang === "de" ? "English" : "Deutsch";
};
apply("theme", read("theme") || (matchMedia("(prefers-color-scheme: light)").matches ? "light" : "dark"));
apply("lang", read("lang") || (navigator.language.startsWith("de") ? "de" : "en"));
document.getElementById("theme").onclick = () => apply("theme", root.dataset.theme === "dark" ? "light" : "dark");
document.getElementById("lang").onclick = () => apply("lang", root.dataset.lang === "de" ? "en" : "de");

import { useState } from "react";

export default function ThemeToggle() {
  const [mode, setMode] = useState(() => document.documentElement.dataset.mode ?? "light");

  const toggle = () => {
    const next = mode === "dark" ? "light" : "dark";
    document.documentElement.dataset.mode = next;
    document.querySelector('meta[name="theme-color"]')?.setAttribute("content", next === "dark" ? "#0e0e0e" : "#fcf9f3");
    try {
      localStorage.setItem("mode", next);
    } catch {
      /* private mode: the toggle still works for this visit */
    }
    setMode(next);
  };

  return (
    <button className="round" onClick={toggle} aria-label={`Switch to ${mode === "dark" ? "light" : "dark"} mode`}>
      {mode === "dark" ? "☀" : "☾"}
    </button>
  );
}

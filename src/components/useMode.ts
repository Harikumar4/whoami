import { useEffect, useState } from "react";

/** Current colour mode ("light" | "dark"), kept in sync with the <html data-mode> attribute. */
export function useMode() {
  const read = () => (document.documentElement.dataset.mode === "dark" ? "dark" : "light");
  const [mode, setMode] = useState<"light" | "dark">(read);
  useEffect(() => {
    const mo = new MutationObserver(() => setMode(read()));
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-mode"] });
    return () => mo.disconnect();
  }, []);
  return mode;
}

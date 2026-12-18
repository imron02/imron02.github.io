import { useState, useEffect } from "react";
import { layers } from "../data/story";
import type { Mode } from "./progress";
const key = "imron:view";
const reduce = matchMedia("(prefers-reduced-motion: reduce)");
const compact = matchMedia("(max-height: 710px), (max-width: 349px)");
function initial(): Mode {
  if (
    reduce.matches ||
    (navigator as Navigator & { connection?: { saveData: boolean } }).connection?.saveData
  )
    return "static";
  try {
    const saved = localStorage.getItem(key);
    if (saved === "static" || saved === "lite" || saved === "full") return saved;
  } catch {
    /* Storage is optional. */
  }
  return innerWidth < 1024 ? "lite" : "full";
}
export function useViewMode() {
  const [mode, set] = useState(initial);
  const [short, setShort] = useState(compact.matches);
  useEffect(() => {
    const sync = () => set(initial());
    const resize = () => setShort(compact.matches);
    reduce.addEventListener("change", sync);
    compact.addEventListener("change", resize);
    return () => {
      reduce.removeEventListener("change", sync);
      compact.removeEventListener("change", resize);
    };
  }, []);
  function change(next: Mode, persist = true) {
    if (persist)
      try {
        localStorage.setItem(key, next);
      } catch {
        /* Continue in memory. */
      }
    const mobile = document.getElementById("mobile")!;
    const web = document.getElementById("web")!;
    const top = mobile.getBoundingClientRect().top;
    const after = web.getBoundingClientRect().top;
    const panel = mobile.firstElementChild!;
    const range = mobile.offsetHeight - panel.clientHeight;
    const selectedIndex = Array.from(mobile.querySelectorAll("button")).findIndex(
      (b) => b.getAttribute("aria-expanded") === "true",
    );
    const selected = layers[selectedIndex];
    const progress =
      range > 0 ? (64 - top) / range : selected ? (selected.start + selected.end) / 2 : 0;

    set(next);
    if (top > 70) return;
    requestAnimationFrame(() => {
      if (after <= innerHeight / 2 || progress > 1) {
        scrollBy(0, web.getBoundingClientRect().top - after);
      } else {
        const target = next === "static" ? 0 : progress;
        scrollBy(
          0,
          mobile.getBoundingClientRect().top -
            64 +
            target * (mobile.offsetHeight - panel.clientHeight),
        );
      }
    });
  }
  return [short ? "static" : mode, change] as const;
}

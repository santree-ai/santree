import { type RefObject, useEffect, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

export function usePrefersReducedMotion() {
  return useSyncExternalStore(
    (changed) => {
      const m = matchMedia(QUERY);
      m.addEventListener("change", changed);
      return () => m.removeEventListener("change", changed);
    },
    () => matchMedia(QUERY).matches,
    () => false,
  );
}

/** Calls `seen` once, when the element's top has come well into the screen. Goes
 * by the top edge, not by a share of the element: a tall one on a short screen
 * would never show enough of itself. */
export function useOnceSeen(ref: RefObject<HTMLElement | null>, seen: () => void, on: boolean) {
  // biome-ignore lint/correctness/useExhaustiveDependencies: `seen` is read once, when it fires
  useEffect(() => {
    const el = ref.current;
    if (!el || !on) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (!e?.isIntersecting) return;
        io.disconnect();
        seen();
      },
      { rootMargin: "0px 0px -40% 0px" },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [ref, on]);
}

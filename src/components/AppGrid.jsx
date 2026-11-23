import { useEffect, useRef } from "react";

export default function AppGrid() {
  const gridRef = useRef(null);

  useEffect(() => {
    const grid = gridRef.current;
    const surface = grid.parentElement;
    const motionAllowed = window.matchMedia(
      "(prefers-reduced-motion: no-preference) and (any-hover: hover) and (any-pointer: fine)",
    );
    let frame = null;
    let pointerX;
    let pointerY;

    function updateGlow() {
      frame = null;
      if (!motionAllowed.matches) return;

      grid.style.setProperty("--glow-x", `${pointerX}px`);
      grid.style.setProperty("--glow-y", `${pointerY}px`);
      grid.dataset.active = "true";
    }

    function handlePointerMove(event) {
      if (!motionAllowed.matches || event.pointerType === "touch") return;

      pointerX = event.clientX;
      pointerY = event.clientY;
      if (frame === null) frame = window.requestAnimationFrame(updateGlow);
    }

    function hideGlow() {
      if (frame !== null) window.cancelAnimationFrame(frame);
      frame = null;
      delete grid.dataset.active;
    }

    function handlePointerDown(event) {
      if (event.pointerType === "touch") hideGlow();
    }

    surface.addEventListener("pointermove", handlePointerMove, { passive: true });
    surface.addEventListener("pointerdown", handlePointerDown, { passive: true });
    surface.addEventListener("pointerleave", hideGlow);
    surface.addEventListener("pointercancel", hideGlow);
    motionAllowed.addEventListener("change", hideGlow);
    window.addEventListener("blur", hideGlow);

    return () => {
      hideGlow();
      surface.removeEventListener("pointermove", handlePointerMove);
      surface.removeEventListener("pointerdown", handlePointerDown);
      surface.removeEventListener("pointerleave", hideGlow);
      surface.removeEventListener("pointercancel", hideGlow);
      motionAllowed.removeEventListener("change", hideGlow);
      window.removeEventListener("blur", hideGlow);
    };
  }, []);

  return <div ref={gridRef} className="app-grid" aria-hidden="true" />;
}

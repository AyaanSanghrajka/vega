"use client";

import { useState, useCallback, useEffect } from "react";

export function useSlideNavigation(total: number) {
  const [currentSlide, setCurrentSlide] = useState(0);

  const goTo = useCallback(
    (index: number) => {
      if (index >= 0 && index < total) {
        setCurrentSlide(index);
      }
    },
    [total]
  );

  const next = useCallback(() => {
    setCurrentSlide((prev) => (prev < total - 1 ? prev + 1 : prev));
  }, [total]);

  const prev = useCallback(() => {
    setCurrentSlide((prev) => (prev > 0 ? prev - 1 : prev));
  }, []);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        next();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        prev();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [next, prev]);

  return { currentSlide, goTo, next, prev, total };
}

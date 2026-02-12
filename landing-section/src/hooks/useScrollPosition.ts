"use client";

import { useState, useEffect } from "react";

/**
 * Custom hook to track scroll position
 * @returns Object with scrollX and scrollY values
 */
export function useScrollPosition() {
  const [scrollPosition, setScrollPosition] = useState({ scrollX: 0, scrollY: 0 });

  useEffect(() => {
    const updatePosition = () => {
      setScrollPosition({
        scrollX: window.scrollX,
        scrollY: window.scrollY,
      });
    };

    window.addEventListener("scroll", updatePosition);
    updatePosition();

    return () => window.removeEventListener("scroll", updatePosition);
  }, []);

  return scrollPosition;
}

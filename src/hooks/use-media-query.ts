"use client";

import { useState, useEffect } from "react";

type TScreenSize = {
  isMobile: boolean;
  isTablet: boolean;
  isDesktop: boolean;
};

export function useMediaQuery(): TScreenSize {
  const [screenSize, setScreenSize] = useState<TScreenSize>({
    isMobile: false,
    isTablet: false,
    isDesktop: false,
  });

  useEffect(() => {
    const mobileQuery = window.matchMedia("(max-width: 767px)");
    const tabletQuery = window.matchMedia(
      "(min-width: 768px) and (max-width: 1023px)"
    );
    const desktopQuery = window.matchMedia("(min-width: 1024px)");

    const handleScreenSizeChange = () => {
      setScreenSize({
        isMobile: mobileQuery.matches,
        isTablet: tabletQuery.matches,
        isDesktop: desktopQuery.matches,
      });
    };

    handleScreenSizeChange();

    mobileQuery.addEventListener("change", handleScreenSizeChange);
    tabletQuery.addEventListener("change", handleScreenSizeChange);
    desktopQuery.addEventListener("change", handleScreenSizeChange);

    return () => {
      mobileQuery.removeEventListener("change", handleScreenSizeChange);
      tabletQuery.removeEventListener("change", handleScreenSizeChange);
      desktopQuery.removeEventListener("change", handleScreenSizeChange);
    };
  }, []);

  return screenSize;
}

"use client";
import { useEffect, useState } from "react";

export function useGoogleReady() {
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined") return;

    const checkGoogle = () => {
      if (window.google && window.google.maps && window.google.maps.places) {
        setReady(true);
        return true;
      }
      return false;
    };

    if (checkGoogle()) return;

    const interval = setInterval(() => {
      if (checkGoogle()) clearInterval(interval);
    }, 300);

    return () => clearInterval(interval);
  }, []);

  return ready;
}

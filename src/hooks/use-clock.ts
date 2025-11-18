import { useState, useEffect } from "react";
export function useClock() {
  const [currentTime, setCurrentTime] = useState("");

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date();
      const formatter = new Intl.DateTimeFormat([], {
        hour: "numeric",
        minute: "numeric",
        hour12: true,
      });

      setCurrentTime(formatter.format(now));
    }, 1000);

    return () => clearInterval(interval);
  }, []);
  return currentTime;
}

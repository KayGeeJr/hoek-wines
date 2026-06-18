"use client";

import { useState, useEffect } from "react";

export default function EstateWidget() {
  const [time, setTime] = useState("");

  useEffect(() => {
    function update() {
      const t = new Date().toLocaleTimeString("en-ZA", {
        timeZone: "Africa/Johannesburg",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
      });
      setTime(t);
    }
    update();
    const id = setInterval(update, 30000);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="estate-widget flex items-center gap-3">
      <span>Stellenbosch</span>
      <span className="text-ink/20">·</span>
      <span>23°C · Clear</span>
      <span className="text-ink/20">·</span>
      <span>{time}</span>
    </div>
  );
}

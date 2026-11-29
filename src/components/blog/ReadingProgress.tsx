"use client";

import { useEffect, useState } from "react";

export function ReadingProgress() {
  const [progress, setProgress] = useState(0);
  useEffect(() => {
    const update = () => {
      const height = document.documentElement.scrollHeight - window.innerHeight;
      setProgress(height <= 0 ? 100 : Math.min(100, Math.max(0, (window.scrollY / height) * 100)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    return () => window.removeEventListener("scroll", update);
  }, []);
  return <div className="fixed left-0 top-0 z-50 h-1 bg-gradient-to-r from-emerald-600 to-indigo-600" style={{ width: `${progress}%` }} />;
}

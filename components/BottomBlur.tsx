"use client";

import { useEffect, useState } from "react";
import { createPortal } from "react-dom";

// Alsó progresszív homály-sáv, az audit.aiseoklub.hu megoldása alapján.
// Portállal a <body> alá kerül, hogy a backdrop-filter az oldal tényleges
// tartalmát mossa el, ne egy overflow/transform szülő ürességét.
export default function BottomBlur() {
  const [mounted, setMounted] = useState(false);
  const [atBottom, setAtBottom] = useState(false);

  useEffect(() => {
    setMounted(true);
    // A homály eltűnik, amint a lap aljához érünk, hogy a footer tisztán
    // látsszon (a küszöb nagyjából a sáv magassága).
    const HIDE_THRESHOLD = 160;
    const onScroll = () => {
      const scrolledToBottom =
        window.innerHeight + window.scrollY >=
        document.documentElement.scrollHeight - HIDE_THRESHOLD;
      setAtBottom(scrolledToBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  if (!mounted) return null;
  return createPortal(
    <div
      className={`bottom-blur${atBottom ? " is-hidden" : ""}`}
      aria-hidden="true"
    />,
    document.body
  );
}

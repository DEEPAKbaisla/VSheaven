"use client";

import { useRef, useState, useEffect, type ReactNode } from "react";

interface ScrollContainerProps {
  children: ReactNode;
  className?: string;
}

export default function ScrollContainer({ children, className = "" }: ScrollContainerProps) {
  const ref = useRef<HTMLDivElement>(null);
  const [showTop, setShowTop] = useState(false);
  const [showBottom, setShowBottom] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const check = () => {
      const { scrollTop, scrollHeight, clientHeight } = el;
      setShowTop(scrollTop > 10);
      setShowBottom(scrollTop + clientHeight < scrollHeight - 10);
    };

    check();
    el.addEventListener("scroll", check, { passive: true });
    window.addEventListener("resize", check);

    return () => {
      el.removeEventListener("scroll", check);
      window.removeEventListener("resize", check);
    };
  }, []);

  return (
    <div className={`relative ${className}`}>
      <div className={`scroll-fade-top ${showTop ? "visible" : ""}`} />
      <div ref={ref} className="h-full overflow-y-auto scroll-smooth admin-scroll">
        {children}
      </div>
      <div className={`scroll-fade-bottom ${showBottom ? "visible" : ""}`} />
    </div>
  );
}

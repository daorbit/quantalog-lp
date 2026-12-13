"use client";

import { useEffect, useRef, useState } from "react";

export function useAtTop() {
  const sentinel = useRef<HTMLDivElement>(null);
  const [atTop, setAtTop] = useState(true);

  useEffect(() => {
    const node = sentinel.current;
    if (!node) return;
    const observer = new IntersectionObserver(([entry]) => setAtTop(entry.isIntersecting));
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return { atTop, sentinel };
}

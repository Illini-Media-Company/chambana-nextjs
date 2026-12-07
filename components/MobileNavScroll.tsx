"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import styles from "./banner.module.css";

export default function MobileNavScroll({
  children,
}: {
  children: ReactNode;
}) {
  const navRef = useRef<HTMLElement>(null);
  const [maxScroll, setMaxScroll] = useState(0);
  const [position, setPosition] = useState(0);

  useEffect(() => {
    const nav = navRef.current;
    if (!nav) return;

    const update = () => {
      const maximum = Math.max(0, nav.scrollWidth - nav.clientWidth);
      setMaxScroll(maximum);
      setPosition(Math.max(0, Math.min(nav.scrollLeft, maximum)));
    };

    const observer = new ResizeObserver(update);

    observer.observe(nav);

    // Includes the search wrapper, which grows when its input opens.
    Array.from(nav.children).forEach((child) => {
      observer.observe(child);
    });

    nav.addEventListener("scroll", update, { passive: true });
    update();

    return () => {
      observer.disconnect();
      nav.removeEventListener("scroll", update);
    };
  }, [children]);

  return (
    <div className={styles.mobileNavArea}>
      <nav
        ref={navRef}
        className={styles.mobileIconNav}
        aria-label="Mobile navigation"
      >
        {children}
      </nav>

      {maxScroll > 1 && (
        <input
          className={styles.mobileScrollControl}
          type="range"
          min={0}
          max={maxScroll}
          step="any"
          value={position}
          aria-label="Scroll navigation horizontally"
          onChange={(event) => {
            const nextPosition = Number(event.currentTarget.value);

            if (navRef.current) {
              navRef.current.scrollLeft = nextPosition;
            }

            setPosition(nextPosition);
          }}
        />
      )}
    </div>
  );
}
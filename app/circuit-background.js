"use client";
import { useEffect, useRef } from "react";
import styles from "./circuit-background.module.css";
import { isLowPower, whenIdle } from "./motion-budget";

export function CircuitBackground() {
  const ref = useRef(null);
  useEffect(() => {
    let dispose;
    let cancelled = false;
    if (isLowPower()) return; // purely decorative: phones skip it and the 3D library entirely
    const stopWaiting = whenIdle(() => {
      import("./circuit-world").then(({ createCircuitWorld }) => {
        if (!cancelled) dispose = createCircuitWorld(ref.current);
      }).catch(() => {});
    });
    return () => { cancelled = true; stopWaiting(); dispose?.(); };
  }, []);
  return <div ref={ref} className={styles.background} aria-hidden="true" />;
}

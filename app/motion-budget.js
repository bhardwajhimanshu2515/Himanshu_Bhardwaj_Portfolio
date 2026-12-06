// Keeps the decorative 3D from competing with page load and taps:
// start it once the browser is idle, cap it at 30 fps, and go still on low-power devices.
export const FRAME_MS = 1000 / 30;

export function whenIdle(callback) {
  let cancelled = false;
  let idleId;
  let timer;
  const run = () => {
    if (cancelled) return;
    if ("requestIdleCallback" in window) idleId = requestIdleCallback(() => !cancelled && callback(), { timeout: 2500 });
    else timer = setTimeout(() => !cancelled && callback(), 1200);
  };
  if (document.readyState === "complete") run();
  else window.addEventListener("load", run, { once: true });
  return () => {
    cancelled = true;
    window.removeEventListener("load", run);
    if (idleId && "cancelIdleCallback" in window) cancelIdleCallback(idleId);
    clearTimeout(timer);
  };
}

export function isLowPower() {
  const connection = navigator.connection;
  return (
    matchMedia("(pointer: coarse)").matches ||
    innerWidth < 768 ||
    Boolean(connection?.saveData) ||
    (navigator.hardwareConcurrency || 8) <= 4 ||
    (navigator.deviceMemory || 8) <= 4
  );
}

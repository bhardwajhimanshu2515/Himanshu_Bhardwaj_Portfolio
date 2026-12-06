"use client";

import { useEffect, useRef, useState } from "react";
import { isLowPower, whenIdle } from "./motion-budget";
import { createFallbackBeam } from "./robot-beam-fallback";
import { FLIGHT_TIME, flightPose, headlineDock } from "./robot-flight";
import styles from "./robot-guide.module.css";

const highlights = {
  overview: ["Work guide", "Explore my featured project, production experience, and technical expertise.", "See Postline", "#projects"],
  "work-with-me": ["Work with me", "Need a custom MCP server or an npm package? See what I build and how I work.", "See the services", "#work-with-me"],
  projects: ["Postline", "See how my Claude connector drafts, schedules, and publishes LinkedIn posts.", "Explore the project", "#projects-title"],
  thesis: ["Engineering judgment", "See how product context and judgment shape the decisions behind Postline.", "Read what I believe", "#work-thesis"],
  lab: ["Inside the work", "Explore the systems and outcomes behind American Water, Claimocity, and Emplify.", "Explore the work", "#lab-title"],
  experience: ["Production work", "See the outcomes behind my work on American Water, Claimocity, and Emplify.", "View experience", "#experience"],
  method: ["Engineering method", "See how I connect interface design, integration, validation, and iteration.", "Explore the method", "#engineering-method"],
  expertise: ["Technical expertise", "Explore the frontend, integration, and data tools I use across products.", "View expertise", "#expertise"],
  "request-anatomy": ["Frontend to backend", "Follow a request through cloud infrastructure and Docker services.", "Explore the system", "#request-anatomy"],
  blogs: ["Blogs", "Read my latest technology and engineering carousels.", "Explore blogs", "#blogs"],
  contact: ["Get in touch", "Tell me about your team, your product, and the engineering challenge ahead.", "View contact", "#contact"],
};

function smoothStep(start, end, value) {
  const progress = Math.max(0, Math.min(1, (value - start) / (end - start)));
  return progress * progress * (3 - 2 * progress);
}

export function RobotGuide() {
  const hostRef = useRef(null);
  const overlayRef = useRef(null);
  const [active, setActive] = useState("overview");
  const [expanded, setExpanded] = useState(false);

  useEffect(() => {
    const host = hostRef.current;
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const overlay = overlayRef.current;
    const sections = Array.from(document.querySelectorAll("main [data-motion-chapter], #work-thesis"), section => ({
      id: section.dataset.motionChapter ?? "thesis",
      heading: section.querySelector("h1, h2"),
    })).filter(section => highlights[section.id] && section.heading);
    const textRange = document.createRange();
    const page = document.documentElement;
    const header = document.querySelector("header");
    let litHeading;
    let current;
    let target;
    let switchTime = 0;
    let lift = 0;
    let dock = { x: 0, y: 0 };
    let from = dock;
    let pose = { ...dock, thrust: 0, bank: 0 };
    let view;
    let fallback;
    let disposed = false;
    let frame = 0;
    let lastScroll = window.scrollY;
    let yaw = 0;
    let pitch = 0;
    let targetYaw = 0;
    let targetPitch = 0;
    let blinkStart = -Infinity;

    function schedule() {
      if (!frame && !document.hidden && !disposed) frame = requestAnimationFrame(render);
    }

    function lightHeading(heading, intensity) {
      if (litHeading && litHeading !== heading) {
        litHeading.classList.remove(styles.litHeadline);
        litHeading.style.removeProperty("--torch-glow");
      }
      if (heading) {
        heading.classList.add(styles.litHeadline);
        heading.style.setProperty("--torch-glow", `${Math.round(intensity * 100)}%`);
      }
      litHeading = heading;
    }

    function render(now) {
      frame = 0;
      const moving = !motion.matches;
      yaw = moving ? yaw + (targetYaw - yaw) * .22 : 0;
      pitch = moving ? pitch + (targetPitch - pitch) * .22 : 0;
      const blinkTime = now - blinkStart;
      const blinking = moving && blinkTime >= 0 && blinkTime < 160;
      const blink = blinking ? 1 - .94 * Math.sin(Math.PI * blinkTime / 160) : 1;
      host.style.setProperty("--guide-yaw", `${yaw * 7}deg`);
      host.style.setProperty("--guide-pitch", `${pitch * 4}deg`);

      const elapsed = Math.max(0, now - switchTime);
      const progress = moving ? Math.min(1, elapsed / FLIGHT_TIME) : 1;
      pose = flightPose(from, dock, progress);
      host.style.setProperty("--flight-x", `${pose.x}px`);
      host.style.setProperty("--flight-y", `${pose.y}px`);
      host.style.setProperty("--flight-bank", `${pose.bank * 13}deg`);

      const torchTime = moving ? elapsed - FLIGHT_TIME : 500;
      const settle = smoothStep(0, 360, torchTime);
      const desiredLift = target && progress === 1 ? 1 : 0;
      lift = moving ? lift + (desiredLift - lift) * .18 : desiredLift;
      const power = target ? smoothStep(170, 390, torchTime) : 0;
      const scene = view ?? fallback;
      scene?.draw({ yaw, pitch, blink, lift, power, target, elapsed: elapsed / 1000, settle, ...pose });
      const landing = scene && target ? power * settle * settle : 0;
      lightHeading(landing > .03 ? current : undefined, landing);
      if (moving && (blinking || Math.abs(yaw - targetYaw) + Math.abs(pitch - targetPitch) > .01 ||
        (scene && (progress < 1 || (target && elapsed < FLIGHT_TIME + 500) || Math.abs(lift - desiredLift) > .01)))) schedule();
    }

    function update() {
      const scroll = window.scrollY;
      const guideLine = window.innerHeight * .52;
      const headerBottom = Math.max(0, header?.getBoundingClientRect().bottom ?? 0);
      const rects = sections.map(({ heading }) => heading.getBoundingClientRect());
      const lastVisible = rects.findLastIndex(rect => rect.top <= guideLine);
      const atBottom = scroll + window.innerHeight >= page.scrollHeight - 4;
      const index = atBottom ? sections.length - 1 : Math.max(0, lastVisible);
      const direction = Math.sign(scroll - lastScroll);
      const local = Math.max(-1, Math.min(1, (guideLine - rects[index].top) / window.innerHeight - .42));
      setActive(sections[index].id);
      targetYaw = -.50 + Math.sin(index * 1.28 + local * 2.5) * .39 + direction * .09;
      targetPitch = local * .48 + direction * .50;
      lastScroll = scroll;

      const heading = sections[index].heading;
      const bounds = rects[index];
      const inFrame = bounds.top < window.innerHeight * .82 && bounds.bottom > headerBottom + 12;
      const next = inFrame && !page.hasAttribute("data-portfolio-entrance") ? heading : undefined;
      if (current !== next) {
        from = pose;
        current = next;
        switchTime = performance.now();
      }

      if (current) {
        textRange.selectNodeContents(current);
        const textBounds = textRange.getBoundingClientRect();
        const top = Math.max(headerBottom + 8, textBounds.top);
        const bottom = Math.min(window.innerHeight - 12, textBounds.bottom);
        const home = host.getBoundingClientRect();
        dock = headlineDock(
          { left: home.left - pose.x, top: home.top - pose.y, width: home.width, height: home.height },
          { left: textBounds.left, right: textBounds.right, top, bottom },
          overlay.clientWidth, overlay.clientHeight, headerBottom,
        );
        target = {
          x: textBounds.left + textBounds.width * .5,
          y: (top + bottom) * .5,
          radiusX: Math.max(44, textBounds.width * .65),
          radiusY: Math.max(28, (bottom - top) * .85),
        };
      } else {
        target = undefined;
        dock = { x: 0, y: 0 };
      }
      schedule();
    }

    function resize() {
      (view ?? fallback)?.resize();
      update();
    }

    function release() {
      if (!view) return;
      view.canvas.removeEventListener("webglcontextlost", loseContext);
      view.dispose();
      view = undefined;
      delete host.dataset.robotRendered;
      lightHeading(undefined, 0);
    }

    function useFallback() {
      if (disposed) return;
      release();
      fallback = createFallbackBeam(host, overlay);
      from = pose;
      switchTime = performance.now();
      resize();
    }

    function loseContext(event) {
      event.preventDefault();
      useFallback();
    }

    const dimensions = new ResizeObserver(resize);
    dimensions.observe(overlay);
    dimensions.observe(host);
    const entrance = new MutationObserver(update);
    entrance.observe(page, { attributes: true, attributeFilter: ["data-portfolio-entrance"] });
    window.addEventListener("scroll",update,{passive:true});
    window.addEventListener("resize",resize);
    document.addEventListener("visibilitychange",schedule);
    motion.addEventListener("change",update);
    const blinkTimer = window.setInterval(() => {
      if (motion.matches || document.hidden || !view) return;
      blinkStart = performance.now();
      schedule();
    },3900);

    update();
    // Phones and slow devices use the lightweight 2D robot; others load the 3D one once the page is idle.
    const stopWaiting = isLowPower() ? (useFallback(), () => {}) : whenIdle(() => import("./robot-model").then(({ createRobotScene }) => {
      if (disposed) return;
      view = createRobotScene(host, overlay);
      view.resize();
      from = pose;
      switchTime = performance.now();
      if (frame) cancelAnimationFrame(frame);
      render(switchTime);
      view.canvas.addEventListener("webglcontextlost",loseContext);
      host.dataset.robotRendered = "true";
      schedule();
    }).catch(useFallback));

    return () => {
      disposed = true;
      cancelAnimationFrame(frame);
      window.clearInterval(blinkTimer);
      dimensions.disconnect();
      entrance.disconnect();
      window.removeEventListener("scroll",update);
      window.removeEventListener("resize",resize);
      stopWaiting();
      document.removeEventListener("visibilitychange",schedule);
      motion.removeEventListener("change",update);
      release();
      fallback?.dispose();
      lightHeading(undefined, 0);
    };
  }, []);

  const [title, text, action, href] = highlights[active];

  return <>
    <div ref={overlayRef} className={styles.stage} aria-hidden="true" />
    <aside className={styles.guide} aria-label="Portfolio robot guide">
      {expanded && <div className={styles.highlight} id="robot-highlight" aria-live="polite">
        <strong>{title}</strong>
        <p>{text}</p>
        <a href={href} onClick={() => setExpanded(false)}>{action} <span aria-hidden="true">↗</span></a>
      </div>}
      <button
        type="button"
        className={styles.trigger}
        aria-label={`${expanded ? "Hide" : "Show"} robot guide highlight: ${title}`}
        aria-expanded={expanded}
        aria-controls={expanded ? "robot-highlight" : undefined}
        onClick={() => setExpanded(open => !open)}
      >
        <span ref={hostRef} className={styles.figure} aria-hidden="true">
          <img src="/hoodie-robot.webp" alt="" width="360" height="450" />
        </span>
        <span className={styles.label}>{title}</span>
      </button>
    </aside>
  </>;
}

import React, { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  Pause,
  Play,
  MousePointer2,
} from "lucide-react";
import { drawScene } from "./journeyArt";

const profile = [
  ["Neural field", "Tap to send a pulse"],
  ["Double helix", "Tap to reverse the twist"],
  ["Signal waves", "Tap to change frequency"],
];
const demos = [
  ["Storefront", "Tap to change the collection"],
  ["Responsive UI", "Tap to switch screen size"],
  ["Neural network", "Tap to activate a new path"],
  ["Computer vision", "Tap to track another car"],
];

function InteractiveArt({ name, scenes, height }) {
  const box = useRef(null),
    canvas = useRef(null);
  const visible = useInView(box, { amount: 0.15 });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(null);
  const playing = visible && !(paused ?? reduced);
  const [index, setIndex] = useState(0);
  const [action, setAction] = useState(0);
  const pointer = useRef({ x: 300, y: height / 2, active: false });
  const time = useRef(0),
    pulse = useRef(-10);
  const remaining = useRef([]);
  const [title, hint] = scenes[index];
  function select(next) {
    setIndex((next + scenes.length) % scenes.length);
    pulse.current = -10;
    setAction(0);
  }
  useEffect(() => {
    if (!playing) return;
    const timer = setTimeout(() => {
      // Visit every scene before starting another shuffled set.
      let pool = remaining.current.filter((i) => i !== index);
      if (!pool.length)
        pool = scenes.map((_, i) => i).filter((i) => i !== index);
      const [next] = pool.splice(Math.floor(Math.random() * pool.length), 1);
      remaining.current = pool;
      select(next);
    }, 9500);
    return () => clearTimeout(timer);
  }, [playing, index, action, scenes]);
  useEffect(() => {
    if (!visible) return;
    const el = canvas.current,
      ctx = el.getContext("2d");
    let frame,
      last = 0;
    function paint(now) {
      if (last) time.current += Math.min((now - last) / 1000, 0.05);
      last = now;
      ctx.clearRect(0, 0, 600, height);
      drawScene(
        ctx,
        title,
        time.current,
        action,
        pointer.current,
        time.current - pulse.current,
      );
      if (playing) frame = requestAnimationFrame(paint);
    }
    function resize() {
      cancelAnimationFrame(frame);
      const scale = (Math.min(devicePixelRatio, 2) * el.clientWidth) / 600;
      el.width = Math.round(600 * scale);
      el.height = Math.round(height * scale);
      ctx.setTransform(scale, 0, 0, scale, 0, 0);
      paint(performance.now());
    }
    const observer = new ResizeObserver(resize);
    observer.observe(el);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [visible, playing, title, height, action]);
  function locate(e) {
    const r = e.currentTarget.getBoundingClientRect();
    pointer.current = {
      x: ((e.clientX - r.left) * 600) / r.width,
      y: ((e.clientY - r.top) * height) / r.height,
      active: true,
    };
  }
  return (
    <div
      className={name + " interactive-art " + (visible ? "playing" : "")}
      ref={box}
      role="group"
      aria-label={
        name === "wave" ? "Profile animations" : "Experience animations"
      }
    >
      <div className="art-controls">
        <strong>{title}</strong>
        <button aria-label="Previous scene" onClick={() => select(index - 1)}>
          <ChevronLeft />
        </button>
        <button
          aria-label={playing ? "Pause animations" : "Play animations"}
          onClick={() => setPaused(playing)}
        >
          {playing ? <Pause /> : <Play />}
        </button>
        <button aria-label="Next scene" onClick={() => select(index + 1)}>
          <ChevronRight />
        </button>
      </div>
      <button
        className="art-input"
        aria-label={hint}
        onPointerMove={locate}
        onPointerDown={locate}
        onPointerLeave={() => (pointer.current.active = false)}
        onClick={(e) => {
          if (!e.detail)
            pointer.current = { x: 300, y: height / 2, active: true };
          pulse.current = time.current;
          setAction((n) => n + 1);
        }}
      >
        <canvas
          key={title}
          ref={canvas}
          style={{ aspectRatio: "600 / " + height }}
        />
        <span>
          <MousePointer2 size={15} />
          {hint}
        </span>
      </button>
    </div>
  );
}
export function Wave() {
  return <InteractiveArt name="wave" scenes={profile} height={238} />;
}
export function Workspace() {
  return <InteractiveArt name="workspace" scenes={demos} height={400} />;
}

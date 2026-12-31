"use client";

import {
  ArrowUp,
  BookOpen,
  BriefcaseBusiness,
  Coffee,
  GraduationCap,
  House,
  Rocket,
  User,
  Wrench,
  X,
} from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { haptic } from "@/lib/haptic";

const sections = [
  { id: "top", label: "Top", icon: House },
  { id: "case-studies", label: "Case studies", icon: BookOpen },
  { id: "about", label: "About", icon: User },
  { id: "experience", label: "Experience", icon: BriefcaseBusiness },
  { id: "projects", label: "Projects", icon: Rocket },
  { id: "skills", label: "Skills", icon: Wrench },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "contact", label: "Contact", icon: Coffee },
];

type Open = { items: typeof sections; here: string; keyboard: boolean };

const HOLD = 260;
const OUTER = 148;
const INNER = 76;

const point = (radius: number, turn: number) => {
  const angle = (turn - 0.25) * Math.PI * 2;
  return [Math.cos(angle) * radius, Math.sin(angle) * radius].map((n) => n.toFixed(2)).join(" ");
};

// One slice of the ring, with a small gap on both sides.
const slice = (i: number, total: number) => {
  const from = (i - 0.5) / total + 0.004;
  const to = (i + 0.5) / total - 0.004;
  return `M${point(OUTER, from)}A${OUTER} ${OUTER} 0 0 1 ${point(OUTER, to)}L${point(INNER, to)}A${INNER} ${INNER} 0 0 0 ${point(INNER, from)}Z`;
};

const jump = (id: string) => {
  haptic(18);
  if (id === "top") window.scrollTo({ top: 0 });
  else document.getElementById(id)?.scrollIntoView();
};

// Tap to go back to the top. Hold for a wheel of sections, drag towards one and let go.
export function Wheel() {
  const [shown, setShown] = useState(false);
  const [open, setOpen] = useState<Open | null>(null);
  const [active, setActive] = useState<number | null>(null);
  const [hinted, setHinted] = useState(false);
  const button = useRef<HTMLButtonElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const timer = useRef(0);
  const origin = useRef<{ x: number; y: number } | null>(null);

  useEffect(() => {
    const onScroll = () => setShown(window.scrollY > 500);
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => {
      removeEventListener("scroll", onScroll);
      clearTimeout(timer.current);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      setOpen(null);
      button.current?.focus();
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [open]);

  const show = (keyboard: boolean) => {
    // Sections that are hidden at this screen size are left out.
    const items = sections.filter(({ id }) => id === "top" || document.getElementById(id)?.offsetHeight);
    const passed = items.filter(({ id }) => {
      const top = document.getElementById(id)?.getBoundingClientRect().top;
      return top !== undefined && top < innerHeight * 0.4;
    });
    haptic(20);
    setHinted(true);
    setActive(null);
    setOpen({ items, here: (passed.at(-1) ?? items[0]).label, keyboard });
  };

  // On the ring the position counts. Elsewhere it's the direction of the drag, like a thumbstick.
  const pick = (x: number, y: number) => {
    if (!open || !ring.current) return null;
    const box = ring.current.getBoundingClientRect();
    let dx = x - box.left - box.width / 2;
    let dy = y - box.top - box.height / 2;
    const reach = Math.hypot(dx, dy) / (box.width / 2);
    if (reach < 0.5 || reach > 1.08) {
      if (!origin.current) return null;
      dx = x - origin.current.x;
      dy = y - origin.current.y;
      if (Math.hypot(dx, dy) < 24) return null;
    }
    const total = open.items.length;
    const turn = Math.atan2(dy, dx) / (Math.PI * 2) + 0.25;
    return (Math.round(turn * total) + total) % total;
  };

  const aim = (e: React.PointerEvent) => {
    const next = pick(e.clientX, e.clientY);
    if (next === active) return;
    if (next !== null) haptic(8);
    setActive(next);
  };

  const go = (id: string) => {
    setOpen(null);
    jump(id);
  };

  const release = (e: React.PointerEvent) => {
    clearTimeout(timer.current);
    if (!origin.current) return;
    if (!open) {
      jump("top");
    } else {
      // Letting go without a choice keeps the wheel open, so a tap works too.
      const choice = pick(e.clientX, e.clientY);
      if (choice !== null) go(open.items[choice].id);
    }
    origin.current = null;
  };

  const cancel = () => {
    clearTimeout(timer.current);
    origin.current = null;
    setOpen(null);
  };

  const label = open && (active === null ? open.here : open.items[active].label);

  return (
    <>
      {open && (
        <div
          className="wheel"
          onPointerMove={aim}
          onClick={(e) => {
            const choice = pick(e.clientX, e.clientY);
            if (choice === null) setOpen(null);
            else go(open.items[choice].id);
          }}
        >
          <div ref={ring} className="wheel-ring" role="group" aria-label="Jump to a section">
            <svg viewBox="-150 -150 300 300" aria-hidden="true">
              <circle r={INNER - 5} />
              {open.items.map((item, i) => (
                <path key={item.id} d={slice(i, open.items.length)} className={active === i ? "wheel-active" : ""} />
              ))}
            </svg>
            {open.items.map(({ id, label, icon: Icon }, i) => {
              const angle = (i / open.items.length - 0.25) * Math.PI * 2;
              return (
                <button
                  key={id}
                  type="button"
                  autoFocus={open.keyboard && i === 0}
                  onFocus={() => setActive(i)}
                  onClick={(e) => {
                    e.stopPropagation();
                    go(id);
                  }}
                  className={`wheel-item ${active === i ? "wheel-item-active" : ""}`}
                  style={{ left: `${50 + Math.cos(angle) * 37.3}%`, top: `${50 + Math.sin(angle) * 37.3}%` }}
                >
                  <Icon size={22} aria-hidden="true" />
                  {label}
                </button>
              );
            })}
            <p className="wheel-label">
              <span className="block text-sm text-[#b9c3ea]">{active === null ? "You're at" : "Go to"}</span>
              <span className="block text-lg leading-tight font-semibold">{label}</span>
            </p>
          </div>
        </div>
      )}
      <button
        ref={button}
        type="button"
        aria-label={open ? "Close section menu" : "Jump to a section"}
        aria-expanded={!!open}
        className={`wheel-button ${shown || open ? "" : "wheel-button-hidden"}`}
        onContextMenu={(e) => e.preventDefault()}
        onPointerDown={(e) => {
          if (e.button !== 0) return;
          if (open) return cancel();
          e.currentTarget.setPointerCapture(e.pointerId);
          origin.current = { x: e.clientX, y: e.clientY };
          timer.current = window.setTimeout(() => show(false), HOLD);
        }}
        onPointerMove={(e) => origin.current && open && aim(e)}
        onPointerUp={release}
        onPointerCancel={cancel}
        // Pointers are handled above. A click without one comes from the keyboard.
        onClick={(e) => e.detail === 0 && (open ? setOpen(null) : show(true))}
      >
        <svg viewBox="0 0 56 56" className="wheel-progress" aria-hidden="true">
          <circle cx="28" cy="28" r="26" pathLength="1" />
        </svg>
        {open ? <X size={22} aria-hidden="true" /> : <ArrowUp size={22} aria-hidden="true" />}
        {!open && !hinted && (
          <span className="wheel-hint" onAnimationEnd={() => setHinted(true)}>
            Hold for menu
          </span>
        )}
      </button>
    </>
  );
}

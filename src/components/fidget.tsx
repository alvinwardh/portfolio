"use client";

import { Coffee, RotateCcw, SkipForward } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/content/profile";
import { puzzles } from "@/content/puzzles";
import { haptic } from "@/lib/haptic";

const COLS = 6;
const COUNT = 18;
const LINE = 0;
const RIPPLE = 1;
const colors = ["#fff", "#ffb08f", "#8fe0cb", "#c9d4ff", "#ffd66b"];

type Game = {
  puzzle: number;
  phase: "play" | "show" | "solved";
  tidy: boolean[];
  path: number[]; // One line: the dots connected so far
  target: number[]; // Memory: the dots to remember
};
type Piece = { left: number; x: number; y: number; spin: number; delay: number; color: string };

const all = (value: boolean) => Array<boolean>(COUNT).fill(value);
const only = (dots: number[]) => all(false).map((_, i) => dots.includes(i));
const offset = (seed: number) => `${Math.round(Math.sin(seed) * 45)}%`;
const col = (i: number) => i % COLS;
const row = (i: number) => Math.floor(i / COLS);
const isNext = (a: number, b: number) => Math.abs(col(a) - col(b)) + Math.abs(row(a) - row(b)) === 1;
const ripple = (tidy: boolean[], i: number) => tidy.map((on, j) => (j === i || isNext(i, j) ? !on : on));

const pickRandom = (amount: number) => {
  const picked = new Set<number>();
  while (picked.size < amount) picked.add(Math.floor(Math.random() * COUNT));
  return [...picked];
};

// The dots from a to b, without a. Empty when they aren't in one row or column.
const between = (a: number, b: number) => {
  const step = row(a) === row(b) ? Math.sign(b - a) : col(a) === col(b) ? Math.sign(b - a) * COLS : 0;
  const dots: number[] = [];
  if (step) for (let i = a + step; i !== b + step; i += step) dots.push(i);
  return dots;
};

const first: Game = { puzzle: LINE, phase: "play", tidy: all(false), path: [], target: [] };

const deal = (puzzle: number): Game => {
  if (puzzle === RIPPLE) {
    // Starts solved and gets three random taps, so three taps always solve it.
    return { ...first, puzzle, tidy: pickRandom(3).reduce(ripple, all(true)) };
  }
  if (puzzle === LINE) return first;
  const target = pickRandom(5);
  return { ...first, puzzle, phase: "show", target, tidy: only(target) };
};

// Three small puzzles with the messy dots from the background.
export function Fidget() {
  const [game, setGame] = useState(first);
  const [confetti, setConfetti] = useState<Piece[]>([]);
  const [wrong, setWrong] = useState<number | null>(null);
  const latest = useRef(first);
  const dragging = useRef(false);
  const timer = useRef(0);
  const { puzzle, phase, tidy, path } = game;
  const text = puzzles[puzzle];

  useEffect(() => () => clearTimeout(timer.current), []);

  const update = (changes: Partial<Game>) => {
    latest.current = { ...latest.current, ...changes };
    setGame(latest.current);
  };

  const hideSoon = (ms: number) => {
    timer.current = window.setTimeout(() => {
      setWrong(null);
      update({ phase: "play", tidy: all(false) });
    }, ms);
  };

  const start = (next: number) => {
    clearTimeout(timer.current);
    haptic();
    setConfetti([]);
    setWrong(null);
    update(deal(next));
    if (latest.current.phase === "show") hideSoon(2000);
  };

  const win = () => {
    haptic([15, 50, 15, 50, 40]);
    update({ phase: "solved", tidy: all(true) });
    setConfetti(
      Array.from({ length: 44 }, (_, i) => ({
        left: 10 + Math.random() * 80,
        x: (Math.random() - 0.5) * 260,
        y: -90 - Math.random() * 170,
        spin: (Math.random() - 0.5) * 1400,
        delay: Math.random() * 180,
        color: colors[i % colors.length],
      })),
    );
  };

  const connect = (i: number, isDrag: boolean) => {
    const { path, phase } = latest.current;
    const last = path.at(-1);
    if (phase !== "play" || i === last) return;
    let next: number[];
    if (path.includes(i)) {
      // Going back one dot undoes it. A tap can go back further.
      if (isDrag && path.at(-2) !== i) return;
      next = path.slice(0, path.indexOf(i) + 1);
    } else {
      const added = last === undefined ? [i] : between(last, i);
      if (!added.length || added.some((dot) => path.includes(dot))) return;
      next = [...path, ...added];
    }
    haptic(8);
    update({ path: next, tidy: only(next) });
    if (next.length === COUNT) win();
  };

  const tap = (i: number) => {
    const { tidy, phase, target } = latest.current;
    if (phase !== "play") return;
    if (puzzle === RIPPLE) {
      haptic();
      const next = ripple(tidy, i);
      update({ tidy: next });
      if (next.every(Boolean)) win();
    } else if (!target.includes(i)) {
      // Shows the pattern again after a mistake.
      haptic([30, 40, 30]);
      setWrong(i);
      update({ phase: "show", tidy: only(target) });
      hideSoon(1500);
    } else if (!tidy[i]) {
      haptic();
      const next = tidy.with(i, true);
      update({ tidy: next });
      if (target.every((dot) => next[dot])) win();
    }
  };

  const drag = (e: React.PointerEvent, isDrag: boolean) => {
    const cell = document.elementFromPoint(e.clientX, e.clientY)?.closest<HTMLElement>("[data-dot]");
    if (cell) connect(Number(cell.dataset.dot), isDrag);
  };
  const stop = () => {
    dragging.current = false;
  };

  return (
    <div className="fidget">
      <div className="fidget-text" aria-live="polite">
        <p className="text-sm text-[#c9d4ff]">
          Puzzle {puzzle + 1} of {puzzles.length} · {phase === "solved" ? "Solved!" : text.name}
        </p>
        <p className="mt-1 max-w-[32em]">{phase === "solved" ? text.solved : text.hint}</p>
        <div className="mt-3 flex flex-wrap items-center gap-2">
          {phase === "solved" ? (
            <a href={profile.contacts[0].href} className="fidget-button fidget-button-main">
              <Coffee size={16} aria-hidden="true" />
              Coffee?
            </a>
          ) : (
            <button type="button" className="fidget-button" onClick={() => start(puzzle)}>
              <RotateCcw size={16} aria-hidden="true" />
              Start over
            </button>
          )}
          <button type="button" className="fidget-button" onClick={() => start((puzzle + 1) % puzzles.length)}>
            <SkipForward size={16} aria-hidden="true" />
            {phase === "solved" ? "Next puzzle" : "Skip"}
          </button>
        </div>
      </div>

      <div className="relative">
        <div
          className={`fidget-board ${phase === "solved" ? "fidget-done" : ""}`}
          style={puzzle === LINE && phase === "play" ? { touchAction: "none" } : undefined}
          onPointerDown={(e) => {
            if (puzzle !== LINE || e.button !== 0) return;
            e.currentTarget.setPointerCapture(e.pointerId);
            dragging.current = true;
            drag(e, false);
          }}
          onPointerMove={(e) => dragging.current && drag(e, true)}
          onPointerUp={stop}
          onPointerCancel={stop}
        >
          <svg viewBox={`0 0 ${COLS} ${COUNT / COLS}`} className="fidget-line" aria-hidden="true">
            <polyline points={path.map((i) => `${col(i) + 0.5},${row(i) + 0.5}`).join(" ")} />
          </svg>
          {tidy.map((on, i) => (
            <button
              key={i}
              type="button"
              data-dot={i}
              aria-label={`Dot ${i + 1}, ${on ? "tidy" : "messy"}`}
              className="fidget-cell"
              // The line follows the pointer, so there only the keyboard uses the click.
              onClick={(e) => (puzzle !== LINE ? tap(i) : e.detail === 0 && connect(i, false))}
            >
              <span
                className={`fidget-dot ${on ? "fidget-on" : ""} ${wrong === i ? "fidget-wrong" : ""}`}
                style={{ "--x": offset(i * i * 1.7 + 1), "--y": offset(i * i * 2.9 + 4), "--i": i } as React.CSSProperties}
              />
            </button>
          ))}
        </div>
        {confetti.map((piece, i) => (
          <span
            key={i}
            aria-hidden="true"
            className="confetti"
            style={
              {
                left: `${piece.left}%`,
                background: piece.color,
                animationDelay: `${piece.delay}ms`,
                "--x": `${piece.x}px`,
                "--y": `${piece.y}px`,
                "--spin": `${piece.spin}deg`,
              } as React.CSSProperties
            }
          />
        ))}
      </div>
    </div>
  );
}

"use client";

import React, { useState, useEffect, useCallback } from "react";
import { motion } from "framer-motion";
import { ArrowUpRight, RotateCcw, Check } from "lucide-react";

export type ArcadeGameId = "brainsweep" | "tilecraft" | "stackfour";

interface ArcadeProps {
  completedGames: ArcadeGameId[];
  onGameComplete: (game: ArcadeGameId) => void;
}

/* =====================================================================
   1. BRAINSWEEP MICRO-DEMO — Tap 1 -> 2 -> 3 -> 4 against a live clock
   ===================================================================== */
const BRAINSWEEP_LAYOUTS: number[][] = [
  [7, 2, 9, 4, 1, 6, 8, 5, 3],
  [5, 8, 1, 3, 9, 2, 6, 4, 7],
  [3, 6, 4, 9, 2, 8, 1, 7, 5],
];

function BrainSweepMicro({
  completed,
  onComplete,
}: {
  completed: boolean;
  onComplete: () => void;
}) {
  const [layoutIdx, setLayoutIdx] = useState(0);
  const [nextTarget, setNextTarget] = useState(1);
  const [startTime, setStartTime] = useState<number | null>(null);
  const [elapsedMs, setElapsedMs] = useState(0);
  const [wrongNum, setWrongNum] = useState<number | null>(null);

  const grid = BRAINSWEEP_LAYOUTS[layoutIdx];
  const isFinished = nextTarget > 4;

  useEffect(() => {
    if (startTime === null || isFinished) return;
    const id = window.setInterval(() => {
      setElapsedMs(Date.now() - startTime);
    }, 50);
    return () => window.clearInterval(id);
  }, [startTime, isFinished]);

  const handleTap = (num: number) => {
    if (isFinished) return;
    if (num === nextTarget) {
      if (nextTarget === 1) {
        setStartTime(Date.now());
      }
      if (nextTarget === 4) {
        const finalMs = startTime ? Date.now() - startTime : 420;
        setElapsedMs(finalMs);
        setNextTarget(5);
        onComplete();
      } else {
        setNextTarget(nextTarget + 1);
      }
      setWrongNum(null);
    } else {
      setWrongNum(num);
      window.setTimeout(() => setWrongNum(null), 220);
    }
  };

  const reset = () => {
    setLayoutIdx((prev) => (prev + 1) % BRAINSWEEP_LAYOUTS.length);
    setNextTarget(1);
    setStartTime(null);
    setElapsedMs(0);
    setWrongNum(null);
  };

  return (
    <div className="rounded-lg bg-console-surface border border-console-line p-5 sm:p-6 flex flex-col justify-between gap-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-console-text">BrainSweep</h3>
            <p className="text-sm text-console-muted mt-1 leading-relaxed">
              A 60-second number extraction puzzle and embeddable engagement
              widget. Spot, flick, beat your best—works offline.
            </p>
          </div>
          {completed && (
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium px-2.5 py-1 rounded-sm bg-success-bg text-success shrink-0">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Cleared
            </span>
          )}
        </div>

        {/* Live Playable 3x3 Number Grid */}
        <div className="mt-5 rounded-md bg-console-bg border border-console-line p-4">
          <div className="flex items-center justify-between text-xs font-mono text-console-muted mb-3 tabular-nums">
            <span>
              {isFinished
                ? `Cleared 1–4 in ${(elapsedMs / 1000).toFixed(2)}s`
                : `Mini-test: tap ${nextTarget} next (1 to 4)`}
            </span>
            <button
              type="button"
              onClick={reset}
              aria-label="Shuffle BrainSweep mini-test"
              className="kubo-key inline-flex items-center gap-1 min-h-[32px] px-2 rounded-sm text-console-muted hover:text-console-text"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Shuffle</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {grid.map((num) => {
              const cleared = num < nextTarget && num <= 4;
              const isWrong = wrongNum === num;
              return (
                <button
                  key={num}
                  type="button"
                  onClick={() => handleTap(num)}
                  disabled={cleared}
                  className={`kubo-key min-h-[48px] rounded-sm font-mono text-base font-semibold tabular-nums border ${
                    cleared
                      ? "bg-console-bg border-console-line text-console-muted opacity-45 cursor-default"
                      : isWrong
                      ? "bg-danger-bg border-danger text-danger"
                      : "bg-console-surface border-console-line text-console-text hover:border-console-accent"
                  }`}
                >
                  {num}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        <span className="font-mono text-xs text-console-muted">
          brainsweep.madebykubo.com
        </span>
        <a
          href="https://brainsweep.madebykubo.com"
          target="_blank"
          rel="noopener noreferrer"
          className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-console-text text-console-bg hover:bg-highlight-bg font-semibold text-sm"
        >
          <span>Play BrainSweep</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/* =====================================================================
   2. TILECRAFT MICRO-DEMO — Tactile 3x3 sliding puzzle (2 moves to win)
   ===================================================================== */
const SOLVED_TILES = [1, 2, 3, 4, 5, 6, 7, 8, 0];
const INITIAL_TILES = [1, 2, 3, 4, 5, 6, 0, 7, 8]; // 2 slides to solve
const SCRAMBLED_TILES = [1, 2, 3, 4, 0, 5, 7, 8, 6]; // 3 slides to solve

function TileCraftMicro({
  completed,
  onComplete,
}: {
  completed: boolean;
  onComplete: () => void;
}) {
  const [tiles, setTiles] = useState<number[]>(INITIAL_TILES);
  const [moves, setMoves] = useState(0);

  const isSolved = tiles.every((val, i) => val === SOLVED_TILES[i]);

  const handleSlide = useCallback(
    (index: number) => {
      const emptyIdx = tiles.indexOf(0);
      const row = Math.floor(index / 3);
      const col = index % 3;
      const eRow = Math.floor(emptyIdx / 3);
      const eCol = emptyIdx % 3;

      const isAdjacent = Math.abs(row - eRow) + Math.abs(col - eCol) === 1;
      if (!isAdjacent) return;

      const next = [...tiles];
      next[emptyIdx] = tiles[index];
      next[index] = 0;
      setTiles(next);
      setMoves((m) => m + 1);

      if (next.every((val, i) => val === SOLVED_TILES[i])) {
        onComplete();
      }
    },
    [tiles, onComplete]
  );

  const reset = () => {
    setTiles(isSolved ? SCRAMBLED_TILES : INITIAL_TILES);
    setMoves(0);
  };

  return (
    <div className="rounded-lg bg-console-surface border border-console-line p-5 sm:p-6 flex flex-col justify-between gap-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-console-text">TileCraft</h3>
            <p className="text-sm text-console-muted mt-1 leading-relaxed">
              Sliding tile puzzle (3×3, 4×4, 5×5) with an A* hint solver, custom
              photo cropper, community marketplace, and offline PWA mode.
            </p>
          </div>
          {completed && (
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium px-2.5 py-1 rounded-sm bg-success-bg text-success shrink-0">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Solved
            </span>
          )}
        </div>

        {/* Live Playable 3x3 Sliding Tile Board */}
        <div className="mt-5 rounded-md bg-console-bg border border-console-line p-4">
          <div className="flex items-center justify-between text-xs font-mono text-console-muted mb-3 tabular-nums">
            <span>
              {isSolved
                ? `Solved in ${moves} ${moves === 1 ? "move" : "moves"}`
                : `Slide tiles into 1–8 order (${moves} moves)`}
            </span>
            <button
              type="button"
              onClick={reset}
              aria-label="Scramble TileCraft mini-board"
              className="kubo-key inline-flex items-center gap-1 min-h-[32px] px-2 rounded-sm text-console-muted hover:text-console-text"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{isSolved ? "Again" : "Reset"}</span>
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2">
            {tiles.map((val, idx) =>
              val === 0 ? (
                <div
                  key="empty-slot"
                  aria-hidden="true"
                  className="min-h-[48px] rounded-sm border border-dashed border-console-line bg-console-bg"
                />
              ) : (
                <motion.button
                  key={val}
                  layout
                  transition={{ duration: 0.2, ease: [0.2, 0.8, 0.2, 1] }}
                  type="button"
                  onClick={() => handleSlide(idx)}
                  aria-label={`Slide tile ${val}`}
                  className={`kubo-key min-h-[48px] rounded-sm font-mono text-base font-semibold tabular-nums border ${
                    isSolved
                      ? "bg-success-bg border-success text-success"
                      : "bg-console-surface border-console-line text-console-text hover:border-console-accent"
                  }`}
                >
                  {val}
                </motion.button>
              )
            )}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        <span className="font-mono text-xs text-console-muted">
          tilecraft.madebykubo.com
        </span>
        <a
          href="https://tilecraft.madebykubo.com"
          target="_blank"
          rel="noopener noreferrer"
          className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-console-text text-console-bg hover:bg-highlight-bg font-semibold text-sm"
        >
          <span>Play TileCraft</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

/* =====================================================================
   3. STACK FOUR MICRO-DEMO — 5x4 "Find the winning column in 1 move"
   ===================================================================== */
// 0 = empty, 1 = player (blue), 2 = opponent (slate-white)
// Row 0 is top, Row 3 is bottom.
// Winning move: Column 3 (0-indexed) completes horizontal 4-in-a-row on row 3 (cols 0,1,2,3)
const INITIAL_STACK_BOARD: number[][] = [
  [0, 0, 0, 0, 0],
  [0, 2, 0, 0, 0],
  [2, 1, 2, 0, 0],
  [1, 1, 1, 0, 2],
];

function checkWin(board: number[][], player: number): [number, number][] | null {
  const rows = board.length;
  const cols = board[0].length;
  const dirs = [
    [0, 1],
    [1, 0],
    [1, 1],
    [1, -1],
  ];
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (board[r][c] !== player) continue;
      for (const [dr, dc] of dirs) {
        const line: [number, number][] = [[r, c]];
        for (let k = 1; k < 4; k++) {
          const nr = r + dr * k;
          const nc = c + dc * k;
          if (
            nr >= 0 &&
            nr < rows &&
            nc >= 0 &&
            nc < cols &&
            board[nr][nc] === player
          ) {
            line.push([nr, nc]);
          }
        }
        if (line.length === 4) return line;
      }
    }
  }
  return null;
}

function StackFourMicro({
  completed,
  onComplete,
}: {
  completed: boolean;
  onComplete: () => void;
}) {
  const [board, setBoard] = useState<number[][]>(() =>
    INITIAL_STACK_BOARD.map((r) => [...r])
  );
  const [winCells, setWinCells] = useState<[number, number][] | null>(null);
  const [statusMsg, setStatusMsg] = useState("Drop one disc to line up four");

  const handleColumnDrop = (col: number) => {
    if (winCells) return;
    let targetRow = -1;
    for (let r = board.length - 1; r >= 0; r--) {
      if (board[r][col] === 0) {
        targetRow = r;
        break;
      }
    }
    if (targetRow === -1) return;

    const next = board.map((r) => [...r]);
    next[targetRow][col] = 1;
    setBoard(next);

    const win = checkWin(next, 1);
    if (win) {
      setWinCells(win);
      setStatusMsg("Four in a row. Table claimed.");
      onComplete();
    } else {
      setStatusMsg("Close—try another column or reset.");
    }
  };

  const reset = () => {
    setBoard(INITIAL_STACK_BOARD.map((r) => [...r]));
    setWinCells(null);
    setStatusMsg("Drop one disc to line up four");
  };

  const isWinCell = (r: number, c: number) =>
    winCells?.some(([wr, wc]) => wr === r && wc === c) ?? false;

  return (
    <div className="rounded-lg bg-console-surface border border-console-line p-5 sm:p-6 flex flex-col justify-between gap-6">
      <div>
        <div className="flex items-start justify-between gap-3">
          <div>
            <h3 className="text-xl font-bold text-console-text">Stack Four</h3>
            <p className="text-sm text-console-muted mt-1 leading-relaxed">
              Tabletop Connect Four with 4 AI levels, Daily Puzzles, 2-Player
              Pass &amp; Play, online room codes, replay review, and offline PWA
              play.
            </p>
          </div>
          {completed && (
            <span className="inline-flex items-center gap-1 font-mono text-xs font-medium px-2.5 py-1 rounded-sm bg-success-bg text-success shrink-0">
              <Check className="w-3.5 h-3.5" aria-hidden="true" />
              Won
            </span>
          )}
        </div>

        {/* Live Playable 5x4 Connect Four Puzzle */}
        <div className="mt-5 rounded-md bg-console-bg border border-console-line p-4">
          <div className="flex items-center justify-between text-xs font-mono text-console-muted mb-3">
            <span>{statusMsg}</span>
            <button
              type="button"
              onClick={reset}
              aria-label="Reset Stack Four puzzle"
              className="kubo-key inline-flex items-center gap-1 min-h-[32px] px-2 rounded-sm text-console-muted hover:text-console-text"
            >
              <RotateCcw className="w-3.5 h-3.5" aria-hidden="true" />
              <span>Reset</span>
            </button>
          </div>

          <div className="grid grid-cols-5 gap-2">
            {[0, 1, 2, 3, 4].map((col) => {
              const colFull = board[0][col] !== 0;
              return (
                <button
                  key={col}
                  type="button"
                  onClick={() => handleColumnDrop(col)}
                  disabled={colFull || Boolean(winCells)}
                  aria-label={`Drop disc in column ${col + 1}`}
                  className="kubo-key p-1.5 rounded-sm bg-console-surface border border-console-line hover:border-console-accent disabled:opacity-70 flex flex-col gap-1.5 items-center"
                >
                  {board.map((row, rIdx) => {
                    const cell = row[col];
                    const won = isWinCell(rIdx, col);
                    return (
                      <div
                        key={rIdx}
                        className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-console-bg border border-console-line flex items-center justify-center overflow-hidden"
                      >
                        {cell !== 0 && (
                          <motion.span
                            initial={{ y: -12, opacity: 0.4 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{
                              duration: 0.2,
                              ease: [0.2, 0.8, 0.2, 1],
                            }}
                            className={`w-5 h-5 sm:w-6 sm:h-6 rounded-full block ${
                              cell === 1
                                ? won
                                  ? "bg-console-accent ring-2 ring-white"
                                  : "bg-console-accent"
                                : "bg-console-muted"
                            }`}
                          />
                        )}
                      </div>
                    );
                  })}
                </button>
              );
            })}
          </div>
        </div>
      </div>

      <div className="flex items-center justify-between gap-3 pt-2">
        <span className="font-mono text-xs text-console-muted">
          stackfour.madebykubo.com
        </span>
        <a
          href="https://stackfour.madebykubo.com"
          target="_blank"
          rel="noopener noreferrer"
          className="kubo-key inline-flex items-center gap-1.5 min-h-[44px] px-4 rounded-sm bg-console-text text-console-bg hover:bg-highlight-bg font-semibold text-sm"
        >
          <span>Play Stack Four</span>
          <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
}

export function ArcadeSection({ completedGames, onGameComplete }: ArcadeProps) {
  return (
    <section
      id="arcade"
      className="console-zone bg-console-bg text-console-text py-20 sm:py-28"
    >
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div className="max-w-2xl">
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-console-text leading-tight">
              The Kubo Arcade: three browser games I built and shipped.
            </h2>
            <p className="mt-3 text-base sm:text-lg text-console-muted max-w-[60ch] leading-relaxed">
              Every game below runs live on its own domain and works offline.
              Try the playable 5-second test inside each console to stamp your
              Studio Pass, then open the full game.
            </p>
          </div>

          <div className="font-mono text-sm text-console-text bg-console-surface border border-console-line px-4 py-2.5 rounded-md self-start md:self-auto tabular-nums">
            Arcade challenges cleared: {completedGames.length} / 3
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <BrainSweepMicro
            completed={completedGames.includes("brainsweep")}
            onComplete={() => onGameComplete("brainsweep")}
          />
          <TileCraftMicro
            completed={completedGames.includes("tilecraft")}
            onComplete={() => onGameComplete("tilecraft")}
          />
          <StackFourMicro
            completed={completedGames.includes("stackfour")}
            onComplete={() => onGameComplete("stackfour")}
          />
        </div>
      </div>
    </section>
  );
}

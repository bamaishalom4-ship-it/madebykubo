"use client";

import React, { useState, useEffect, useCallback } from "react";
import { RotateCcw } from "lucide-react";

const BRAINSWEEP_LAYOUTS: number[][] = [
  [7, 2, 9, 4, 1, 6, 8, 5, 3],
  [5, 8, 1, 3, 9, 2, 6, 4, 7],
  [3, 6, 4, 9, 2, 8, 1, 7, 5],
];

export function BrainSweepMiniTest({ onComplete }: { onComplete: () => void }) {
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
      if (nextTarget === 1) setStartTime(Date.now());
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
    <div className="rounded-md bg-console-bg border border-console-line p-4">
      <div className="flex items-center justify-between text-xs font-mono text-console-muted mb-3 tabular-nums">
        <span>
          {isFinished
            ? `Cleared 1 to 4 in ${(elapsedMs / 1000).toFixed(2)}s`
            : `5-second test: tap ${nextTarget} next (1 to 4)`}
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
  );
}

const SOLVED_TILES = [1, 2, 3, 4, 5, 6, 7, 8, 0];
const INITIAL_TILES = [1, 2, 3, 4, 5, 6, 0, 7, 8];
const SCRAMBLED_TILES = [1, 2, 3, 4, 0, 5, 7, 8, 6];

export function TileCraftMiniTest({ onComplete }: { onComplete: () => void }) {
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

      if (Math.abs(row - eRow) + Math.abs(col - eCol) !== 1) return;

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
    <div className="rounded-md bg-console-bg border border-console-line p-4">
      <div className="flex items-center justify-between text-xs font-mono text-console-muted mb-3 tabular-nums">
        <span>
          {isSolved
            ? `Solved in ${moves} ${moves === 1 ? "move" : "moves"}`
            : `5-second test: slide tiles in order (${moves} moves)`}
        </span>
        <button
          type="button"
          onClick={reset}
          aria-label="Reset TileCraft mini-board"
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
            <button
              key={val}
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
            </button>
          )
        )}
      </div>
    </div>
  );
}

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

export function StackFourMiniTest({ onComplete }: { onComplete: () => void }) {
  const [board, setBoard] = useState<number[][]>(() =>
    INITIAL_STACK_BOARD.map((r) => [...r])
  );
  const [winCells, setWinCells] = useState<[number, number][] | null>(null);
  const [statusMsg, setStatusMsg] = useState("5-second test: drop 1 disc to win");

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
      setStatusMsg("Close. Try another column or reset.");
    }
  };

  const reset = () => {
    setBoard(INITIAL_STACK_BOARD.map((r) => [...r]));
    setWinCells(null);
    setStatusMsg("5-second test: drop 1 disc to win");
  };

  const isWinCell = (r: number, c: number) =>
    winCells?.some(([wr, wc]) => wr === r && wc === c) ?? false;

  return (
    <div className="rounded-md bg-console-bg border border-console-line p-4">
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

      <div className="grid grid-cols-5 gap-1.5 sm:gap-2">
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
                    className="w-6 h-6 sm:w-7 sm:h-7 rounded-full bg-console-bg border border-console-line flex items-center justify-center"
                  >
                    {cell !== 0 && (
                      <span
                        className={`w-4 h-4 sm:w-5 sm:h-5 rounded-full block transition-transform duration-200 ${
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
  );
}

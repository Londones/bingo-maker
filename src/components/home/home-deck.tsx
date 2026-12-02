"use client";

import React, { useState, useMemo } from "react";
import { motion } from "framer-motion";
import { ArrowRight, ChevronLeft, ChevronRight, Check, RotateCcw, Shuffle } from "lucide-react";
import { LatestBingosData, LatestBingosGrid } from "./latest-bingos-section";

interface HomeDeckProps {
  onCreateBingo: () => void;
  latestBingos: LatestBingosData;
}

interface SampleDeckCard {
  id: string;
  title: string;
  tag: string;
  bgStyle: React.CSSProperties;
  stampClass: string;
  winRingClass: string;
  cells: string[];
  defaultMarked: number[];
}

const WINNING_LINES = [
  [0, 1, 2],
  [3, 4, 5],
  [6, 7, 8],
  [0, 3, 6],
  [1, 4, 7],
  [2, 5, 8],
  [0, 4, 8],
  [2, 4, 6],
];

const STAMP_TILTS = [-8, 6, -5, 7, -4, 8, -7, 5, -6];

const FIRST_DECK_CARD: SampleDeckCard = {
  id: "watch-party",
  title: "Movie Night",
  tag: "Watch party",
  bgStyle: {
    backgroundColor: "#161024",
    backgroundImage:
      "radial-gradient(at 15% 15%, rgba(244, 114, 182, 0.62) 0px, transparent 55%), radial-gradient(at 85% 25%, rgba(251, 146, 60, 0.45) 0px, transparent 50%), radial-gradient(at 75% 88%, rgba(129, 140, 248, 0.6) 0px, transparent 55%)",
  },
  stampClass: "bg-pink-400 text-zinc-950",
  winRingClass: "ring-2 ring-amber-300",
  cells: [
    "Bad CGI",
    "Phone goes off",
    "Wild plot hole",
    "Slow clap",
    "FREE",
    "Jump scare",
    "Walks away cool",
    "Sequel bait",
    "Post-credits",
  ],
  defaultMarked: [0, 4],
};

const DECK_CARDS: SampleDeckCard[] = [
  FIRST_DECK_CARD,
  {
    id: "road-trip",
    title: "Highway Bingo",
    tag: "Road trip",
    bgStyle: {
      backgroundColor: "#0d1b1a",
      backgroundImage:
        "radial-gradient(at 18% 20%, rgba(45, 212, 191, 0.58) 0px, transparent 55%), radial-gradient(at 82% 82%, rgba(250, 204, 21, 0.5) 0px, transparent 55%)",
    },
    stampClass: "bg-teal-300 text-zinc-950",
    winRingClass: "ring-2 ring-yellow-300",
    cells: [
      "Missed exit",
      "Gas station snacks",
      "Kayak on roof",
      "Toll booth",
      "FREE",
      "Neon diner sign",
      "Yellow car",
      "Aux cord debate",
      "Surprise detour",
    ],
    defaultMarked: [1, 4],
  },
  {
    id: "game-night",
    title: "Game Night",
    tag: "Friends",
    bgStyle: {
      backgroundColor: "#21110d",
      backgroundImage:
        "radial-gradient(at 20% 18%, rgba(251, 146, 60, 0.62) 0px, transparent 55%), radial-gradient(at 85% 80%, rgba(244, 63, 94, 0.55) 0px, transparent 55%)",
    },
    stampClass: "bg-amber-300 text-zinc-950",
    winRingClass: "ring-2 ring-orange-200",
    cells: [
      "Reads rules twice",
      "Dice hits floor",
      "Shady trade",
      "Made-up house rule",
      "FREE",
      "Terrible bluff",
      "Tie breaker",
      "Snack refill",
      "Demands rematch",
    ],
    defaultMarked: [2, 4],
  },
];

export default function HomeDeck({ onCreateBingo, latestBingos }: HomeDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [markedByCard, setMarkedByCard] = useState<Record<string, number[]>>(() =>
    Object.fromEntries(DECK_CARDS.map((c) => [c.id, c.defaultMarked]))
  );

  const activeCard = DECK_CARDS[activeIndex] ?? FIRST_DECK_CARD;

  const activeWinningCells = useMemo(() => {
    const activeMarked = markedByCard[activeCard.id] ?? [];
    const win = new Set<number>();
    for (const line of WINNING_LINES) {
      if (line.every((idx) => activeMarked.includes(idx))) {
        line.forEach((idx) => win.add(idx));
      }
    }
    return win;
  }, [markedByCard, activeCard.id]);

  const cycleCard = (dir: 1 | -1) => {
    setActiveIndex((prev) => (prev + dir + DECK_CARDS.length) % DECK_CARDS.length);
  };

  const toggleCell = (cardId: string, cellIdx: number) => {
    setMarkedByCard((prev) => {
      const current = prev[cardId] ?? [];
      const next = current.includes(cellIdx) ? current.filter((i) => i !== cellIdx) : [...current, cellIdx];
      return { ...prev, [cardId]: next };
    });
  };

  const resetActiveCard = () => {
    setMarkedByCard((prev) => ({
      ...prev,
      [activeCard.id]: [4],
    }));
  };

const EASE_OUT = [0.22, 1, 0.36, 1] as const;

  return (
    <div className="w-full max-w-6xl mx-auto px-6 pt-8 pb-24">
      {/* Hero with Interactive Fanned Deck */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center py-8 lg:py-12">
        <div className="lg:col-span-5 space-y-6">
          <motion.h1
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, ease: EASE_OUT }}
            className="text-4xl sm:text-5xl lg:text-[3.5rem] font-bold tracking-[-0.03em] text-foreground leading-[1.06]"
          >
            Turn any night into a bingo card
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.05, ease: EASE_OUT }}
            className="text-base sm:text-lg text-muted-foreground leading-relaxed max-w-md"
          >
            Build a board in a minute, dial in the colors and stamps, and send the link to your group chat.
          </motion.p>

          {/* Primary & Secondary Actions (Keeping Pink-to-Orange Brand Gradient) */}
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.36, delay: 0.1, ease: EASE_OUT }}
            className="flex flex-wrap items-center gap-3 pt-2"
          >
            <button
              type="button"
              onClick={onCreateBingo}
              className="group inline-flex items-center justify-center gap-2 h-12 px-5 rounded-[10px] font-medium text-sm text-white bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-[filter,transform] duration-150"
            >
              <span>Make a card</span>
              <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-150 group-hover:translate-x-0.5" />
            </button>

            <a
              href="#recent-boards"
              className="inline-flex items-center justify-center h-12 px-5 rounded-[10px] font-medium text-sm text-foreground border border-border bg-card hover:bg-muted active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring transition-[background-color,transform] duration-150"
            >
              See what people made
            </a>
          </motion.div>

          {/* Deck Controls */}
          <div className="pt-6 flex items-center justify-between gap-4 max-w-sm">
            <div className="min-w-0">
              <div className="text-xs text-muted-foreground">Try clicking the board</div>
              <div className="text-sm font-medium text-foreground truncate mt-1">
                {activeCard.title}
                {activeWinningCells.size > 0 && (
                  <span className="ml-2 text-pink-500 dark:text-pink-400 font-medium">Bingo</span>
                )}
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={resetActiveCard}
                aria-label="Reset current sample card"
                className="h-9 w-9 rounded-lg border border-border bg-card hover:bg-muted active:scale-[0.97] flex items-center justify-center text-muted-foreground hover:text-foreground transition-[background-color,color,transform] duration-150"
              >
                <RotateCcw className="h-4 w-4 stroke-[1.5]" />
              </button>

              <button
                type="button"
                onClick={() => cycleCard(-1)}
                aria-label="Previous sample card"
                className="h-9 w-9 rounded-lg border border-border bg-card hover:bg-muted active:scale-[0.97] flex items-center justify-center text-foreground transition-[background-color,transform] duration-150"
              >
                <ChevronLeft className="h-4 w-4 stroke-[1.5]" />
              </button>

              <button
                type="button"
                onClick={() => cycleCard(1)}
                aria-label="Next sample card"
                className="h-9 px-3 rounded-lg border border-border bg-card hover:bg-muted active:scale-[0.97] flex items-center gap-1.5 text-xs font-medium text-foreground transition-[background-color,transform] duration-150"
              >
                <span>Next</span>
                <ChevronRight className="h-4 w-4 stroke-[1.5]" />
              </button>
            </div>
          </div>
        </div>

        {/* Interactive Fanned Card Stack (The Bright Focal Moment) */}
        <div className="lg:col-span-7 flex justify-center lg:justify-end">
          <div className="relative w-full max-w-[480px] h-[464px] sm:h-[512px] mx-6 sm:mx-8 lg:mx-0">
            {DECK_CARDS.map((card, idx) => {
              const offset = (idx - activeIndex + DECK_CARDS.length) % DECK_CARDS.length;
              const isFront = offset === 0;
              const marked = markedByCard[card.id] ?? [];

              const rotate = offset === 0 ? -1 : offset === 1 ? 6 : -7;
              const translateX = offset === 0 ? 0 : offset === 1 ? 32 : -28;
              const translateY = offset === 0 ? 0 : offset === 1 ? 16 : 24;
              const scale = offset === 0 ? 1 : offset === 1 ? 0.94 : 0.9;
              const zIndex = DECK_CARDS.length - offset;

              return (
                <motion.div
                  key={card.id}
                  animate={{
                    rotate,
                    x: translateX,
                    y: translateY,
                    scale,
                    opacity: isFront ? 1 : 0.78,
                  }}
                  whileHover={isFront ? undefined : { opacity: 0.92 }}
                  transition={{ duration: 0.34, ease: EASE_OUT }}
                  style={{ zIndex }}
                  onClick={() => {
                    if (!isFront) setActiveIndex(idx);
                  }}
                  className={`absolute inset-0 rounded-2xl border border-white/15 p-5 sm:p-6 shadow-2xl shadow-black/25 flex flex-col justify-between ${
                    isFront ? "cursor-default" : "cursor-pointer"
                  }`}
                >
                  <div className="absolute inset-0 rounded-2xl overflow-hidden -z-10" style={card.bgStyle} />

                  {/* Card Header */}
                  <div className="flex items-start justify-between text-white">
                    <div>
                      <div className="text-lg sm:text-xl font-medium tracking-[-0.01em]">{card.title}</div>
                      <div className="text-xs text-white/75 mt-1">{card.tag}</div>
                    </div>
                    <div className="text-xs font-mono tabular-nums text-white/85 bg-black/35 border border-white/15 rounded-md px-2 py-1">
                      {marked.length}/9
                    </div>
                  </div>

                  {/* 3x3 Playable Grid */}
                  <div className="grid grid-cols-3 gap-3 my-4 flex-1">
                    {card.cells.map((cell, cellIdx) => {
                      const isMarked = marked.includes(cellIdx);
                      const isWin = isFront && activeWinningCells.has(cellIdx);
                      const tilt = STAMP_TILTS[cellIdx] ?? 0;

                      return (
                        <button
                          key={cell}
                          type="button"
                          disabled={!isFront}
                          onClick={() => toggleCell(card.id, cellIdx)}
                          className={`relative rounded-[10px] border border-white/15 bg-black/30 p-2 flex items-center justify-center text-center text-white transition-[background-color,transform] duration-150 ${
                            isFront ? "hover:bg-black/45 active:scale-[0.97]" : ""
                          } ${isWin ? card.winRingClass : ""}`}
                        >
                          <span
                            className={`text-xs sm:text-sm font-medium leading-snug select-none transition-opacity duration-150 ${
                              isMarked ? "opacity-35" : "opacity-95"
                            } ${cellIdx === 4 ? "font-mono text-xs" : ""}`}
                          >
                            {cell}
                          </span>

                          {isMarked && (
                            <motion.span
                              initial={{ scale: 0.7, rotate: tilt - 10, opacity: 0 }}
                              animate={{ scale: 1, rotate: tilt, opacity: 1 }}
                              transition={{ duration: 0.2, ease: EASE_OUT }}
                              className={`absolute inset-0 m-auto h-11 w-11 sm:h-12 sm:w-12 rounded-lg flex items-center justify-center shadow-md ${card.stampClass}`}
                            >
                              <Check className="h-5 w-5 sm:h-6 sm:w-6 stroke-[2.5]" />
                            </motion.span>
                          )}
                        </button>
                      );
                    })}
                  </div>

                  {/* Card Footer */}
                  <div className="text-xs text-white/80 flex items-center justify-between">
                    <span>
                      {!isFront
                        ? "Click to pull to front"
                        : activeWinningCells.size > 0
                          ? "Bingo — line complete"
                          : "Tap any square to stamp it"}
                    </span>
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        cycleCard(1);
                      }}
                      className="inline-flex items-center gap-1.5 text-white/85 hover:text-white transition-colors duration-150"
                    >
                      <Shuffle className="h-3.5 w-3.5 stroke-[1.5]" />
                      <span>Swap card</span>
                    </button>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Recent Boards */}
      <section id="recent-boards" className="mt-14">
        <div className="mb-8">
          <h2 className="text-2xl sm:text-3xl font-bold tracking-[-0.02em] text-foreground">Recent boards</h2>
        </div>

        <LatestBingosGrid data={latestBingos} />

        {/* Lean Bottom Callout */}
        <div className="mt-16 pt-8 border-t border-border flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
          <p className="text-lg font-medium tracking-[-0.01em] text-foreground">
            Got an idea for a board?
          </p>

          <button
            type="button"
            onClick={onCreateBingo}
            className="group inline-flex items-center justify-center gap-2 h-11 px-5 rounded-[10px] font-medium text-sm text-white bg-gradient-to-r from-pink-500 via-rose-500 to-orange-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.22)] hover:brightness-105 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pink-400 focus-visible:ring-offset-2 focus-visible:ring-offset-background transition-[filter,transform] duration-150 shrink-0"
          >
            <span>Make a card</span>
            <ArrowRight className="h-4 w-4 stroke-[1.5] transition-transform duration-150 group-hover:translate-x-0.5" />
          </button>
        </div>
      </section>
    </div>
  );
}

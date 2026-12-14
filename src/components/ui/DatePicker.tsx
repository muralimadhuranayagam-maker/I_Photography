"use client";

import React, { useEffect, useMemo, useRef, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { CalendarDays, ChevronLeft, ChevronRight } from "lucide-react";

/** "YYYY-MM-DD" in local time, the same format a native date input uses. */
function toKey(d: Date) {
  const m = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${m}-${day}`;
}

function fromKey(key: string): Date | null {
  const m = /^(\d{4})-(\d{2})-(\d{2})$/.exec(key);
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
}

function addDays(d: Date, n: number) {
  return new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
}

interface DatePickerProps {
  id: string;
  value: string;
  onChange: (value: string) => void;
  locale: "en" | "ta";
  placeholder: string;
  labels: { clear: string; today: string; prev: string; next: string };
}

export function DatePicker({ id, value, onChange, locale, placeholder, labels }: DatePickerProps) {
  const intl = locale === "ta" ? "ta-IN" : "en-IN";
  const selected = fromKey(value);
  const today = useMemo(() => {
    const n = new Date();
    return new Date(n.getFullYear(), n.getMonth(), n.getDate());
  }, []);

  const [open, setOpen] = useState(false);
  const [view, setView] = useState(() => selected ?? today); // any day in the month shown
  const [focusKey, setFocusKey] = useState(() => toKey(selected ?? today));
  const [dir, setDir] = useState(0);
  const rootRef = useRef<HTMLDivElement>(null);
  const gridRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);

  const monthTitle = new Intl.DateTimeFormat(intl, { month: "long" }).format(view);
  const weekdays = useMemo(() => {
    const f = new Intl.DateTimeFormat(intl, { weekday: "narrow" });
    // 2023-01-01 was a Sunday
    return Array.from({ length: 7 }, (_, i) => f.format(new Date(2023, 0, 1 + i)));
  }, [intl]);
  const display = selected
    ? new Intl.DateTimeFormat(intl, { weekday: "short", day: "numeric", month: "short", year: "numeric" }).format(selected)
    : "";

  const first = new Date(view.getFullYear(), view.getMonth(), 1);
  const start = addDays(first, -first.getDay());
  const days = Array.from({ length: 42 }, (_, i) => addDays(start, i));
  const canGoBack = view.getFullYear() * 12 + view.getMonth() > today.getFullYear() * 12 + today.getMonth();

  const openPicker = () => {
    const base = selected ?? today;
    setView(base);
    setFocusKey(toKey(base));
    setDir(0);
    setOpen(true);
  };

  const shiftMonth = (n: number) => {
    setDir(n);
    setView((v) => new Date(v.getFullYear(), v.getMonth() + n, 1));
  };

  const pick = (d: Date) => {
    onChange(toKey(d));
    setOpen(false);
    triggerRef.current?.focus();
  };

  // Close on outside click
  useEffect(() => {
    if (!open) return;
    const onDown = (e: PointerEvent) => {
      if (!rootRef.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("pointerdown", onDown);
    return () => document.removeEventListener("pointerdown", onDown);
  }, [open]);

  // Keep keyboard focus on the active day
  useEffect(() => {
    if (!open) return;
    const btn = gridRef.current?.querySelector<HTMLButtonElement>(`[data-key="${focusKey}"]`);
    btn?.focus({ preventScroll: true });
  }, [open, focusKey, view]);

  const onGridKey = (e: React.KeyboardEvent) => {
    const cur = fromKey(focusKey) ?? today;
    const move: Record<string, number> = { ArrowLeft: -1, ArrowRight: 1, ArrowUp: -7, ArrowDown: 7 };
    if (e.key in move) {
      e.preventDefault();
      const next = addDays(cur, move[e.key]);
      if (next < today) return;
      if (next.getMonth() !== view.getMonth()) shiftMonth(next > cur ? 1 : -1);
      setFocusKey(toKey(next));
    } else if (e.key === "Escape") {
      e.preventDefault();
      setOpen(false);
      triggerRef.current?.focus();
    }
  };

  return (
    <div ref={rootRef} className="relative">
      <button
        ref={triggerRef}
        id={id}
        type="button"
        aria-haspopup="dialog"
        aria-expanded={open}
        onClick={() => (open ? setOpen(false) : openPicker())}
        className="bk-input dp-trigger"
        data-empty={!selected}
      >
        <span className="truncate">{display || placeholder}</span>
        <CalendarDays className="h-4 w-4 shrink-0 text-[#8a8a8a]" />
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            role="dialog"
            aria-label={placeholder}
            initial={{ opacity: 0, y: -6, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
            className="dp-pop"
          >
            <div className="dp-head">
              <div className="dp-title">
                <span className="dp-month">{monthTitle}</span>
                <span className="dp-year">{view.getFullYear()}</span>
              </div>
              <div className="flex gap-1.5">
                <button type="button" className="dp-nav" onClick={() => shiftMonth(-1)} disabled={!canGoBack} aria-label={labels.prev}>
                  <ChevronLeft className="h-4 w-4" />
                </button>
                <button type="button" className="dp-nav" onClick={() => shiftMonth(1)} aria-label={labels.next}>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>

            <div className="dp-week" aria-hidden="true">
              {weekdays.map((w, i) => (
                <span key={i}>{w}</span>
              ))}
            </div>

            <div className="overflow-hidden">
              <AnimatePresence mode="popLayout" initial={false} custom={dir}>
                <motion.div
                  key={`${view.getFullYear()}-${view.getMonth()}`}
                  ref={gridRef}
                  role="group"
                  onKeyDown={onGridKey}
                  custom={dir}
                  initial={{ opacity: 0, x: dir * 24 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: dir * -24 }}
                  transition={{ duration: 0.22, ease: [0.2, 0.8, 0.2, 1] }}
                  className="dp-grid"
                >
                  {days.map((d) => {
                    const key = toKey(d);
                    const outside = d.getMonth() !== view.getMonth();
                    const past = d < today;
                    const isSel = value === key;
                    const isToday = key === toKey(today);
                    return (
                      <button
                        key={key}
                        type="button"
                        data-key={key}
                        tabIndex={key === focusKey ? 0 : -1}
                        disabled={past}
                        aria-pressed={isSel}
                        aria-label={new Intl.DateTimeFormat(intl, { dateStyle: "full" }).format(d)}
                        onClick={() => pick(d)}
                        className="dp-day"
                        data-outside={outside}
                        data-today={isToday}
                        data-selected={isSel}
                      >
                        {d.getDate()}
                      </button>
                    );
                  })}
                </motion.div>
              </AnimatePresence>
            </div>

            <div className="dp-foot">
              <button
                type="button"
                className="dp-link"
                onClick={() => {
                  onChange("");
                  setOpen(false);
                }}
              >
                {labels.clear}
              </button>
              <button type="button" className="dp-today" onClick={() => pick(today)}>
                {labels.today}
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

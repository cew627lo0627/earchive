"use client";

import { useState, useMemo, useEffect } from "react";
import Link from "next/link";
import { getRecordsByMonth } from "@/lib/storage";
import type { MusicRecord } from "@/types";

const WEEKDAYS = ["일", "월", "화", "수", "목", "금", "토"];

function getDaysInMonth(year: number, month: number) {
  const first = new Date(year, month - 1, 1);
  const last = new Date(year, month, 0);
  const startPad = first.getDay();
  const daysInMonth = last.getDate();
  const totalCells = startPad + daysInMonth;
  const rows = Math.ceil(totalCells / 7);
  const grid: (number | null)[] = [];
  for (let i = 0; i < startPad; i++) grid.push(null);
  for (let d = 1; d <= daysInMonth; d++) grid.push(d);
  const rest = rows * 7 - grid.length;
  for (let i = 0; i < rest; i++) grid.push(null);
  return grid;
}

function CalendarCell({
  year,
  month,
  day,
  records,
}: {
  year: number;
  month: number;
  day: number | null;
  records: MusicRecord[];
}) {
  if (day === null) {
    return <div className="aspect-square min-h-[60px] bg-dark-bg rounded-lg" />;
  }
  const dateStr = `${year}-${String(month).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
  const dayRecords = records.filter((r) => r.date === dateStr);
  const displayRecords = dayRecords.slice(0, 4);

  return (
    <div className="aspect-square min-h-[60px] bg-dark-card border border-dark-border rounded-lg p-0.5 overflow-hidden flex flex-wrap content-start gap-0.5 relative">
      {displayRecords.length === 0 && (
        <span className="text-xs text-dark-muted w-full text-center pt-2">{day}</span>
      )}
      {displayRecords.length === 1 && (
        <>
          <span className="absolute top-0.5 left-0.5 text-xs text-dark-muted z-10">{day}</span>
          <img
            src={displayRecords[0].artworkUrl100.replace("100x100", "80x80")}
            alt=""
            className="absolute inset-0 w-full h-full object-cover rounded"
          />
        </>
      )}
      {displayRecords.length === 2 && (
        <>
          <span className="absolute top-0.5 left-0.5 text-xs text-dark-muted z-10">{day}</span>
          <img
            src={displayRecords[0].artworkUrl100.replace("100x100", "80x80")}
            alt=""
            className="w-1/2 h-1/2 object-cover rounded-sm"
          />
          <img
            src={displayRecords[1].artworkUrl100.replace("100x100", "80x80")}
            alt=""
            className="w-1/2 h-1/2 object-cover rounded-sm"
          />
        </>
      )}
      {displayRecords.length === 3 && (
        <>
          <span className="absolute top-0.5 left-0.5 text-xs text-dark-muted z-10">{day}</span>
          <img
            src={displayRecords[0].artworkUrl100.replace("100x100", "80x80")}
            alt=""
            className="w-full h-1/2 object-cover rounded-sm"
          />
          <img
            src={displayRecords[1].artworkUrl100.replace("100x100", "80x80")}
            alt=""
            className="w-1/2 h-1/2 object-cover rounded-sm"
          />
          <img
            src={displayRecords[2].artworkUrl100.replace("100x100", "80x80")}
            alt=""
            className="w-1/2 h-1/2 object-cover rounded-sm"
          />
        </>
      )}
      {displayRecords.length === 4 && (
        <>
          <span className="absolute top-0.5 left-0.5 text-xs text-dark-muted z-10">{day}</span>
          {displayRecords.map((r) => (
            <img
              key={r.id}
              src={r.artworkUrl100.replace("100x100", "80x80")}
              alt=""
              className="w-1/2 h-1/2 object-cover rounded-sm"
            />
          ))}
        </>
      )}
    </div>
  );
}

export default function CalendarPage() {
  const today = new Date();
  const [year, setYear] = useState(today.getFullYear());
  const [month, setMonth] = useState(today.getMonth() + 1);
  const [records, setRecords] = useState<MusicRecord[]>([]);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setRecords(getRecordsByMonth(year, month));
    }
  }, [year, month]);

  const grid = useMemo(() => getDaysInMonth(year, month), [year, month]);

  const prevMonth = () => {
    if (month === 1) {
      setMonth(12);
      setYear((y) => y - 1);
    } else {
      setMonth((m) => m - 1);
    }
  };

  const nextMonth = () => {
    if (month === 12) {
      setMonth(1);
      setYear((y) => y + 1);
    } else {
      setMonth((m) => m + 1);
    }
  };

  return (
    <main className="min-h-screen bg-dark-bg p-4 pb-8">
      <header className="flex items-center justify-between mb-6">
        <Link
          href="/"
          className="p-2 rounded-lg text-dark-muted hover:text-white hover:bg-dark-card"
          aria-label="홈"
        >
          ←
        </Link>
        <h1 className="text-xl font-semibold text-white">월간 캘린더</h1>
        <div className="w-10" />
      </header>

      <div className="flex items-center justify-between mb-4">
        <button
          type="button"
          onClick={prevMonth}
          className="p-2 rounded-lg text-dark-muted hover:text-white hover:bg-dark-card"
          aria-label="이전 달"
        >
          ‹
        </button>
        <p className="text-lg font-medium text-white">
          {year}년 {month}월
        </p>
        <button
          type="button"
          onClick={nextMonth}
          className="p-2 rounded-lg text-dark-muted hover:text-white hover:bg-dark-card"
          aria-label="다음 달"
        >
          ›
        </button>
      </div>

      <div className="grid grid-cols-7 gap-1 mb-2">
        {WEEKDAYS.map((w) => (
          <div key={w} className="text-center text-xs text-dark-muted font-medium py-1">
            {w}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-1 relative">
        {grid.map((day, i) => (
          <div key={i} className="relative">
            <CalendarCell
              year={year}
              month={month}
              day={day}
              records={records}
            />
          </div>
        ))}
      </div>
    </main>
  );
}

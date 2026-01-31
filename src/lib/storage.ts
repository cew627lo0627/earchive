import type { MusicRecord } from "@/types";

const STORAGE_KEY = "music-records";

export function getRecords(): MusicRecord[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export function saveRecord(record: MusicRecord): void {
  const all = getRecords();
  const filtered = all.filter((r) => r.id !== record.id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify([...filtered, record]));
}

export function deleteRecord(id: string): void {
  const all = getRecords().filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(all));
}

export function getRecordsByDate(date: string): MusicRecord[] {
  return getRecords().filter((r) => r.date === date);
}

export function getRecordsByMonth(year: number, month: number): MusicRecord[] {
  const prefix = `${year}-${String(month).padStart(2, "0")}`;
  return getRecords().filter((r) => r.date.startsWith(prefix));
}

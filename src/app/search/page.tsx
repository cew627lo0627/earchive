"use client";

import { useState, useCallback } from "react";
import Link from "next/link";
import type { iTunesTrack } from "@/types";

const SELECTED_KEY = "music-record-selected-track";

function saveSelected(track: iTunesTrack) {
  if (typeof window !== "undefined") {
    sessionStorage.setItem(SELECTED_KEY, JSON.stringify(track));
  }
}

export default function SearchPage() {
  const [term, setTerm] = useState("");
  const [results, setResults] = useState<iTunesTrack[]>([]);
  const [loading, setLoading] = useState(false);

  const search = useCallback(async () => {
    if (!term.trim()) return;
    setLoading(true);
    try {
      const res = await fetch(`/api/search?term=${encodeURIComponent(term)}`);
      const data = await res.json();
      const list = (data.results || []).filter((r: { kind: string }) => r.kind === "song");
      setResults(list);
    } catch {
      setResults([]);
    } finally {
      setLoading(false);
    }
  }, [term]);

  return (
    <main className="min-h-screen bg-dark-bg p-4 pb-8">
      <header className="flex items-center gap-2 mb-6">
        <Link
          href="/"
          className="p-2 rounded-lg text-dark-muted hover:text-white hover:bg-dark-card"
          aria-label="홈"
        >
          ←
        </Link>
        <h1 className="text-xl font-semibold text-white">음악 검색</h1>
      </header>

      <div className="flex gap-2 mb-6">
        <input
          type="search"
          placeholder="곡명, 아티스트 검색"
          value={term}
          onChange={(e) => setTerm(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && search()}
          className="flex-1 py-3 px-4 rounded-xl bg-dark-card border border-dark-border text-white placeholder-dark-muted focus:outline-none focus:border-dark-muted"
        />
        <button
          type="button"
          onClick={search}
          disabled={loading}
          className="px-5 py-3 rounded-xl bg-white text-dark-bg font-medium disabled:opacity-50"
        >
          검색
        </button>
      </div>

      {loading && <p className="text-dark-muted text-center py-4">검색 중...</p>}

      <ul className="space-y-2">
        {results.map((track) => (
          <li key={track.trackId}>
            <Link
              href="/record"
              onClick={() => saveSelected(track)}
              className="flex gap-3 p-3 rounded-xl bg-dark-card border border-dark-border hover:border-dark-muted transition"
            >
              <img
                src={track.artworkUrl100.replace("100x100", "80x80")}
                alt=""
                className="w-14 h-14 rounded-lg flex-shrink-0"
              />
              <div className="min-w-0 flex-1">
                <p className="font-medium text-white truncate">{track.trackName}</p>
                <p className="text-sm text-dark-muted truncate">{track.artistName}</p>
                {track.collectionName && (
                  <p className="text-xs text-dark-muted truncate">{track.collectionName}</p>
                )}
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {!loading && results.length === 0 && term && (
        <p className="text-dark-muted text-center py-8">검색 결과가 없습니다.</p>
      )}
    </main>
  );
}

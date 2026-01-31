"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import StarRating from "@/components/StarRating";
import { saveRecord, getRecords } from "@/lib/storage";
import type { iTunesTrack } from "@/types";
import type { MusicRecord } from "@/types";

const SELECTED_KEY = "music-record-selected-track";

function getSelected(): iTunesTrack | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = sessionStorage.getItem(SELECTED_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export default function RecordPage() {
  const router = useRouter();
  const [track, setTrack] = useState<iTunesTrack | null>(null);
  const [rating, setRating] = useState(0);
  const [review, setReview] = useState("");
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    const t = getSelected();
    if (!t) {
      router.replace("/search");
      return;
    }
    setTrack(t);
  }, [router]);

  const handleSave = () => {
    if (!track) return;
    const date = new Date().toISOString().slice(0, 10);
    const record: MusicRecord = {
      id: `${track.trackId}-${date}`,
      trackId: track.trackId,
      trackName: track.trackName,
      artistName: track.artistName,
      collectionName: track.collectionName || "",
      artworkUrl100: track.artworkUrl100,
      rating,
      review: review.trim(),
      date,
      createdAt: new Date().toISOString(),
    };
    saveRecord(record);
    setSaved(true);
    if (typeof window !== "undefined") sessionStorage.removeItem(SELECTED_KEY);
  };

  if (!track) {
    return (
      <main className="min-h-screen bg-dark-bg flex items-center justify-center">
        <p className="text-dark-muted">로딩 중...</p>
      </main>
    );
  }

  if (saved) {
    return (
      <main className="min-h-screen bg-dark-bg flex flex-col items-center justify-center p-6">
        <p className="text-white font-medium mb-4">저장되었습니다.</p>
        <Link href="/search" className="text-amber-400 underline">
          검색으로 돌아가기
        </Link>
        <Link href="/calendar" className="mt-2 text-dark-muted hover:text-white">
          캘린더 보기
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-dark-bg p-4 pb-8">
      <header className="flex items-center gap-2 mb-6">
        <Link
          href="/search"
          className="p-2 rounded-lg text-dark-muted hover:text-white hover:bg-dark-card"
          aria-label="뒤로"
        >
          ←
        </Link>
        <h1 className="text-xl font-semibold text-white">기록하기</h1>
      </header>

      <div className="flex gap-4 p-4 rounded-xl bg-dark-card border border-dark-border mb-6">
        <img
          src={track.artworkUrl100.replace("100x100", "120x120")}
          alt=""
          className="w-24 h-24 rounded-lg flex-shrink-0"
        />
        <div className="min-w-0">
          <p className="font-medium text-white">{track.trackName}</p>
          <p className="text-sm text-dark-muted">{track.artistName}</p>
          {track.collectionName && (
            <p className="text-xs text-dark-muted truncate">{track.collectionName}</p>
          )}
        </div>
      </div>

      <div className="mb-6">
        <p className="text-sm text-dark-muted mb-2">별점 (0.5 단위)</p>
        <StarRating value={rating} onChange={setRating} />
      </div>

      <div className="mb-8">
        <label htmlFor="review" className="block text-sm text-dark-muted mb-2">
          한줄평
        </label>
        <textarea
          id="review"
          placeholder="한 줄로 느낀 점을 적어보세요"
          value={review}
          onChange={(e) => setReview(e.target.value)}
          rows={3}
          className="w-full py-3 px-4 rounded-xl bg-dark-card border border-dark-border text-white placeholder-dark-muted focus:outline-none focus:border-dark-muted resize-none"
        />
      </div>

      <button
        type="button"
        onClick={handleSave}
        className="w-full py-4 rounded-xl bg-white text-dark-bg font-semibold hover:opacity-90 transition"
      >
        저장
      </button>
    </main>
  );
}

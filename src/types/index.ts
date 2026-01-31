// iTunes Search API 응답 타입
export interface iTunesTrack {
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  artworkUrl60?: string;
  releaseDate?: string;
  kind: string;
}

// 내가 저장한 음악 기록 (별점 + 한줄평)
export interface MusicRecord {
  id: string; // trackId + 날짜로 고유 ID
  trackId: number;
  trackName: string;
  artistName: string;
  collectionName: string;
  artworkUrl100: string;
  rating: number; // 0 ~ 5, 0.5 단위
  review: string;
  date: string; // YYYY-MM-DD
  createdAt: string; // ISO string
}

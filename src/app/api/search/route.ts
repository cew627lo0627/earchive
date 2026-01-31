import { NextRequest, NextResponse } from "next/server";

const ITUNES_SEARCH = "https://itunes.apple.com/search";

export async function GET(request: NextRequest) {
  const term = request.nextUrl.searchParams.get("term");
  if (!term || term.trim() === "") {
    return NextResponse.json({ results: [] });
  }
  try {
    const url = `${ITUNES_SEARCH}?term=${encodeURIComponent(term)}&media=music&entity=song&limit=20`;
    const res = await fetch(url);
    const data = await res.json();
    return NextResponse.json(data);
  } catch (e) {
    return NextResponse.json({ error: "Search failed", results: [] }, { status: 500 });
  }
}

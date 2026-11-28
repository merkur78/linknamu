import { NextResponse } from "next/server";
import { profile } from "@/data/profile";
import { incrementClick } from "@/lib/clicks";
import { isMongoConfigured } from "@/lib/mongodb";

const validLinkIds = new Set(profile.links.map((link) => link.id));

export async function POST(request: Request) {
  let linkId: unknown;
  try {
    ({ linkId } = await request.json());
  } catch {
    return NextResponse.json({ error: "잘못된 요청 본문입니다." }, { status: 400 });
  }

  // 등록된 링크만 집계해서 임의의 값이 DB에 쌓이지 않도록 합니다.
  if (typeof linkId !== "string" || !validLinkIds.has(linkId)) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 400 });
  }

  if (!isMongoConfigured()) {
    return NextResponse.json({ error: "클릭 집계가 설정되지 않았습니다." }, { status: 503 });
  }

  try {
    await incrementClick(linkId);
  } catch (err) {
    console.error("[clicks] 클릭 수 저장 실패:", err);
    return NextResponse.json({ error: "클릭 수를 저장하지 못했습니다." }, { status: 500 });
  }

  return new NextResponse(null, { status: 204 });
}

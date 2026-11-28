import { connection } from "next/server";
import { getClicksCollection } from "@/lib/mongodb";

export async function incrementClick(linkId: string): Promise<void> {
  const clicks = await getClicksCollection();
  await clicks.updateOne(
    { _id: linkId },
    { $inc: { count: 1 }, $set: { updatedAt: new Date() } },
    { upsert: true },
  );
}

/** 링크 id → 클릭 수. 요청 시점에만 조회합니다(프리렌더링 제외). */
export async function getClickCounts(): Promise<Record<string, number>> {
  await connection();
  const clicks = await getClicksCollection();
  const docs = await clicks.find({}).toArray();
  return Object.fromEntries(docs.map((d) => [d._id, d.count]));
}

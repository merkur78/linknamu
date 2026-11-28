import { connection } from "next/server";
import { profile } from "@/data/profile";
import { getClickCounts } from "@/lib/clicks";
import { isMongoConfigured } from "@/lib/mongodb";

export default async function ClickStats() {
  // 빌드 시점이 아닌 요청 시점에 환경변수와 DB를 확인하도록 프리렌더링을 여기서 멈춥니다.
  await connection();

  if (!isMongoConfigured()) {
    return (
      <p className="rounded-2xl border border-amber-300 bg-amber-50 px-5 py-4 text-sm text-amber-800 dark:border-amber-700 dark:bg-amber-950 dark:text-amber-200">
        MongoDB가 아직 연결되지 않았습니다. <code>.env.local</code>에{" "}
        <code>MONGODB_URI</code>를 설정한 뒤 서버를 다시 시작하세요.
      </p>
    );
  }

  let counts: Record<string, number>;
  try {
    counts = await getClickCounts();
  } catch (err) {
    console.error("[stats] 클릭 수 조회 실패:", err);
    return (
      <p className="rounded-2xl border border-red-300 bg-red-50 px-5 py-4 text-sm text-red-800 dark:border-red-800 dark:bg-red-950 dark:text-red-200">
        클릭 수를 불러오지 못했습니다. MongoDB 연결 정보와 Atlas 네트워크 접근 설정을 확인하세요.
      </p>
    );
  }

  const rows = profile.links
    .map((link) => ({ ...link, count: counts[link.id] ?? 0 }))
    .sort((a, b) => b.count - a.count);
  const total = rows.reduce((sum, row) => sum + row.count, 0);

  return (
    <div className="w-full">
      <p className="mb-4 text-sm text-neutral-500 dark:text-neutral-400">
        전체 클릭 <strong className="text-lg tabular-nums text-neutral-900 dark:text-neutral-100">{total.toLocaleString("ko-KR")}</strong>회
      </p>
      <ul className="flex flex-col gap-2">
        {rows.map((row) => (
          <li
            key={row.id}
            className="flex items-center justify-between rounded-2xl border border-neutral-200 bg-white px-5 py-4 dark:border-neutral-800 dark:bg-neutral-900"
          >
            <span className="truncate font-medium">{row.title}</span>
            <span className="shrink-0 tabular-nums font-semibold text-emerald-600 dark:text-emerald-400">
              {row.count.toLocaleString("ko-KR")}회
            </span>
          </li>
        ))}
      </ul>
    </div>
  );
}

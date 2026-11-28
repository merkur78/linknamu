import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import ClickStats from "@/components/ClickStats";

export const metadata: Metadata = {
  title: "클릭 통계 | 링크나무",
  robots: { index: false, follow: false },
};

export default function StatsPage() {
  return (
    <main className="flex flex-1 justify-center bg-neutral-50 px-5 py-12 sm:py-20 dark:bg-neutral-950">
      <div className="flex w-full max-w-md flex-col">
        <Link href="/" className="text-sm text-neutral-500 hover:text-emerald-600">
          ← 링크나무로 돌아가기
        </Link>
        <h1 className="mt-4 mb-6 text-2xl font-bold tracking-tight">링크별 클릭 수</h1>
        <Suspense
          fallback={<p className="text-sm text-neutral-500">불러오는 중…</p>}
        >
          <ClickStats />
        </Suspense>
      </div>
    </main>
  );
}

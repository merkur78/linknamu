"use client";

import type { MouseEvent } from "react";
import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
};

function trackClick(linkId: string) {
  const body = JSON.stringify({ linkId });
  // sendBeacon은 페이지를 떠나도 전송이 보장되어 링크 이동을 막지 않습니다.
  if (typeof navigator !== "undefined" && navigator.sendBeacon) {
    navigator.sendBeacon("/api/clicks", new Blob([body], { type: "application/json" }));
    return;
  }
  void fetch("/api/clicks", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body,
    keepalive: true,
  }).catch(() => {});
}

export default function LinkCard({ link }: LinkCardProps) {
  const handleAuxClick = (e: MouseEvent<HTMLAnchorElement>) => {
    // 마우스 가운데 버튼(새 탭 열기)도 클릭으로 집계합니다.
    if (e.button === 1) trackClick(link.id);
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => trackClick(link.id)}
      onAuxClick={handleAuxClick}
      className="group flex min-h-16 w-full items-center justify-between gap-4 rounded-2xl border border-neutral-200/80 bg-white/80 px-5 py-4 backdrop-blur transition duration-300 ease-out hover:-translate-y-0.5 hover:border-neutral-900 hover:shadow-[0_10px_30px_-15px_rgba(0,0,0,0.3)] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-neutral-900 active:translate-y-0 active:scale-[0.99] dark:border-neutral-800 dark:bg-neutral-900/70 dark:hover:border-neutral-200 dark:focus-visible:outline-neutral-100"
    >
      <span className="flex min-w-0 flex-col gap-0.5">
        <span className="truncate text-[15px] font-medium text-neutral-900 dark:text-neutral-50">
          {link.title}
        </span>
        {link.description && (
          <span className="truncate text-[13px] text-neutral-500 dark:text-neutral-400">
            {link.description}
          </span>
        )}
      </span>
      <span
        aria-hidden="true"
        className="flex size-8 shrink-0 items-center justify-center rounded-full bg-neutral-100 text-neutral-500 transition duration-300 group-hover:bg-neutral-900 group-hover:text-white dark:bg-neutral-800 dark:text-neutral-400 dark:group-hover:bg-neutral-100 dark:group-hover:text-neutral-900"
      >
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="size-3.5 transition duration-300 group-hover:translate-x-px group-hover:-translate-y-px"
        >
          <path d="M5 11 11 5M6 5h5v5" />
        </svg>
      </span>
    </a>
  );
}

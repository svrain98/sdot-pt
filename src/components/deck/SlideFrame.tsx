"use client";

import type { ReactNode } from "react";
import clsx from "clsx";
import type { SlideMeta } from "@/types/slide";

// 1920×1080 슬라이드 프레임 — 18theses 스타일: 순수 블랙, 장식 없음
type Props = {
  meta: SlideMeta;
  children: ReactNode;
  showChrome?: boolean;
  background?: ReactNode;
  className?: string;
  // Deck 에서 persistent 배경 레이어(예: PipelineZoomStage)를 쓸 때
  // 슬라이드 프레임 자체는 투명이 되어야 뒤 레이어가 보임.
  transparent?: boolean;
};

export default function SlideFrame({
  meta,
  children,
  showChrome = true,
  background,
  className,
  transparent = false,
}: Props) {
  return (
    // transparent 모드 — slide-frame wrapper 자체도 pointer-events-none 으로 두어야
    // 아래 persistent 레이어(PipelineZoomStage AIP scroll) 까지 wheel/click 이 통과한다.
    // chrome header 와 main 내부 interactive 요소는 pointer-events-auto 로 opt-in.
    <div
      className={clsx(
        "slide-frame",
        className,
        transparent && "pointer-events-none"
      )}
      style={transparent ? { background: "transparent" } : undefined}
    >
      {background && (
        <div className="absolute inset-0 z-0">{background}</div>
      )}

      {/* 상단 바 — 미니멀. transparent 모드여도 chrome 자체는 클릭/읽기 가능하도록 auto 복구 */}
      {showChrome && (
        <header
          className={clsx(
            "absolute left-[140px] right-[140px] top-[80px] z-10 flex items-center justify-between",
            transparent && "pointer-events-auto"
          )}
        >
          <div className="flex items-center gap-3">
            <span className="text-[20px] font-bold tracking-label text-accent">
              S-DOT
            </span>
            <span className="text-[20px] tracking-label text-fg-dim">
              Semantic Data On Tactical-network
            </span>
          </div>
          <div className="mx-8 h-[1px] flex-1 bg-border" />
          <span className="text-[20px] tracking-label text-fg-dim">
            {`${String(meta.number).padStart(2, "0")} / 14`}
          </span>
        </header>
      )}

      {/* 본문 */}
      <main
        className={clsx(
          "absolute inset-0 z-10 flex items-center justify-center",
          transparent && "pointer-events-none"
        )}
      >
        {children}
      </main>
    </div>
  );
}

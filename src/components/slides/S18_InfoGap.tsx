"use client";

import { AnimatePresence, motion } from "framer-motion";
import SlideFrame from "@/components/deck/SlideFrame";
import MediaBackground from "@/components/effects/MediaBackground";
import { VIDEO } from "@/lib/assets";
import { useDeckStore } from "@/lib/store";
import type { SlideProps } from "@/types/slide";

// 18 — 정보 단절 · 왜 같은 길로 다시 들어갔는가 (3-step 리허설 플로우)
// ─ step 0 : "2제대 · T-72B3 4대 · BMP-2 6대 / 왜 똑같은 길로 다시 들어갔을까?"
//            타이틀 노출 + 영상(0s) 첫 프레임 정지
// ─ step 1 : 타이틀 hide + 영상 0~4s 전면 재생 (loop 없음)
// ─ step 2 : 영상 끝 → 타이틀 복귀 + DATA/COMMS/DOCTRINE 3카드 + 귀결 문장
const GAPS = [
  {
    tag: "DATA",
    head: "1파 교훈이 남지 않았다",
    body: "실시간 탐지·교전·결과가 RDF 로 정형화되지 않아 AAR 공유가 늦었다.",
  },
  {
    tag: "COMMS",
    head: "C2 통신 두절",
    body: "전방 제대의 보고가 상급 부대까지 도달하기 전에 전파가 끊겼다.",
  },
  {
    tag: "DOCTRINE",
    head: "같은 축선 · 같은 기동 계획",
    body: "2제대는 1파의 실패를 모른 채 AXIS-NORTH 로 동일 진입.",
  },
];

export default function S18_InfoGap({ meta, active, step }: SlideProps) {
  const nextStep = useDeckStore((s) => s.nextStep);
  const showTitle = step !== 1;
  const showCards = step >= 2;
  const videoPaused = step === 0;
  // step 1 에선 영상 전면 — dim 옅게, grayscale 도 제거해 색감 살리기
  const immersiveVideo = step === 1;

  return (
    <SlideFrame
      meta={meta}
      background={
        <MediaBackground
          slot="S18_scenario_part2_infogap"
          src={VIDEO.SCENARIO_PART2}
          caption="2파 시나리오 (0~4s · 정보 단절 구간) — scenario_part2.mp4"
          // 단절 분위기를 위해 카드 단계에선 흑백, 영상 몰입 단계에선 컬러
          grayscale={!immersiveVideo}
          dim={immersiveVideo ? 0.08 : 0.42}
          startSeconds={0}
          endSeconds={4}
          // step-based 재생
          paused={videoPaused}
          loop={false}
          onEnded={() => {
            if (active && step < 2) {
              nextStep(3);
            }
          }}
        />
      }
    >
      <div className="flex h-full w-full flex-col px-[140px] pt-[150px] pb-[120px]">
        {/* 상단: 문제 질문 — step 0 / 2 에서 노출 */}
        <AnimatePresence mode="wait">
          {showTitle && (
            <motion.div
              key="title"
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.5 }}
            >
              <div className="inline-block rounded-card border border-accent/60 bg-black/70 px-3 py-1.5 text-[18px] font-medium uppercase tracking-label text-accent backdrop-blur-sm">
                Scene 2 · Wave 2 approaches · Same Axis
              </div>
              <h2 className="mt-4 text-[64px] font-black leading-[1.05] tracking-heading text-fg drop-shadow-lg">
                2제대 · T-72B3 4대 · BMP-2 6대
                <br />
                <span className="text-accent">왜 똑같은 길로 다시 들어갔을까?</span>
              </h2>
              {step === 0 && (
                <div className="mt-5 font-mono text-[14px] uppercase tracking-[0.25em] text-accent/80">
                  ▸ space — play video
                </div>
              )}
            </motion.div>
          )}
        </AnimatePresence>

        {/* 중앙: 3-column 정보 단절 카드 — step 2 에서 등장 */}
        <div className="mt-10 grid grid-cols-3 gap-5">
          <AnimatePresence>
            {showCards &&
              GAPS.map((g, i) => (
                <motion.div
                  key={g.tag}
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.5, delay: i * 0.15 }}
                  className="rounded-card border border-accent/40 bg-black/78 px-6 py-5 backdrop-blur-sm"
                >
                  <div className="font-mono text-[16px] font-bold uppercase tracking-label text-accent">
                    {g.tag}
                  </div>
                  <div className="mt-2 text-[26px] font-black leading-[1.2] text-fg">
                    {g.head}
                  </div>
                  <div className="mt-3 text-[19px] leading-[1.55] text-fg-muted">
                    {g.body}
                  </div>
                </motion.div>
              ))}
          </AnimatePresence>
        </div>

        {/* 하단: 귀결 문장 — step 2 에서 등장 */}
        <AnimatePresence>
          {showCards && (
            <motion.div
              key="outcome"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.55, delay: 0.55 }}
              className="mt-auto self-center rounded-card border border-border bg-black/85 px-6 py-3 backdrop-blur-sm"
            >
              <div className="text-[22px] text-fg">
                <span className="text-fg-muted">같은 영상 피드가 있었지만 </span>
                <span className="font-bold text-accent">
                  의미가 연결되지 않았다.
                </span>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </SlideFrame>
  );
}

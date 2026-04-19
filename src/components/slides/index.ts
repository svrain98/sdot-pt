import type { ComponentType } from "react";
import type { SlideProps } from "@/types/slide";

// 본선 발표자 2 (대표님 최강근) 담당 구간 — 14장
// 2026-04-20: 구 S01~S07 (교관님 담당 도입부) + SA1 (Q&A 부록) 제거.
// 파일명은 기존 유지 (레거시 S10_* 등). slide-meta.ts 의 number 필드만 1~14 재번호.
import S08_DemoConditions from "./S08_DemoConditions";
// 파이프라인 줌 시퀀스 (새 slot 2~7) — PipelineZoomStage.getPipelineMode 와 연동
import S10_PipelineOverview from "./S10_PipelineOverview";
import S11_EdgeZoom from "./S11_EdgeZoom";
import S12_PipelineReturn1 from "./S12_PipelineReturn1";
import S13_FoundryZoom from "./S13_FoundryZoom";
import S14_PipelineReturn2 from "./S14_PipelineReturn2";
import S15_AIPZoom from "./S15_AIPZoom";
// slot 8: KPI
import S16_KPI from "./S16_KPI";
// slot 9: 시나리오 도입 타이틀
import S09_DemoScenario from "./S09_DemoScenario";
// slot 10~12: 본선 시나리오 영상 시퀀스
import S17_Scenario1 from "./S17_Scenario1";
import S18_InfoGap from "./S18_InfoGap";
import S19_Scenario2 from "./S19_Scenario2";
// slot 13~14: Next Step + 클로징
import S20_NextStep from "./S20_NextStep";
import S21_Closing from "./S21_Closing";

// 슬라이드 인덱스 (0-based) 와 일치하는 컴포넌트 배열 — 총 14장
export const SLIDES: ComponentType<SlideProps>[] = [
  S08_DemoConditions,    // 1
  // 파이프라인 줌 시퀀스 (2~7)
  S10_PipelineOverview,  // 2  (overview)
  S11_EdgeZoom,          // 3  (edge zoom)
  S12_PipelineReturn1,   // 4  (return)
  S13_FoundryZoom,       // 5  (foundry zoom)
  S14_PipelineReturn2,   // 6  (return)
  S15_AIPZoom,           // 7  (AIP zoom)
  // 성능 요약
  S16_KPI,               // 8
  // 시나리오 도입
  S09_DemoScenario,      // 9
  // 본선 시나리오 영상 시퀀스
  S17_Scenario1,         // 10
  S18_InfoGap,           // 11
  S19_Scenario2,         // 12
  // 마무리
  S20_NextStep,          // 13
  S21_Closing,           // 14
];

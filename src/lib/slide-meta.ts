import type { SlideMeta } from "@/types/slide";

// 본선 발표자 2 (대표님 최강근) 담당 구간 — 14장
// 2026-04-20 구조 개편:
//   - 구 S01~S07 (교관님 담당 도입부 · 문제 제기 블록) 제거
//   - 구 SA1 (Q&A 부록 · 대역폭 비교) 제거
//   - 남은 구 S08~S21 을 그대로 배열 순서 유지하되 number 필드만 1~14 로 재번호
// ※ 파일명 / id 필드는 기존 유지 (예: id "S08" = 파일 S08_DemoConditions.tsx).
//   id 는 내부 식별자일 뿐, chrome 에는 number 만 노출되므로 발표 상 혼란 없음.
// ※ 파이프라인 줌 시퀀스(구 슬롯 9~14)는 새 인덱스 1~6 으로 당겨짐.
//   → PipelineZoomStage.getPipelineMode 의 case 들과 반드시 일치시킬 것.
export const SLIDE_META: SlideMeta[] = [
  { id: "S08", number: 1, title: "데모 구현 조건", subtitle: "구현 범위 및 제한사항", presenter: "ceo", duration: "1'00\"", steps: 1, notes: "3열 카드: 데이터/교리/C4I." },
  // 파이프라인 줌 시퀀스 (2~7) — Deck 의 PipelineZoomStage 와 연동 (transparent SlideFrame)
  { id: "S09", number: 2, title: "S-DOT 전체 파이프라인", subtitle: "ISR · Foundry · AIP · Decision", presenter: "ceo", duration: "30s", steps: 1, notes: "4박스 overview. 각 단계를 하나씩 들어간다고 안내." },
  { id: "S10", number: 3, title: "Edge 확대: 드론 영상 → 온톨로지 데이터", subtitle: "VLM 기반 온톨로지 변환", presenter: "ceo", duration: "50s", steps: 1, notes: "박스 1 줌인 + drone_semantic.mp4 overlay. 61MB→88B, 0.012초." },
  { id: "S11", number: 4, title: "전체 파이프라인으로 복귀", subtitle: "다음: Foundry 온톨로지", presenter: "ceo", duration: "10s", steps: 1, notes: "줌아웃. Box 1 완료 표시." },
  { id: "S12", number: 5, title: "Foundry 확대: 온톨로지 빅데이터 플랫폼", subtitle: "16 Object Types · Traceability", presenter: "ceo", duration: "50s", steps: 1, notes: "박스 2 줌인 + foundry 그래프. Traceability 기반 지식." },
  { id: "S13", number: 6, title: "전체 파이프라인으로 복귀", subtitle: "다음: AIP Logic", presenter: "ceo", duration: "10s", steps: 1, notes: "줌아웃. Box 1·2 완료 표시." },
  { id: "S14", number: 7, title: "AIP + 결심 확대", subtitle: "5단계 분석 → 지휘관 결심", presenter: "ceo", duration: "50s", steps: 1, notes: "오른쪽 두 박스(Box 3·4) 동시 줌인 + AIP 상세(스크롤)." },
  // 성능 요약
  { id: "S15", number: 8, title: "KPI", subtitle: "Before → After · Mode A / B / COSE", presenter: "ceo", duration: "30s", steps: 2, notes: "4 KPICard + BarChart. 61MB→88B 패러다임 정리." },
  // 시나리오 도입
  { id: "S16", number: 9, title: "데모 시나리오: 아우디우카 전투", subtitle: "한 전투 · 두 번의 시뮬레이션", presenter: "ceo", duration: "25s", steps: 1, notes: "1파(우크라 대응 시뮬레이션)·2파(러시아 재진입 시뮬레이션) 시나리오 도입 타이틀 카드." },
  // 본선 시나리오 영상 시퀀스 (10~12)
  { id: "S17", number: 10, title: "1파 시뮬레이션 · 아우디우카", subtitle: "S-DOT 추천 = 실제 우크라이나 군의 대응", presenter: "ceo", duration: "55s", steps: 3, notes: "step0=타이틀+영상 정지, step1=영상 전면 재생, step2=영상 끝→타이틀+3-beat 카드 (입력 / AI 추천 / 실제 일치)." },
  { id: "S18", number: 11, title: "2파 재진입 시뮬레이션", subtitle: "Traceability 가 잡아낼까?", presenter: "ceo", duration: "40s", steps: 3, notes: "step0=타이틀+영상 정지, step1=영상 전면 재생 (0~4s), step2=영상 끝→타이틀+3-card 시뮬레이션 셋업 (입력 / 질문 / 검증)." },
  { id: "S19", number: 12, title: "2파 시뮬레이션 결과 · AIP Logic", subtitle: "Traceability 가 잡아내고 · AI 가 타격 추천", presenter: "ceo", duration: "55s", steps: 3, notes: "step0=타이틀+영상 정지, step1=영상 전면 재생 (4s~), step2=영상 끝→타이틀+3-step 파이프라인 카드." },
  // 마무리
  { id: "S20", number: 13, title: "Next Step — 왜 '전체'여야 하는가", subtitle: "온톨로지 빅데이터 플랫폼 · LLM 통합", presenter: "ceo", duration: "45s", steps: 1, notes: "3열 pillar + 결론 배너." },
  { id: "S21", number: 14, title: "클로징", subtitle: "영상의 시대에서 온톨로지 빅데이터 플랫폼으로", presenter: "ceo", duration: "25s", steps: 1, notes: "메인 영상 배경(흑백) + 대형 카피 + 감사합니다." },
];

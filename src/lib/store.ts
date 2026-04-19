"use client";

import { create } from "zustand";

type DeckState = {
  currentSlide: number; // 0-indexed
  currentStep: number; // click-to-reveal 단계 (0-indexed)
  totalSlides: number;
  presenterMode: boolean;
  jumpBarOpen: boolean;
  timerStartedAt: number | null; // 경과시간 타이머 시작 timestamp (ms)
  bgVideoPaused: boolean; // 배경 영상 일시정지 (시나리오 슬라이드에서 글씨 집중할 때)

  setSlide: (index: number) => void;
  nextStep: (maxSteps: number) => void; // 스텝이 남으면 스텝++, 아니면 다음 슬라이드
  prevStep: () => void;
  goNext: () => void; // 강제 다음 슬라이드 (스텝 무시)
  goPrev: () => void;
  togglePresenter: () => void;
  toggleJumpBar: () => void;
  toggleBgVideo: () => void;
  startTimer: () => void;
  resetTimer: () => void;
  setTotalSlides: (n: number) => void;
};

export const useDeckStore = create<DeckState>((set, get) => ({
  currentSlide: 0,
  currentStep: 0,
  totalSlides: 14,
  presenterMode: false,
  jumpBarOpen: false,
  timerStartedAt: null,
  bgVideoPaused: false,

  setSlide: (index) => {
    const total = get().totalSlides;
    const clamped = Math.max(0, Math.min(total - 1, index));
    // 슬라이드 이동 시 영상 일시정지는 해제 — 새 슬라이드는 기본 재생 상태
    set({ currentSlide: clamped, currentStep: 0, jumpBarOpen: false, bgVideoPaused: false });
  },

  nextStep: (maxSteps) => {
    const { currentStep, currentSlide, totalSlides } = get();
    if (currentStep < maxSteps - 1) {
      set({ currentStep: currentStep + 1 });
    } else if (currentSlide < totalSlides - 1) {
      set({ currentSlide: currentSlide + 1, currentStep: 0, bgVideoPaused: false });
    }
  },

  prevStep: () => {
    const { currentStep, currentSlide } = get();
    if (currentStep > 0) {
      set({ currentStep: currentStep - 1 });
    } else if (currentSlide > 0) {
      set({ currentSlide: currentSlide - 1, currentStep: 0, bgVideoPaused: false });
    }
  },

  goNext: () => {
    const { currentSlide, totalSlides } = get();
    if (currentSlide < totalSlides - 1) {
      set({ currentSlide: currentSlide + 1, currentStep: 0, bgVideoPaused: false });
    }
  },

  goPrev: () => {
    const { currentSlide } = get();
    if (currentSlide > 0) {
      set({ currentSlide: currentSlide - 1, currentStep: 0, bgVideoPaused: false });
    }
  },

  togglePresenter: () => set((s) => ({ presenterMode: !s.presenterMode })),
  toggleJumpBar: () => set((s) => ({ jumpBarOpen: !s.jumpBarOpen })),
  toggleBgVideo: () => set((s) => ({ bgVideoPaused: !s.bgVideoPaused })),

  startTimer: () => {
    if (get().timerStartedAt === null) {
      set({ timerStartedAt: Date.now() });
    }
  },
  resetTimer: () => set({ timerStartedAt: null }),

  setTotalSlides: (n) => set({ totalSlides: n }),
}));

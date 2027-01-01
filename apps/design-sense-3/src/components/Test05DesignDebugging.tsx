import { useCallback, useEffect, useRef, useState } from 'react';
import { Check, AlertTriangle, MousePointerClick, X } from 'lucide-react';
import {
  BugSelection,
  UxDebugScenario,
  UxHotspot,
  evaluateUxDebugging,
} from '../data/test05Bugs';
import { TestResult } from '../types/game';
import { TestReviewCard } from './TestReviewCard';
import { playClick, playComplete, playTick } from '../utils/sound';

interface Test05Props {
  scenario: UxDebugScenario;
  onComplete: (result: TestResult) => void;
}

const TIME_LIMIT_SEC = 30;

export function Test05DesignDebugging({ scenario, onComplete }: Test05Props) {
  const [selections, setSelections] = useState<BugSelection[]>([]);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [mobileSheetOpen, setMobileSheetOpen] = useState(false);
  const [timeLeft, setTimeLeft] = useState(TIME_LIMIT_SEC);
  const [result, setResult] = useState<TestResult | null>(null);
  const submittedRef = useRef(false);

  const handleSubmit = useCallback(() => {
    if (submittedRef.current) return;
    submittedRef.current = true;
    setMobileSheetOpen(false);
    const evalRes = evaluateUxDebugging(scenario, selections);
    playComplete(evalRes.score >= 16);

    const built: TestResult = {
      testId: 'test05',
      title: 'DESIGN DEBUGGING',
      koreanTitle: 'UX 결함 심각도 진단',
      skillName: 'UX 문제 진단과 해결',
      score: evalRes.score,
      maxScore: 20,
      summary: `${scenario.screenTitle}에서 치명적 결함 ${evalRes.criticalFound}/3개를 발견하고 최적 개선안 ${evalRes.optimalFixCount}개를 제시했습니다.`,
      breakdown: evalRes.breakdown,
      variantId: scenario.id,
    };
    setResult(built);
  }, [scenario, selections]);

  useEffect(() => {
    if (result) return;
    const interval = window.setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          window.clearInterval(interval);
          return 0;
        }
        if (prev <= 6) playTick(true);
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(interval);
  }, [result]);

  useEffect(() => {
    if (timeLeft === 0 && !submittedRef.current) {
      handleSubmit();
    }
  }, [timeLeft, handleSubmit]);

  const toggleHotspot = (id: string) => {
    if (result) return;
    playClick();
    const exists = selections.find((s) => s.hotspotId === id);
    if (exists) {
      if (focusedId !== id) {
        setFocusedId(id);
        setMobileSheetOpen(true);
        return;
      }
      // On mobile, tapping an already-focused item opens its fix sheet cleanly; user can deselect inside sheet or slot
      if (typeof window !== 'undefined' && window.innerWidth < 1024 && !mobileSheetOpen) {
        setMobileSheetOpen(true);
        return;
      }
      const next = selections.filter((s) => s.hotspotId !== id);
      setSelections(next);
      setFocusedId(next.length > 0 ? next[next.length - 1].hotspotId : null);
      setMobileSheetOpen(false);
      return;
    }

    if (selections.length >= 3) {
      const next = [...selections.slice(0, 2), { hotspotId: id, fixId: null }];
      setSelections(next);
      setFocusedId(id);
      setMobileSheetOpen(true);
      return;
    }

    setSelections((prev) => [...prev, { hotspotId: id, fixId: null }]);
    setFocusedId(id);
    setMobileSheetOpen(true);
  };

  const removeHotspot = (id: string) => {
    playClick();
    const next = selections.filter((s) => s.hotspotId !== id);
    setSelections(next);
    setFocusedId(next.length > 0 ? next[next.length - 1].hotspotId : null);
    setMobileSheetOpen(false);
  };

  const setFixForHotspot = (hotspotId: string, fixId: string) => {
    playClick();
    setSelections((prev) =>
      prev.map((s) => (s.hotspotId === hotspotId ? { ...s, fixId } : s))
    );
    // Auto-close mobile drawer immediately after picking a fix so user flows smoothly to next bug!
    setMobileSheetOpen(false);
  };

  const getSelectionIndex = (id: string) => selections.findIndex((s) => s.hotspotId === id);

  const hotspotRing = (id: string) => {
    const idx = getSelectionIndex(id);
    const hotspot = scenario.hotspots.find((h) => h.id === id);

    if (result && hotspot) {
      if (hotspot.severity === 'critical') {
        return 'ring-2 ring-red-600 bg-red-50/40';
      }
      if (idx !== -1) {
        return 'ring-2 ring-neutral-500';
      }
      return 'opacity-75';
    }

    if (idx !== -1) {
      return focusedId === id
        ? 'ring-2 ring-[#1D4ED8] bg-blue-50/35'
        : 'ring-2 ring-[#0A0A0A] bg-neutral-100/50';
    }
    return 'hover:ring-2 hover:ring-dashed hover:ring-[#1D4ED8]/70 cursor-pointer';
  };

  const renderBadgeIndex = (id: string) => {
    const idx = getSelectionIndex(id);
    if (result) {
      const h = scenario.hotspots.find((item) => item.id === id);
      if (h?.severity === 'critical') {
        return (
          <span className="absolute -top-2 -right-2 px-1.5 py-0.5 bg-red-600 text-white font-mono text-[10px] font-bold">
            치명
          </span>
        );
      }
      return null;
    }
    if (idx === -1) return null;
    const sel = selections[idx];
    return (
      <span className="absolute -top-2 -right-2 px-1.5 py-0.5 bg-[#1D4ED8] text-white font-mono text-[10px] font-bold">
        #{idx + 1} {sel.fixId ? '✓' : '?'}
      </span>
    );
  };

  const renderInteractiveMockScreen = () => {
    if (scenario.screenType === 'checkout') {
      return (
        <div className="bg-white border border-neutral-300 p-5 sm:p-6 space-y-4 shadow-sm">
          {/* 1. Brand Header (Non-bug) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => toggleHotspot('mono-logo')}
            onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('mono-logo')}
            className={`relative p-2 -mx-2 rounded transition-all ${hotspotRing('mono-logo')}`}
          >
            {renderBadgeIndex('mono-logo')}
            <div className="flex items-center justify-between border-b border-neutral-200 pb-3">
              <span className="font-display font-extrabold tracking-tight text-sm text-[#0A0A0A]">
                NOIR AUDIO STORE
              </span>
              <span className="font-mono text-xs text-neutral-500">₩189,000</span>
            </div>
          </div>

          {/* 2. Vague Error Banner (Critical) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => toggleHotspot('err-banner')}
            onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('err-banner')}
            className={`relative p-3 bg-neutral-100 border border-neutral-300 text-xs text-neutral-700 flex items-center gap-2 transition-all ${hotspotRing('err-banner')}`}
          >
            {renderBadgeIndex('err-banner')}
            <AlertTriangle className="w-3.5 h-3.5 text-neutral-500 shrink-0" aria-hidden="true" />
            <span>입력 오류가 발생했습니다. 다시 확인해주세요.</span>
          </div>

          {/* 3. Unmarked Inputs (Minor) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => toggleHotspot('card-inputs')}
            onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('card-inputs')}
            className={`relative p-2.5 -mx-2.5 rounded space-y-2.5 transition-all ${hotspotRing('card-inputs')}`}
          >
            {renderBadgeIndex('card-inputs')}
            <div>
              <span className="block text-[11px] text-neutral-500 mb-1">카드 번호</span>
              <div className="h-9 border border-neutral-300 px-3 flex items-center text-xs text-neutral-400">
                4242 4242 4242 4242
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <div>
                <span className="block text-[11px] text-neutral-500 mb-1">유효기간</span>
                <div className="h-9 border border-neutral-300 px-3 flex items-center text-xs text-neutral-400">
                  0828
                </div>
              </div>
              <div>
                <span className="block text-[11px] text-neutral-500 mb-1">CVC</span>
                <div className="h-9 border border-neutral-300 px-3 flex items-center text-xs text-neutral-400">
                  123
                </div>
              </div>
            </div>
          </div>

          {/* 4 & 5. Swapped Emphasis Cancel + Disabled-looking Primary CTA (Both Critical!) */}
          <div className="grid grid-cols-2 gap-2.5 pt-2">
            <div
              role="button"
              tabIndex={0}
              onClick={() => toggleHotspot('cancel-swap')}
              onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('cancel-swap')}
              className={`relative rounded transition-all ${hotspotRing('cancel-swap')}`}
            >
              {renderBadgeIndex('cancel-swap')}
              <div className="h-11 bg-[#1D4ED8] text-white text-xs font-bold flex items-center justify-center">
                주문 취소
              </div>
            </div>
            <div
              role="button"
              tabIndex={0}
              onClick={() => toggleHotspot('cta-disabled-look')}
              onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('cta-disabled-look')}
              className={`relative rounded transition-all ${hotspotRing('cta-disabled-look')}`}
            >
              {renderBadgeIndex('cta-disabled-look')}
              <div className="h-11 bg-[#EAEAEA] text-[#A3A3A3] text-xs font-medium flex items-center justify-center">
                ₩189,000 결제하기
              </div>
            </div>
          </div>

          {/* 6. Hidden 9px Auto-Renewal Disclaimer (Minor) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => toggleHotspot('tiny-fee')}
            onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('tiny-fee')}
            className={`relative p-2 -mx-2 rounded transition-all ${hotspotRing('tiny-fee')}`}
          >
            {renderBadgeIndex('tiny-fee')}
            <p className="text-[9px] text-neutral-300 leading-tight">
              결제 시 프리미엄 멤버십(월 29,000원)이 7일 후 자동 정기결제되며 미해지 시 매월 자동 연장됩니다.
            </p>
          </div>
        </div>
      );
    }

    if (scenario.screenType === 'booking') {
      return (
        <div className="bg-white border border-neutral-300 p-5 sm:p-6 space-y-4 shadow-sm">
          {/* Room Title (Non-bug) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => toggleHotspot('room-subtitle')}
            onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('room-subtitle')}
            className={`relative p-2 -mx-2 rounded transition-all ${hotspotRing('room-subtitle')}`}
          >
            {renderBadgeIndex('room-subtitle')}
            <p className="font-mono text-[10px] text-neutral-500">STUDIO SUITE · ATELIER STAY</p>
            <p className="font-display font-bold text-base text-[#0A0A0A]">남산 뷰 스튜디오 스위트</p>
          </div>

          {/* Ambiguous Date Format (Minor) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => toggleHotspot('date-ambiguous')}
            onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('date-ambiguous')}
            className={`relative p-2.5 border border-neutral-200 flex items-center justify-between text-xs transition-all ${hotspotRing('date-ambiguous')}`}
          >
            {renderBadgeIndex('date-ambiguous')}
            <span className="text-neutral-500">체크인 / 체크아웃</span>
            <span className="font-mono font-semibold text-[#0A0A0A]">05/06/26 — 07/06/26</span>
          </div>

          {/* Calendar where sold-out dates look identical (Critical) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => toggleHotspot('calendar-soldout')}
            onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('calendar-soldout')}
            className={`relative p-3 border border-neutral-200 transition-all ${hotspotRing('calendar-soldout')}`}
          >
            {renderBadgeIndex('calendar-soldout')}
            <div className="flex items-center justify-between text-[11px] text-neutral-500 mb-2">
              <span>예약 가능 날짜 선택 (일부 마감)</span>
              <span className="font-mono">2026.06</span>
            </div>
            <div className="grid grid-cols-7 gap-1 text-center font-mono text-xs text-[#0A0A0A]">
              {[12, 13, 14, 15, 16, 17, 18].map((day) => (
                <span
                  key={day}
                  className="py-1.5 border border-neutral-200 bg-white"
                >
                  {day}
                </span>
              ))}
            </div>
          </div>

          {/* Tiny 20px Guest Stepper (Minor) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => toggleHotspot('guest-stepper')}
            onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('guest-stepper')}
            className={`relative p-2.5 border border-neutral-200 flex items-center justify-between text-xs transition-all ${hotspotRing('guest-stepper')}`}
          >
            {renderBadgeIndex('guest-stepper')}
            <span className="text-neutral-600">투숙 인원</span>
            <div className="flex items-center gap-1.5">
              <span className="w-5 h-5 border border-neutral-300 inline-flex items-center justify-center text-[10px]">
                -
              </span>
              <span className="font-mono font-bold px-1">2명</span>
              <span className="w-5 h-5 border border-neutral-300 inline-flex items-center justify-center text-[10px]">
                +
              </span>
            </div>
          </div>

          {/* Hidden Mandatory Fees (Critical) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => toggleHotspot('price-hidden')}
            onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('price-hidden')}
            className={`relative p-2.5 bg-neutral-50 border border-neutral-200 transition-all ${hotspotRing('price-hidden')}`}
          >
            {renderBadgeIndex('price-hidden')}
            <div className="flex items-baseline justify-between">
              <span className="text-xs text-neutral-600">객실 요금</span>
              <span className="font-mono text-base font-extrabold text-[#0A0A0A]">₩210,000</span>
            </div>
            <p className="text-[9px] text-neutral-300 mt-1">
              * 2박 합계 ₩420,000 + 필수 청소비 ₩45,000 + 서비스 세금 ₩23,000 별도 청구
            </p>
          </div>

          {/* Identical Black Reset & Confirm Buttons side by side (Critical) */}
          <div
            role="button"
            tabIndex={0}
            onClick={() => toggleHotspot('action-twins')}
            onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('action-twins')}
            className={`relative grid grid-cols-2 gap-1.5 p-1 -mx-1 rounded transition-all ${hotspotRing('action-twins')}`}
          >
            {renderBadgeIndex('action-twins')}
            <div className="h-10 bg-[#0A0A0A] text-white text-xs font-bold flex items-center justify-center">
              일정 초기화
            </div>
            <div className="h-10 bg-[#0A0A0A] text-white text-xs font-bold flex items-center justify-center">
              예약 확정
            </div>
          </div>
        </div>
      );
    }

    // signup scenario
    return (
      <div className="bg-white border border-neutral-300 p-5 sm:p-6 space-y-3.5 shadow-sm">
        <div className="flex items-center justify-between border-b border-neutral-200 pb-2.5">
          <span className="font-display font-extrabold text-sm text-[#0A0A0A]">GRIDSPACE PRO</span>
          <span className="text-xs text-neutral-500">회원가입</span>
        </div>

        {/* Generic Developer Error Code (Minor) */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => toggleHotspot('generic-code-error')}
          onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('generic-code-error')}
          className={`relative p-2.5 bg-neutral-100 border border-neutral-300 font-mono text-[11px] text-neutral-700 transition-all ${hotspotRing('generic-code-error')}`}
        >
          {renderBadgeIndex('generic-code-error')}
          STATUS: ERR_400_VALIDATION_FAILED
        </div>

        {/* Divider (Non-bug) */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => toggleHotspot('clean-divider')}
          onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('clean-divider')}
          className={`relative py-1 flex items-center gap-2 text-[11px] text-neutral-400 transition-all ${hotspotRing('clean-divider')}`}
        >
          {renderBadgeIndex('clean-divider')}
          <span className="flex-1 h-px bg-neutral-200" />
          <span>또는 이메일로 가입</span>
          <span className="flex-1 h-px bg-neutral-200" />
        </div>

        {/* 5 Unmarked Required vs Optional Fields (Critical) */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => toggleHotspot('required-missing')}
          onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('required-missing')}
          className={`relative p-2 -mx-2 rounded grid grid-cols-2 gap-2 transition-all ${hotspotRing('required-missing')}`}
        >
          {renderBadgeIndex('required-missing')}
          {['이름', '이메일', '회사명', '포트폴리오 URL'].map((field) => (
            <div key={field} className="border border-neutral-300 px-2.5 py-2 text-[11px] text-neutral-400">
              {field}
            </div>
          ))}
        </div>

        {/* Hidden Password Rules + Cleared Input (Critical) */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => toggleHotspot('pw-hidden-rule')}
          onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('pw-hidden-rule')}
          className={`relative p-2.5 border border-red-300 bg-red-50/30 transition-all ${hotspotRing('pw-hidden-rule')}`}
        >
          {renderBadgeIndex('pw-hidden-rule')}
          <div className="flex items-center justify-between text-[11px] mb-1">
            <span className="text-neutral-700 font-medium">비밀번호</span>
            <span className="text-red-600 text-[10px]">규칙 불일치 · 입력값이 초기화되었습니다</span>
          </div>
          <div className="h-8 bg-white border border-neutral-300 px-2.5 flex items-center text-[11px] text-neutral-400">
            비밀번호를 다시 입력하세요
          </div>
        </div>

        {/* Pre-checked Bundled Consent (Minor) */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => toggleHotspot('bundled-consent')}
          onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('bundled-consent')}
          className={`relative p-2 -mx-2 rounded flex items-center gap-2 text-[11px] text-neutral-600 transition-all ${hotspotRing('bundled-consent')}`}
        >
          {renderBadgeIndex('bundled-consent')}
          <span className="w-4 h-4 bg-[#0A0A0A] text-white inline-flex items-center justify-center text-[10px]">
            ✓
          </span>
          <span>이용약관 및 광고성 마케팅 문자·이메일 수신에 모두 동의합니다</span>
        </div>

        {/* Inverted CTA Dominance (Critical) */}
        <div
          role="button"
          tabIndex={0}
          onClick={() => toggleHotspot('signup-cta-inverted')}
          onKeyDown={(e) => e.key === 'Enter' && toggleHotspot('signup-cta-inverted')}
          className={`relative grid grid-cols-2 gap-2.5 pt-1 transition-all ${hotspotRing('signup-cta-inverted')}`}
        >
          {renderBadgeIndex('signup-cta-inverted')}
          <div className="h-10 bg-[#0A0A0A] text-white text-xs font-bold flex items-center justify-center">
            이전으로
          </div>
          <div className="h-10 border border-neutral-200 text-neutral-400 text-xs font-medium flex items-center justify-center">
            가입 완료
          </div>
        </div>
      </div>
    );
  };

  const focusedHotspot: UxHotspot | null = focusedId
    ? scenario.hotspots.find((h) => h.id === focusedId) || null
    : null;
  const focusedSelection = focusedId
    ? selections.find((s) => s.hotspotId === focusedId) || null
    : null;

  const allThreeReady =
    selections.length === 3 && selections.every((s) => Boolean(s.fixId));

  return (
    <section className="max-w-6xl mx-auto px-3 sm:px-6 py-4 sm:py-10">
      {/* Compact Header */}
      <div className="flex items-end justify-between gap-3 pb-3 sm:pb-5 border-b border-neutral-200 mb-4 sm:mb-6">
        <div className="min-w-0">
          <p className="font-mono text-[11px] sm:text-xs text-[#1D4ED8] font-semibold truncate">
            TEST 05 / 05 · {scenario.screenTitle}
          </p>
          <h1 className="font-display text-lg sm:text-3xl font-extrabold text-[#0A0A0A] mt-0.5 sm:mt-1 leading-snug">
            “디자인은 예쁜데 왜 사용하기 불편하지?”
          </h1>
        </div>
        <div
          className={`font-mono text-lg sm:text-xl font-extrabold tabular-nums whitespace-nowrap shrink-0 ${
            timeLeft <= 8 && !result ? 'text-red-600' : 'text-[#0A0A0A]'
          }`}
        >
          {result ? '완료' : `00:${String(timeLeft).padStart(2, '0')}`}
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-8 items-start">
        {/* Left: Interactive Inspectable UI Screen */}
        <div className="lg:col-span-6 space-y-2.5 sm:space-y-3">
          <div className="bg-neutral-100 lab-grid-bg border border-neutral-200 p-3 sm:p-5">
            <div className="flex items-center justify-between text-xs mb-2.5 sm:mb-3">
              <span className="font-mono text-[11px] sm:text-xs text-neutral-600 inline-flex items-center gap-1.5">
                <MousePointerClick className="w-3.5 h-3.5 text-[#1D4ED8]" aria-hidden="true" />
                문제 영역 3곳을 탭하세요
              </span>
              <span className="font-mono font-bold tabular-nums text-[#0A0A0A]">
                {selections.length} / 3 선택
              </span>
            </div>
            {renderInteractiveMockScreen()}
          </div>
          <p className="text-xs text-neutral-600">{scenario.contextBrief}</p>
        </div>

        {/* Right: Fix Strategy Selector or Final UX Diagnostic Review */}
        <div className="lg:col-span-6">
          {result ? (
            <div className="space-y-4">
              <TestReviewCard
                testNumber="05"
                score={result.score}
                headline={`${scenario.screenTitle} UX 원칙 해설`}
                explanation="심미적으로 정돈된 UI라도 어포던스(기표), 오류 복구 안내, 버튼 위계가 무너지면 실제 사용성은 실패합니다."
                breakdown={result.breakdown}
                nextLabel="최종 결과 리포트 확인하기"
                onNext={() => onComplete(result)}
              />

              {/* Authoritative UX Principles Guide for the 3 Critical Bugs */}
              <div className="bg-white border border-neutral-200 p-5">
                <p className="font-mono text-xs text-neutral-500 mb-3">
                  CRITICAL UX BUGS &amp; PRINCIPLES
                </p>
                <div className="divide-y divide-neutral-100">
                  {scenario.hotspots
                    .filter((h) => h.severity === 'critical')
                    .map((h, i) => (
                      <div key={h.id} className="py-3">
                        <p className="font-mono text-[11px] text-[#1D4ED8] font-semibold">
                          0{i + 1}. {h.uxPrinciple}
                        </p>
                        <p className="text-sm font-bold text-[#0A0A0A] mt-0.5">{h.issueTitle}</p>
                        <p className="text-xs text-neutral-600 mt-1 leading-relaxed">
                          {h.explanation}
                        </p>
                      </div>
                    ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="bg-white border border-neutral-200 p-4 sm:p-6 space-y-4 sm:space-y-5">
              {/* Selected 3 Slots Summary */}
              <div>
                <p className="font-mono text-xs text-neutral-500 mb-2">
                  선택한 문제 목록 (탭해서 개선안 수정)
                </p>
                <div className="grid grid-cols-3 gap-1.5 sm:gap-2">
                  {[0, 1, 2].map((slotIdx) => {
                    const sel = selections[slotIdx];
                    const h = sel
                      ? scenario.hotspots.find((item) => item.id === sel.hotspotId)
                      : null;
                    const isFocused = sel && sel.hotspotId === focusedId;
                    return (
                      <button
                        key={slotIdx}
                        type="button"
                        disabled={!sel}
                        onClick={() => {
                          if (!sel) return;
                          playClick();
                          setFocusedId(sel.hotspotId);
                          setMobileSheetOpen(true);
                        }}
                        className={`p-2 sm:p-2.5 text-left border transition-colors ${
                          !sel
                            ? 'border-dashed border-neutral-300 bg-neutral-50 text-neutral-400 cursor-default'
                            : isFocused
                              ? 'border-[#1D4ED8] bg-[#1D4ED8] text-white cursor-pointer'
                              : 'border-[#0A0A0A] bg-white text-[#0A0A0A] cursor-pointer'
                        }`}
                      >
                        <div className="flex items-center justify-between font-mono text-[10px]">
                          <span>#{slotIdx + 1}</span>
                          <span>{sel ? (sel.fixId ? '완료' : '선택') : '대기'}</span>
                        </div>
                        <p className="text-[11px] sm:text-xs font-semibold truncate mt-1">
                          {h ? h.areaLabel : '화면 탭'}
                        </p>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Desktop inline Active Hotspot Fix Selector */}
              <div className="hidden lg:block pt-4 border-t border-neutral-200">
                {focusedHotspot && focusedSelection ? (
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <div>
                        <p className="font-mono text-xs text-[#1D4ED8] font-semibold">
                          선택된 영역: {focusedHotspot.areaLabel}
                        </p>
                        <h2 className="text-sm font-bold text-[#0A0A0A] mt-0.5">
                          이 문제의 가장 적절한 UX 개선 방법을 선택하세요
                        </h2>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeHotspot(focusedHotspot.id)}
                        className="text-xs text-neutral-500 hover:text-red-600 underline shrink-0 cursor-pointer"
                      >
                        선택 해제
                      </button>
                    </div>

                    <div className="space-y-2">
                      {focusedHotspot.fixOptions.map((opt) => {
                        const active = focusedSelection.fixId === opt.id;
                        return (
                          <button
                            key={opt.id}
                            type="button"
                            onClick={() => setFixForHotspot(focusedHotspot.id, opt.id)}
                            className={`w-full text-left p-3.5 border text-xs sm:text-sm leading-snug transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                              active
                                ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] font-semibold'
                                : 'bg-white text-neutral-800 border-neutral-200 hover:border-[#0A0A0A]'
                            }`}
                          >
                            <span>{opt.label}</span>
                            {active && (
                              <Check
                                className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5"
                                aria-hidden="true"
                              />
                            )}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                ) : (
                  <div className="py-10 text-center border border-dashed border-neutral-300 bg-neutral-50 px-4">
                    <p className="text-sm font-semibold text-[#0A0A0A]">
                      좌측 화면에서 문제가 있는 UI 영역을 클릭하세요
                    </p>
                    <p className="text-xs text-neutral-500 mt-1">
                      영역을 선택하면 이곳에 3가지 UX 개선 전략이 나타납니다.
                    </p>
                  </div>
                )}
              </div>

              {/* Submit Button */}
              <div className="pt-3 sm:pt-4 border-t border-neutral-200 flex items-center justify-between gap-3">
                <span className="text-xs text-neutral-500">
                  {allThreeReady
                    ? '3개 문제와 개선안이 준비되었습니다.'
                    : '문제 3곳을 탭해 개선안을 고르세요.'}
                </span>
                <button
                  type="button"
                  disabled={!allThreeReady}
                  onClick={handleSubmit}
                  className="h-12 px-6 sm:px-7 bg-[#0A0A0A] text-white font-semibold text-sm hover:bg-[#1D4ED8] disabled:bg-neutral-200 disabled:text-neutral-400 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap shrink-0"
                >
                  진단 제출하기
                </button>
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Mobile Instant Bottom-Sheet Fix Selector (Zero Scrolling Required!) */}
      {!result && mobileSheetOpen && focusedHotspot && focusedSelection && (
        <div className="lg:hidden fixed inset-0 z-50 flex flex-col justify-end bg-black/45">
          <button
            type="button"
            aria-label="닫기"
            onClick={() => setMobileSheetOpen(false)}
            className="flex-1 w-full cursor-default"
          />
          <div className="w-full bg-white border-t-2 border-[#0A0A0A] p-4 pb-6 shadow-2xl max-h-[82vh] overflow-y-auto">
            <div className="flex items-start justify-between gap-3 pb-3 border-b border-neutral-200 mb-3">
              <div className="min-w-0">
                <p className="font-mono text-[11px] text-[#1D4ED8] font-semibold">
                  선택된 영역 · {focusedHotspot.areaLabel}
                </p>
                <h2 className="text-sm font-bold text-[#0A0A0A] mt-0.5">
                  가장 적절한 UX 개선 방법을 선택하세요
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                aria-label="닫기"
                className="w-9 h-9 inline-flex items-center justify-center text-neutral-500 hover:text-[#0A0A0A] shrink-0"
              >
                <X className="w-5 h-5" aria-hidden="true" />
              </button>
            </div>

            <div className="space-y-2">
              {focusedHotspot.fixOptions.map((opt) => {
                const active = focusedSelection.fixId === opt.id;
                return (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setFixForHotspot(focusedHotspot.id, opt.id)}
                    className={`w-full text-left p-3.5 border text-xs leading-relaxed transition-colors flex items-start justify-between gap-3 cursor-pointer ${
                      active
                        ? 'bg-[#0A0A0A] text-white border-[#0A0A0A] font-semibold'
                        : 'bg-white text-neutral-800 border-neutral-200 active:bg-neutral-50'
                    }`}
                  >
                    <span>{opt.label}</span>
                    {active && (
                      <Check
                        className="w-4 h-4 text-[#CCFF00] shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                    )}
                  </button>
                );
              })}
            </div>

            <div className="mt-4 pt-3 border-t border-neutral-200 flex items-center justify-between">
              <button
                type="button"
                onClick={() => removeHotspot(focusedHotspot.id)}
                className="h-10 px-3 text-xs font-medium text-red-600 hover:underline cursor-pointer"
              >
                이 영역 선택 해제
              </button>
              <button
                type="button"
                onClick={() => setMobileSheetOpen(false)}
                className="h-10 px-4 bg-neutral-100 text-[#0A0A0A] text-xs font-semibold cursor-pointer"
              >
                닫기
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

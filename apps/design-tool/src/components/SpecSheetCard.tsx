import React from 'react';
import { ARCHETYPES } from '../data/archetypes';
import { ToolArchetype, ToolId } from '../types/quiz';
import { ShortcutCombo } from './Keycap';
import { ToolIcon } from './ToolIcons';

interface SpecSheetCardProps {
  archetype: ToolArchetype;
  cardRef?: React.RefObject<HTMLDivElement | null>;
  onInspectTool?: (toolId: ToolId) => void;
}

export const SpecSheetCard: React.FC<SpecSheetCardProps> = ({
  archetype,
  cardRef,
  onInspectTool,
}) => {
  const bestPartner = ARCHETYPES[archetype.bestSynergy.toolId];
  const worstPartner = ARCHETYPES[archetype.fatalError.toolId];

  return (
    <div
      ref={cardRef}
      style={{
        backgroundColor: '#FFFFFF',
        borderColor: '#E5E7EB',
        color: '#111827',
        boxShadow: '0 10px 32px rgba(17, 24, 39, 0.08)',
      }}
      className="w-full rounded-2xl border overflow-hidden"
    >
      {/* Top OS Inspector Window Bar */}
      <div
        style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}
        className="flex items-center justify-between px-4 py-3 border-b"
      >
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span
            style={{ backgroundColor: '#FF5F56', borderColor: '#E0443E' }}
            className="w-2.5 h-2.5 rounded-full border"
          />
          <span
            style={{ backgroundColor: '#FFBD2E', borderColor: '#DEA123' }}
            className="w-2.5 h-2.5 rounded-full border"
          />
          <span
            style={{ backgroundColor: '#27C93F', borderColor: '#1AAB29' }}
            className="w-2.5 h-2.5 rounded-full border"
          />
        </div>
        <span
          style={{ color: '#374151' }}
          className="font-mono text-[11px] font-bold tracking-tight"
        >
          SPEC_ID: #2026-TOOL
        </span>
        <span
          style={{ color: '#9CA3AF' }}
          className="font-mono text-[11px] font-semibold tabular-nums"
        >
          NO.{archetype.specNumber}
        </span>
      </div>

      {/* Hero Inspector Showcase */}
      <div
        style={{ borderColor: '#E5E7EB' }}
        className="px-5 pt-5 pb-5 border-b"
      >
        {/* Top Row: Vector Icon in Bounding Box + Shortcut Keycap Block */}
        <div className="flex items-center gap-4">
          {/* Vector Tool Artboard with 4 Corner Resize Handles */}
          <div className="relative shrink-0 p-1">
            <div
              style={{
                backgroundColor: '#F9FAFB',
                borderColor: '#0D99FF',
                backgroundImage:
                  'linear-gradient(to right, #E5E7EB 1px, transparent 1px), linear-gradient(to bottom, #E5E7EB 1px, transparent 1px)',
                backgroundSize: '12px 12px',
              }}
              className="relative w-[96px] h-[96px] border-[1.5px] flex items-center justify-center"
            >
              {/* 4 Corner Handles */}
              <span
                style={{ backgroundColor: '#FFFFFF', borderColor: '#0D99FF' }}
                className="absolute -top-[4.5px] -left-[4.5px] w-2 h-2 border-[1.5px]"
              />
              <span
                style={{ backgroundColor: '#FFFFFF', borderColor: '#0D99FF' }}
                className="absolute -top-[4.5px] -right-[4.5px] w-2 h-2 border-[1.5px]"
              />
              <span
                style={{ backgroundColor: '#FFFFFF', borderColor: '#0D99FF' }}
                className="absolute -bottom-[4.5px] -left-[4.5px] w-2 h-2 border-[1.5px]"
              />
              <span
                style={{ backgroundColor: '#FFFFFF', borderColor: '#0D99FF' }}
                className="absolute -bottom-[4.5px] -right-[4.5px] w-2 h-2 border-[1.5px]"
              />

              <ToolIcon toolId={archetype.id} size={72} />
            </div>
            <div
              style={{ color: '#0D99FF' }}
              className="mt-1.5 text-center font-mono text-[9.5px] font-semibold tabular-nums leading-none"
            >
              {archetype.coordinates.w} × {archetype.coordinates.h}
            </div>
          </div>

          {/* Right Identity Meta & 3D Shortcut Keycap */}
          <div className="min-w-0 flex-1">
            <div className="flex items-center gap-2 mb-2">
              <span
                style={{
                  backgroundColor: archetype.accentBg,
                  color: archetype.accentColor,
                }}
                className="inline-block px-2 py-0.5 rounded-[4px] font-mono text-[10px] font-bold tracking-tight"
              >
                {archetype.badgeText}
              </span>
            </div>

            <div className="mb-2.5">
              <ShortcutCombo
                keys={archetype.keycaps}
                size="md"
                accentColor={archetype.accentColor}
              />
            </div>

            <p
              style={{ color: '#6B7280' }}
              className="font-mono text-[10px] tabular-nums"
            >
              X:{archetype.coordinates.x} &nbsp; Y:{archetype.coordinates.y}
            </p>
          </div>
        </div>

        {/* Archetype Name & Sharp Catchphrase */}
        <div className="mt-4">
          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h1
              style={{ color: '#111827' }}
              className="text-[22px] sm:text-[24px] font-extrabold tracking-tight leading-snug"
            >
              {archetype.name}
            </h1>
            <span
              style={{ color: '#6B7280' }}
              className="text-[12.5px] font-medium"
            >
              {archetype.koreanSubtitle}
            </span>
          </div>

          <p
            style={{ color: archetype.accentColor }}
            className="mt-1.5 text-[15px] font-bold leading-snug"
          >
            “{archetype.catchphrase}”
          </p>
          <p
            style={{ color: '#4B5563' }}
            className="mt-1 text-[13.5px] leading-[1.55]"
          >
            {archetype.summary}
          </p>
        </div>
      </div>

      {/* System Stats Section */}
      <div
        style={{ borderColor: '#E5E7EB' }}
        className="px-5 py-4 border-b"
      >
        <div className="flex items-center justify-between mb-3">
          <span
            style={{ color: '#111827' }}
            className="text-[12px] font-bold tracking-tight"
          >
            시스템 스펙 지표
          </span>
          <span
            style={{ color: '#9CA3AF' }}
            className="font-mono text-[10px] font-medium"
          >
            SYSTEM_STATS
          </span>
        </div>

        <div className="space-y-3">
          {archetype.stats.map((stat) => (
            <div key={stat.enLabel}>
              <div className="flex items-center justify-between text-[12px] mb-1">
                <div className="flex items-center gap-1.5">
                  <span style={{ color: '#1F2937' }} className="font-semibold">
                    {stat.label}
                  </span>
                  <span
                    style={{ color: '#9CA3AF' }}
                    className="font-mono text-[10.5px]"
                  >
                    ({stat.enLabel})
                  </span>
                </div>
                <span
                  style={{ color: '#111827' }}
                  className="font-mono text-[12px] font-bold tabular-nums"
                >
                  {stat.value}%
                </span>
              </div>

              {/* Property Slider Bar */}
              <div
                style={{ backgroundColor: '#F3F4F6', borderColor: '#E5E7EB' }}
                className="h-2.5 w-full rounded-full border overflow-hidden p-[1px]"
              >
                <div
                  style={{
                    width: `${stat.value}%`,
                    backgroundColor: stat.barColor,
                  }}
                  className="h-full rounded-full"
                />
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Core Behavior Section */}
      <div
        style={{ borderColor: '#E5E7EB' }}
        className="px-5 py-4 border-b"
      >
        <div className="flex items-center justify-between mb-3">
          <span
            style={{ color: '#111827' }}
            className="text-[12px] font-bold tracking-tight"
          >
            핵심 작동 원리
          </span>
          <span
            style={{ color: '#9CA3AF' }}
            className="font-mono text-[10px] font-medium"
          >
            CORE_BEHAVIOR
          </span>
        </div>

        <ul className="space-y-2.5">
          {archetype.coreBehaviors.map((behavior, idx) => (
            <li key={idx} className="flex items-start gap-2.5 text-[13px] leading-[1.58]">
              <span
                style={{
                  backgroundColor: '#F3F4F6',
                  color: '#4B5563',
                  borderColor: '#E5E7EB',
                }}
                className="mt-0.5 w-5 h-5 shrink-0 rounded-[4px] border font-mono text-[10px] font-bold flex items-center justify-center tabular-nums"
              >
                0{idx + 1}
              </span>
              <span style={{ color: '#374151' }}>{behavior}</span>
            </li>
          ))}
        </ul>
      </div>

      {/* Synergy & Conflict Section */}
      <div
        style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}
        className="px-5 py-4 border-b"
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          {/* Best Synergy */}
          <button
            type="button"
            onClick={() => onInspectTool?.(bestPartner.id)}
            style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB' }}
            className="text-left p-3 rounded-xl border hover:border-[#0ACF83] transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <span
                style={{ color: '#059669' }}
                className="text-[11px] font-bold tracking-tight"
              >
                환상의 단축키 궁합
              </span>
              <span
                style={{ color: '#0ACF83' }}
                className="font-mono text-[9.5px] font-bold"
              >
                SYNERGY
              </span>
            </div>

            <div className="flex items-center gap-2 mb-1.5">
              <div
                style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}
                className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
              >
                <ToolIcon toolId={bestPartner.id} size={24} />
              </div>
              <div className="min-w-0">
                <p
                  style={{ color: '#111827' }}
                  className="text-[12.5px] font-bold truncate leading-tight"
                >
                  {bestPartner.name}
                </p>
                <p
                  style={{ color: '#6B7280' }}
                  className="font-mono text-[10px] truncate"
                >
                  [{bestPartner.shortcutLabel}]
                </p>
              </div>
            </div>

            <p
              style={{ color: '#4B5563' }}
              className="text-[11.5px] leading-[1.45]"
            >
              {archetype.bestSynergy.reason}
            </p>
          </button>

          {/* Fatal Error / Worst Match */}
          <button
            type="button"
            onClick={() => onInspectTool?.(worstPartner.id)}
            style={{ backgroundColor: '#FFFFFF', borderColor: '#E5E7EB' }}
            className="text-left p-3 rounded-xl border hover:border-[#FF5C00] transition-colors cursor-pointer"
          >
            <div className="flex items-center justify-between mb-2">
              <span
                style={{ color: '#EA580C' }}
                className="text-[11px] font-bold tracking-tight"
              >
                치명적 충돌 오류
              </span>
              <span
                style={{ color: '#FF5C00' }}
                className="font-mono text-[9.5px] font-bold"
              >
                FATAL_ERR
              </span>
            </div>

            <div className="flex items-center gap-2 mb-1.5">
              <div
                style={{ backgroundColor: '#F9FAFB', borderColor: '#E5E7EB' }}
                className="w-8 h-8 rounded-lg border flex items-center justify-center shrink-0"
              >
                <ToolIcon toolId={worstPartner.id} size={24} />
              </div>
              <div className="min-w-0">
                <p
                  style={{ color: '#111827' }}
                  className="text-[12.5px] font-bold truncate leading-tight"
                >
                  {worstPartner.name}
                </p>
                <p
                  style={{ color: '#6B7280' }}
                  className="font-mono text-[10px] truncate"
                >
                  [{worstPartner.shortcutLabel}]
                </p>
              </div>
            </div>

            <p
              style={{ color: '#4B5563' }}
              className="text-[11.5px] leading-[1.45]"
            >
              {archetype.fatalError.reason}
            </p>
          </button>
        </div>
      </div>

      {/* Spec Sheet Micro Footer */}
      <div
        style={{ backgroundColor: '#FFFFFF', color: '#9CA3AF' }}
        className="px-5 py-2.5 flex items-center justify-between font-mono text-[10px] tabular-nums"
      >
        <span>TOOL_IDENTITY_TEST v2.6</span>
        <span>DESIGN_TOOL_SPEC_SCANNER</span>
      </div>
    </div>
  );
};

import React from 'react';
import { ARCHETYPES } from '../data/archetypes';
import { ToolArchetype } from '../types/quiz';
import { ShortcutCombo } from './Keycap';
import { ToolIcon } from './ToolIcons';

interface CompactSpecExportCardProps {
  archetype: ToolArchetype;
  exportRef: React.RefObject<HTMLDivElement | null>;
}

/**
 * Compact, core-only shareable card rendered off-screen for crisp html2canvas PNG export.
 * Uses strictly explicit HEX/RGB colors so html2canvas never encounters unsupported CSS color functions.
 */
export const CompactSpecExportCard: React.FC<CompactSpecExportCardProps> = ({
  archetype,
  exportRef,
}) => {
  const bestPartner = ARCHETYPES[archetype.bestSynergy.toolId];
  const worstPartner = ARCHETYPES[archetype.fatalError.toolId];

  return (
    <div
      aria-hidden="true"
      style={{
        position: 'fixed',
        left: '-9999px',
        top: 0,
        pointerEvents: 'none',
        zIndex: -1,
      }}
    >
      {/* Outer Figma Canvas Padding Wrapper */}
      <div
        ref={exportRef}
        style={{
          width: '452px',
          padding: '18px',
          backgroundColor: '#F3F4F6',
          backgroundImage: 'radial-gradient(#D1D5DB 1px, transparent 1px)',
          backgroundSize: '20px 20px',
          fontFamily:
            '"Pretendard Variable", "Pretendard", -apple-system, BlinkMacSystemFont, system-ui, sans-serif',
        }}
      >
        {/* Main Core Spec Window Card */}
        <div
          style={{
            backgroundColor: '#FFFFFF',
            borderColor: '#E5E7EB',
            color: '#111827',
            borderWidth: '1px',
            borderStyle: 'solid',
            borderRadius: '16px',
            overflow: 'hidden',
            boxShadow: '0 10px 28px rgba(17, 24, 39, 0.08)',
          }}
        >
          {/* Top OS Inspector Bar */}
          <div
            style={{
              backgroundColor: '#F9FAFB',
              borderBottom: '1px solid #E5E7EB',
              padding: '11px 16px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '6px' }}>
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '9999px',
                  backgroundColor: '#FF5F56',
                  border: '1px solid #E0443E',
                  display: 'inline-block',
                }}
              />
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '9999px',
                  backgroundColor: '#FFBD2E',
                  border: '1px solid #DEA123',
                  display: 'inline-block',
                }}
              />
              <span
                style={{
                  width: '10px',
                  height: '10px',
                  borderRadius: '9999px',
                  backgroundColor: '#27C93F',
                  border: '1px solid #1AAB29',
                  display: 'inline-block',
                }}
              />
            </div>

            <span
              style={{
                color: '#374151',
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '11px',
                fontWeight: 700,
                letterSpacing: '-0.02em',
              }}
            >
              SPEC_ID: #2026-TOOL
            </span>

            <span
              style={{
                color: '#9CA3AF',
                fontFamily: '"JetBrains Mono", monospace',
                fontSize: '11px',
                fontWeight: 600,
              }}
            >
              NO.{archetype.specNumber}
            </span>
          </div>

          {/* Core Identity Block */}
          <div
            style={{
              padding: '20px 20px 18px 20px',
              borderBottom: '1px solid #E5E7EB',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '16px' }}>
              {/* Vector Icon inside Figma Bounding Box */}
              <div style={{ flexShrink: 0, padding: '4px' }}>
                <div
                  style={{
                    position: 'relative',
                    width: '92px',
                    height: '92px',
                    backgroundColor: '#F9FAFB',
                    border: '1.5px solid #0D99FF',
                    backgroundImage:
                      'linear-gradient(to right, #E5E7EB 1px, transparent 1px), linear-gradient(to bottom, #E5E7EB 1px, transparent 1px)',
                    backgroundSize: '12px 12px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                  }}
                >
                  <span
                    style={{
                      position: 'absolute',
                      top: '-4.5px',
                      left: '-4.5px',
                      width: '8px',
                      height: '8px',
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid #0D99FF',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      top: '-4.5px',
                      right: '-4.5px',
                      width: '8px',
                      height: '8px',
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid #0D99FF',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-4.5px',
                      left: '-4.5px',
                      width: '8px',
                      height: '8px',
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid #0D99FF',
                    }}
                  />
                  <span
                    style={{
                      position: 'absolute',
                      bottom: '-4.5px',
                      right: '-4.5px',
                      width: '8px',
                      height: '8px',
                      backgroundColor: '#FFFFFF',
                      border: '1.5px solid #0D99FF',
                    }}
                  />

                  <ToolIcon toolId={archetype.id} size={68} />
                </div>
              </div>

              {/* Badge, Keycaps, Coordinates */}
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ marginBottom: '8px' }}>
                  <span
                    style={{
                      display: 'inline-block',
                      padding: '2px 8px',
                      borderRadius: '4px',
                      backgroundColor: archetype.accentBg,
                      color: archetype.accentColor,
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '10px',
                      fontWeight: 700,
                    }}
                  >
                    {archetype.badgeText}
                  </span>
                </div>

                <div style={{ marginBottom: '10px' }}>
                  <ShortcutCombo
                    keys={archetype.keycaps}
                    size="md"
                    accentColor={archetype.accentColor}
                  />
                </div>

                <div
                  style={{
                    color: '#6B7280',
                    fontFamily: '"JetBrains Mono", monospace',
                    fontSize: '10px',
                  }}
                >
                  X:{archetype.coordinates.x} &nbsp; Y:{archetype.coordinates.y}
                </div>
              </div>
            </div>

            {/* Name & One-Line Catchphrase */}
            <div style={{ marginTop: '14px' }}>
              <div
                style={{
                  display: 'flex',
                  alignItems: 'baseline',
                  flexWrap: 'wrap',
                  gap: '8px',
                }}
              >
                <div
                  style={{
                    color: '#111827',
                    fontSize: '22px',
                    fontWeight: 800,
                    letterSpacing: '-0.02em',
                    lineHeight: 1.25,
                  }}
                >
                  {archetype.name}
                </div>
                <div
                  style={{
                    color: '#6B7280',
                    fontSize: '12px',
                    fontWeight: 500,
                  }}
                >
                  {archetype.koreanSubtitle}
                </div>
              </div>

              <div
                style={{
                  marginTop: '6px',
                  color: archetype.accentColor,
                  fontSize: '14.5px',
                  fontWeight: 700,
                  lineHeight: 1.4,
                }}
              >
                “{archetype.catchphrase}”
              </div>

              <div
                style={{
                  marginTop: '4px',
                  color: '#4B5563',
                  fontSize: '13px',
                  lineHeight: 1.5,
                }}
              >
                {archetype.summary}
              </div>
            </div>
          </div>

          {/* Core System Stats (3 Horizontal Bars) */}
          <div
            style={{
              padding: '14px 20px',
              borderBottom: '1px solid #E5E7EB',
            }}
          >
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                marginBottom: '10px',
              }}
            >
              <span style={{ color: '#111827', fontSize: '11.5px', fontWeight: 700 }}>
                시스템 스펙 지표
              </span>
              <span
                style={{
                  color: '#9CA3AF',
                  fontFamily: '"JetBrains Mono", monospace',
                  fontSize: '10px',
                }}
              >
                SYSTEM_STATS
              </span>
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: '9px' }}>
              {archetype.stats.map((stat) => (
                <div key={stat.enLabel}>
                  <div
                    style={{
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      fontSize: '11.5px',
                      marginBottom: '4px',
                    }}
                  >
                    <div>
                      <span style={{ color: '#1F2937', fontWeight: 600 }}>
                        {stat.label}
                      </span>{' '}
                      <span
                        style={{
                          color: '#9CA3AF',
                          fontFamily: '"JetBrains Mono", monospace',
                          fontSize: '10px',
                        }}
                      >
                        ({stat.enLabel})
                      </span>
                    </div>
                    <span
                      style={{
                        color: '#111827',
                        fontFamily: '"JetBrains Mono", monospace',
                        fontWeight: 700,
                      }}
                    >
                      {stat.value}%
                    </span>
                  </div>

                  <div
                    style={{
                      height: '8px',
                      width: '100%',
                      backgroundColor: '#F3F4F6',
                      border: '1px solid #E5E7EB',
                      borderRadius: '9999px',
                      overflow: 'hidden',
                      padding: '1px',
                    }}
                  >
                    <div
                      style={{
                        width: `${stat.value}%`,
                        height: '100%',
                        backgroundColor: stat.barColor,
                        borderRadius: '9999px',
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Compact Synergy & Fatal Error Summary Strip */}
          <div
            style={{
              backgroundColor: '#F9FAFB',
              padding: '12px 20px',
              borderBottom: '1px solid #E5E7EB',
              display: 'grid',
              gridTemplateColumns: '1fr 1fr',
              gap: '10px',
            }}
          >
            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '10px',
                padding: '9px 10px',
              }}
            >
              <div
                style={{
                  color: '#059669',
                  fontSize: '10.5px',
                  fontWeight: 700,
                  marginBottom: '6px',
                }}
              >
                환상의 궁합
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '6px',
                    backgroundColor: '#F9FAFB',
                    border: '1px solid #E5E7EB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ToolIcon toolId={bestPartner.id} size={20} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      color: '#111827',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {bestPartner.name}
                  </div>
                  <div
                    style={{
                      color: '#6B7280',
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '9.5px',
                    }}
                  >
                    [{bestPartner.shortcutLabel}]
                  </div>
                </div>
              </div>
            </div>

            <div
              style={{
                backgroundColor: '#FFFFFF',
                border: '1px solid #E5E7EB',
                borderRadius: '10px',
                padding: '9px 10px',
              }}
            >
              <div
                style={{
                  color: '#EA580C',
                  fontSize: '10.5px',
                  fontWeight: 700,
                  marginBottom: '6px',
                }}
              >
                치명적 충돌
              </div>
              <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                <div
                  style={{
                    width: '28px',
                    height: '28px',
                    borderRadius: '6px',
                    backgroundColor: '#F9FAFB',
                    border: '1px solid #E5E7EB',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    flexShrink: 0,
                  }}
                >
                  <ToolIcon toolId={worstPartner.id} size={20} />
                </div>
                <div style={{ minWidth: 0 }}>
                  <div
                    style={{
                      color: '#111827',
                      fontSize: '11.5px',
                      fontWeight: 700,
                      whiteSpace: 'nowrap',
                      overflow: 'hidden',
                      textOverflow: 'ellipsis',
                    }}
                  >
                    {worstPartner.name}
                  </div>
                  <div
                    style={{
                      color: '#6B7280',
                      fontFamily: '"JetBrains Mono", monospace',
                      fontSize: '9.5px',
                    }}
                  >
                    [{worstPartner.shortcutLabel}]
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Micro Footer */}
          <div
            style={{
              backgroundColor: '#FFFFFF',
              color: '#9CA3AF',
              padding: '9px 20px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              fontFamily: '"JetBrains Mono", monospace',
              fontSize: '9.5px',
            }}
          >
            <span>TOOL_IDENTITY_TEST v2.6</span>
            <span>내가 디자인 툴·단축키로 태어난다면?</span>
          </div>
        </div>
      </div>
    </div>
  );
};

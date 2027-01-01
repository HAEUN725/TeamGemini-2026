import React from 'react';

interface KeycapProps {
  label: string;
  size?: 'sm' | 'md' | 'lg';
  pressed?: boolean;
  accent?: boolean;
  accentColor?: string;
  interactive?: boolean;
  onClick?: () => void;
}

export const Keycap: React.FC<KeycapProps> = ({
  label,
  size = 'md',
  pressed = false,
  accent = false,
  accentColor = '#0D99FF',
  interactive = false,
  onClick,
}) => {
  const isWide = label.length > 2;

  const sizeClasses = {
    sm: `${isWide ? 'px-2.5 min-w-[44px]' : 'w-8'} h-8 text-[11px] rounded-[7px]`,
    md: `${isWide ? 'px-3.5 min-w-[58px]' : 'w-11'} h-10 text-xs rounded-[9px]`,
    lg: `${isWide ? 'px-4 min-w-[74px]' : 'w-14'} h-14 text-base rounded-[12px]`,
  }[size];

  const baseStyle: React.CSSProperties = {
    backgroundColor: accent ? accentColor : '#FFFFFF',
    color: accent ? '#FFFFFF' : '#111827',
    borderColor: accent ? accentColor : '#D1D5DB',
    boxShadow: pressed
      ? '0 1px 0 0 #9CA3AF, inset 0 1px 2px rgba(0, 0, 0, 0.08)'
      : accent
        ? '0 4px 0 0 rgba(17, 24, 39, 0.25), 0 6px 12px rgba(17, 24, 39, 0.12)'
        : '0 4px 0 0 #D1D5DB, 0 5px 10px rgba(17, 24, 39, 0.06)',
    transform: pressed ? 'translateY(3px)' : 'translateY(0px)',
  };

  const Component = interactive ? 'button' : 'span';

  return (
    <Component
      type={interactive ? 'button' : undefined}
      onClick={onClick}
      style={baseStyle}
      className={`inline-flex items-center justify-center font-mono font-bold tracking-tight border select-none transition-all duration-150 ${sizeClasses} ${
        interactive
          ? 'cursor-pointer active:translate-y-[3px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#0D99FF]'
          : ''
      }`}
    >
      <span className="leading-none">{label}</span>
    </Component>
  );
};

interface ShortcutComboProps {
  keys: string[];
  size?: 'sm' | 'md' | 'lg';
  accentColor?: string;
}

export const ShortcutCombo: React.FC<ShortcutComboProps> = ({
  keys,
  size = 'md',
  accentColor,
}) => {
  return (
    <div className="inline-flex items-center gap-1.5">
      {keys.map((key, index) => (
        <React.Fragment key={`${key}-${index}`}>
          <Keycap
            label={key}
            size={size}
            accent={index === keys.length - 1 && Boolean(accentColor)}
            accentColor={accentColor}
          />
          {index < keys.length - 1 && (
            <span className="font-mono text-xs font-semibold text-[#9CA3AF] px-0.5 select-none">
              +
            </span>
          )}
        </React.Fragment>
      ))}
    </div>
  );
};

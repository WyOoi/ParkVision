import React from 'react';

interface StatCardProps {
  label: string;
  value: string | number;
  sublabel?: string;
  tone?: 'neutral' | 'available' | 'occupied' | 'navy';
  badge?: string;
}

const TONE_ACCENTS: Record<NonNullable<StatCardProps['tone']>, string> = {
  neutral: 'border-l-[#496579]',
  navy: 'border-l-[#172B3A]',
  available: 'border-l-[#2E8B57]',
  occupied: 'border-l-[#D9534F]',
};

export const StatCard: React.FC<StatCardProps> = ({
  label,
  value,
  sublabel,
  tone = 'neutral',
  badge,
}) => {
  return (
    <div
      className={`rounded-lg border border-[#E2E8F0] border-l-4 ${TONE_ACCENTS[tone]} bg-white px-4 py-3.5`}
    >
      <div className="flex items-center justify-between gap-2">
        <span className="text-xs font-medium text-[#718096]">{label}</span>
        {badge && (
          <span className="rounded bg-[#F5F7F8] px-1.5 py-0.5 text-[10px] font-medium text-[#496579]">
            {badge}
          </span>
        )}
      </div>
      <div className="mt-1.5 text-2xl font-semibold tabular-nums tracking-tight text-[#263238]">
        {value}
      </div>
      {sublabel && <div className="mt-1 text-xs text-[#718096]">{sublabel}</div>}
    </div>
  );
};

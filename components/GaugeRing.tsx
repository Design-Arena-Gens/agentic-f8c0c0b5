"use client";

interface GaugeRingProps {
  value: number;
  size?: number;
  strokeWidth?: number;
  label: string;
  accent?: string;
}

export function GaugeRing({
  value,
  size = 120,
  strokeWidth = 12,
  label,
  accent = "#f97316"
}: GaugeRingProps) {
  const radius = (size - strokeWidth) / 2;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (value / 100) * circumference;

  return (
    <div className="flex flex-col items-center gap-3 text-white">
      <svg width={size} height={size} className="drop-shadow-[0_8px_22px_rgba(249,115,22,0.25)]">
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke="rgba(255,255,255,0.12)"
          strokeWidth={strokeWidth}
          fill="transparent"
        />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={radius}
          stroke={accent}
          strokeWidth={strokeWidth}
          fill="transparent"
          strokeDasharray={`${circumference} ${circumference}`}
          strokeDashoffset={offset}
          strokeLinecap="round"
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text
          x="50%"
          y="52%"
          textAnchor="middle"
          fill="white"
          fontSize="38"
          fontWeight="700"
        >
          {value}
        </text>
        <text x="50%" y="68%" textAnchor="middle" fill="rgba(255,255,255,0.6)" fontSize="16">
          score
        </text>
      </svg>
      <span className="text-sm font-semibold uppercase tracking-widest text-white/60">
        {label}
      </span>
    </div>
  );
}

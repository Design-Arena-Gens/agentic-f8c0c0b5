"use client";

import { memo } from "react";

interface TrendSparklineProps {
  data: number[];
  color?: string;
}

export const TrendSparkline = memo(function TrendSparkline({
  data,
  color = "#818cf8"
}: TrendSparklineProps) {
  const max = Math.max(...data);
  const min = Math.min(...data);
  const points = data
    .map((value, idx) => {
      const x = (idx / (data.length - 1 || 1)) * 100;
      const y = ((max - value) / (max - min || 1)) * 100;
      return `${x},${y}`;
    })
    .join(" ");

  return (
    <svg
      viewBox="0 0 100 100"
      className="h-12 w-full overflow-visible"
      preserveAspectRatio="none"
    >
      <polyline
        fill="none"
        stroke={color}
        strokeWidth={6}
        strokeLinecap="round"
        strokeLinejoin="round"
        points={points}
        opacity={0.8}
      />
      <defs>
        <linearGradient id="spark-gradient" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.35" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <polyline
        fill="url(#spark-gradient)"
        stroke="none"
        points={`0,100 ${points} 100,100`}
      />
    </svg>
  );
});

"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

const data = [
  { w: "W1", v: 12 },
  { w: "W2", v: 18 },
  { w: "W3", v: 15 },
  { w: "W4", v: 26 },
  { w: "W5", v: 22 },
  { w: "W6", v: 30 },
];

export function VolumeChart() {
  return (
    <div className="h-48 w-full rounded-card border border-line bg-white p-4">
      <p className="label-caps mb-2">Analysis volume</p>
      <div className="h-36 w-full min-h-[144px] min-w-0">
        <ResponsiveContainer width="100%" height={144}>
          <AreaChart data={data} margin={{ top: 8, right: 8, left: 0, bottom: 0 }}>
            <defs>
              <linearGradient id="lexFill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0%" stopColor="#534AB7" stopOpacity={0.35} />
                <stop offset="100%" stopColor="#534AB7" stopOpacity={0} />
              </linearGradient>
            </defs>
            <XAxis dataKey="w" tickLine={false} axisLine={false} fontSize={11} stroke="#9898A6" />
            <YAxis hide domain={[0, "dataMax + 6"]} />
            <Tooltip
              contentStyle={{
                borderRadius: 8,
                border: "1px solid #E2E2DA",
                fontSize: 12,
              }}
            />
            <Area
              type="monotone"
              dataKey="v"
              stroke="#534AB7"
              strokeWidth={2}
              fill="url(#lexFill)"
              dot={false}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

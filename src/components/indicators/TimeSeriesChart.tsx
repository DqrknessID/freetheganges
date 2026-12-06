import React from 'react';
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ReferenceLine,
} from 'recharts';
import { ChartDataPoint } from '../../types';
import { useTheme } from '../../utils/ThemeContext';

interface TimeSeriesChartProps {
  data: ChartDataPoint[];
  primaryStation: string;
  secondaryStation: string;
  parameterName: string;
  unit: string;
  selectedStandard: 'WHO' | 'CPCB' | 'ECR';
  thresholdLimit?: number;
}

export const TimeSeriesChart: React.FC<TimeSeriesChartProps> = ({
  data,
  primaryStation,
  secondaryStation,
  parameterName,
  unit,
  selectedStandard,
  thresholdLimit,
}) => {
  const { theme } = useTheme();
  const isDark = theme === 'dark';

  const gridStroke = isDark ? '#2E3E6A' : '#D8D1C0';
  const axisColor = isDark ? '#C6D1EA' : '#3A4356';
  const tickLineColor = isDark ? '#2E3E6A' : '#CFC6B2';
  const primaryColor = isDark ? '#7DB4FF' : '#26419A';
  const secondaryColor = isDark ? '#34D399' : '#0B7A58';
  const thresholdColor = isDark ? '#F87171' : '#C42230';
  const thresholdLabelColor = isDark ? '#FCA5A5' : '#9E1A25';
  const activeDotStroke = isDark ? '#F6F3EB' : '#111622';

  const isJSDOM =
    typeof window !== 'undefined' &&
    (window.navigator?.userAgent?.includes('jsdom') || process.env.NODE_ENV === 'test');

  const CustomTooltip = ({ active, payload, label }: any) => {
    if (active && payload && payload.length) {
      return (
        <div className="bg-surface border-2 border-ink p-3 rounded-xl shadow-ink text-xs font-mono space-y-1.5 z-50">
          <div className="text-text-primary font-bold border-b border-border-subtle pb-1">
            {label} ({parameterName})
          </div>
          {payload.map((entry: any, index: number) => (
            <div key={`entry-${index}`} className="flex items-center justify-between gap-4">
              <span className="flex items-center gap-1.5 font-semibold" style={{ color: entry.color }}>
                <span className="w-2 h-2 rounded-full" style={{ backgroundColor: entry.color }} />
                <span>{entry.name}:</span>
              </span>
              <span className="font-bold text-text-primary">
                {entry.value} {unit}
              </span>
            </div>
          ))}
          {thresholdLimit !== undefined && (
            <div className="text-brand-crimsonDark border-t border-border-subtle pt-1 text-[11px] flex justify-between gap-4 font-semibold">
              <span>{selectedStandard} Standard:</span>
              <span className="font-bold">{thresholdLimit} {unit}</span>
            </div>
          )}
        </div>
      );
    }
    return null;
  };

  return (
    <div
      className="w-full bg-surface border-2 border-ink rounded-2xl shadow-ink p-4 sm:p-6 space-y-4 relative overflow-hidden"
      aria-label="Recharts Time-Series Engine Container"
    >
      {/* Chart Top Metadata Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 text-xs text-text-secondary border-b border-border-subtle pb-3">
        <div className="flex flex-wrap items-center gap-4">
          <span className="flex items-center gap-1.5 text-text-primary font-semibold">
            <span className="w-3.5 h-1 rounded-full" style={{ backgroundColor: primaryColor }} />
            <span>{primaryStation}</span>
          </span>
          <span className="flex items-center gap-1.5 text-text-primary font-semibold">
            <span className="w-3.5 h-1 rounded-full" style={{ backgroundColor: secondaryColor }} />
            <span>{secondaryStation}</span>
          </span>
          {thresholdLimit !== undefined && (
            <span className="flex items-center gap-1.5 text-brand-crimsonDark font-medium">
              <span className="w-3.5 h-0.5 border-t-2 border-dashed" style={{ borderColor: thresholdColor }} />
              <span>{selectedStandard} Regulatory Threshold ({thresholdLimit} {unit})</span>
            </span>
          )}
        </div>
        <div className="text-right">
          <span className="text-text-secondary font-medium">Period: 2021 to 2026 (Monthly Aggregate)</span>
        </div>
      </div>

      {/* Chart Subtitle & Engine Label */}
      <div className="flex items-center justify-between">
        <div className="text-sm font-bold text-text-primary font-display flex items-center gap-2">
          <span>Recharts Time-Series Engine Container</span>
          <span className="text-xs font-mono font-semibold bg-brand-cobaltSoft text-brand-cobaltDeep dark:text-[#DCE6FF] px-2.5 py-0.5 rounded-full border border-ink">
            Dual Plot
          </span>
        </div>
        <span className="text-xs text-text-secondary">
          Unit: <span className="font-mono font-semibold text-text-primary">{unit}</span>
        </span>
      </div>

      {/* Recharts Canvas */}
      <div className="w-full h-72 sm:h-80 min-h-[300px]">
        <ResponsiveContainer
          width="100%"
          height={300}
          minHeight={300}
          initialDimension={{ width: 800, height: 300 }}
        >
          <LineChart
            data={data}
            margin={{ top: 15, right: 20, left: -10, bottom: 5 }}
          >
            <CartesianGrid strokeDasharray="3 3" stroke={gridStroke} opacity={0.85} />
            <XAxis
              dataKey="date"
              stroke={axisColor}
              tick={{ fill: axisColor, fontSize: 10, fontFamily: 'monospace' }}
              tickLine={{ stroke: tickLineColor }}
              interval="preserveStartEnd"
              minTickGap={30}
            />
            <YAxis
              stroke={axisColor}
              tick={{ fill: axisColor, fontSize: 10, fontFamily: 'monospace' }}
              tickLine={{ stroke: tickLineColor }}
              domain={
                thresholdLimit !== undefined
                  ? [
                      0,
                      (dataMax: number) =>
                        Math.ceil(Math.max(dataMax || 0, thresholdLimit) * 1.15 * 10) / 10,
                    ]
                  : ['auto', 'auto']
              }
            />
            <Tooltip content={<CustomTooltip />} />
            <Legend
              wrapperStyle={{
                fontSize: '11px',
                fontFamily: 'monospace',
                paddingTop: '8px',
                color: isDark ? '#F6F3EB' : '#111622',
              }}
            />
            {thresholdLimit !== undefined && (
              <ReferenceLine
                y={thresholdLimit}
                stroke={thresholdColor}
                strokeWidth={2}
                strokeDasharray="5 4"
                label={{
                  value: `${selectedStandard} Limit (${thresholdLimit})`,
                  fill: thresholdLabelColor,
                  fontSize: 10,
                  fontWeight: 700,
                  position: 'insideTopRight',
                  fontFamily: 'monospace',
                }}
              />
            )}
            <Line
              type="monotone"
              dataKey="primaryValue"
              name={primaryStation}
              stroke={primaryColor}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: primaryColor, stroke: activeDotStroke, strokeWidth: 1.5 }}
              isAnimationActive={!isJSDOM}
            />
            <Line
              type="monotone"
              dataKey="secondaryValue"
              name={secondaryStation}
              stroke={secondaryColor}
              strokeWidth={2.5}
              dot={false}
              activeDot={{ r: 5, fill: secondaryColor, stroke: activeDotStroke, strokeWidth: 1.5 }}
              isAnimationActive={!isJSDOM}
            />
          </LineChart>
        </ResponsiveContainer>
      </div>

      {/* Timeline Aggregate Bar */}
      <div className="flex items-center justify-between text-[11px] font-mono text-text-secondary border-t border-border-subtle pt-2 pb-1 overflow-x-auto">
        <span>Jan 2021</span>
        <span className="hidden sm:inline">Jan 2022</span>
        <span>Jan 2023</span>
        <span className="hidden sm:inline">Jan 2024</span>
        <span>Jan 2025</span>
        <span className="text-brand-emeraldDark dark:text-[#6EE7B7] font-bold">Nov 2026 (Latest Telemetry)</span>
      </div>
    </div>
  );
};

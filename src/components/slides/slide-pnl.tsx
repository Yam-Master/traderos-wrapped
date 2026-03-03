import SlideShell from './slide-shell';
import type { TradeSnapshot } from '../../types';

interface SlidePnlProps {
  pnl: number;
  profitFactor?: number;
  maxDrawdown?: number;
  bestTrade?: number | null;
  worstTrade?: number | null;
  trades: TradeSnapshot[];
}

function fmtUsd(v: number): string {
  const abs = Math.abs(v);
  const str = abs >= 1000
    ? `$${abs.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`
    : `$${abs.toFixed(2)}`;
  return v >= 0 ? `+${str}` : `-${str}`;
}

function EquityCurve({ trades }: { trades: TradeSnapshot[] }) {
  if (trades.length < 2) return null;

  const sorted = [...trades].sort((a, b) => {
    const da = a.exit_date ?? a.entry_date ?? '';
    const db = b.exit_date ?? b.entry_date ?? '';
    return da.localeCompare(db);
  });

  const points: number[] = [0];
  let cum = 0;
  for (const t of sorted) {
    cum += t.pnl;
    points.push(cum);
  }

  const min = Math.min(...points);
  const max = Math.max(...points);
  const range = max - min || 1;
  const w = 320;
  const h = 100;
  const pad = 4;

  const pathPoints = points.map((v, i) => {
    const x = pad + (i / (points.length - 1)) * (w - pad * 2);
    const y = pad + (1 - (v - min) / range) * (h - pad * 2);
    return `${x},${y}`;
  });

  const zeroY = pad + (1 - (0 - min) / range) * (h - pad * 2);
  const lastVal = points[points.length - 1];
  const color = lastVal >= 0 ? '#4ec9b0' : '#f44747';

  const fillPath = `M ${pathPoints[0]} L ${pathPoints.join(' L ')} L ${w - pad},${h - pad} L ${pad},${h - pad} Z`;

  return (
    <svg viewBox={`0 0 ${w} ${h}`} className="w-full h-full" preserveAspectRatio="none">
      <defs>
        <linearGradient id="equityFill" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      <line x1={pad} y1={zeroY} x2={w - pad} y2={zeroY} stroke="#333" strokeWidth="0.5" strokeDasharray="4,3" />
      <path d={fillPath} fill="url(#equityFill)" />
      <polyline
        points={pathPoints.join(' ')}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinejoin="round"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function SlidePnl({ pnl, profitFactor, maxDrawdown, bestTrade, worstTrade, trades }: SlidePnlProps) {
  const positive = pnl >= 0;
  const color = positive ? '#4ec9b0' : '#f44747';

  return (
    <SlideShell slideKey="pnl">
      <div className="text-[20px] font-bold text-gray-400 mb-4 animate-fade-in-up">YOUR P&L</div>
      <div
        className="text-[52px] md:text-[64px] font-black tracking-tight leading-none animate-count-up"
        style={{ color, textShadow: `0 0 30px ${color}40` }}
      >
        {fmtUsd(pnl)}
      </div>

      {trades.length >= 3 && (
        <div className="w-full h-[100px] mt-4 animate-fade-in-up delay-200">
          <EquityCurve trades={trades} />
        </div>
      )}

      <div className="mt-4 grid grid-cols-2 gap-3 w-full animate-fade-in-up delay-300">
        {bestTrade != null && (
          <div className="border rounded-lg p-3 text-center" style={{ borderColor: '#1b2e27', background: '#0a0f0d' }}>
            <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-1">Best Trade</div>
            <div className="text-[16px] font-bold" style={{ color: '#4ec9b0' }}>{fmtUsd(bestTrade)}</div>
          </div>
        )}
        {worstTrade != null && (
          <div className="border rounded-lg p-3 text-center" style={{ borderColor: '#2e1b1b', background: '#0f0a0a' }}>
            <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-1">Worst Trade</div>
            <div className="text-[16px] font-bold" style={{ color: '#f44747' }}>{fmtUsd(worstTrade)}</div>
          </div>
        )}
        {profitFactor != null && profitFactor > 0 && (
          <div className="border rounded-lg p-3 text-center" style={{ borderColor: '#24252d', background: '#0c0d12' }}>
            <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-1">Profit Factor</div>
            <div className="text-[16px] font-bold text-gray-200">{profitFactor.toFixed(2)}</div>
          </div>
        )}
        {maxDrawdown != null && maxDrawdown !== 0 && (
          <div className="border rounded-lg p-3 text-center" style={{ borderColor: '#24252d', background: '#0c0d12' }}>
            <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-1">Max Drawdown</div>
            <div className="text-[16px] font-bold" style={{ color: '#f44747' }}>{fmtUsd(maxDrawdown)}</div>
          </div>
        )}
      </div>
    </SlideShell>
  );
}

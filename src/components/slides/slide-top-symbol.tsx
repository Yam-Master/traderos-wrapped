import SlideShell from './slide-shell';

interface SymbolStat {
  symbol: string;
  count: number;
  winRate: number;
}

interface SlideTopSymbolProps {
  symbol: string;
  symbolTrades?: number;
  bestWinRateSymbol?: string;
  bestWinRate?: number;
  bestWinRateTrades?: number;
  topSymbols: SymbolStat[];
}

const COLORS = ['#f7931a', '#4ec9b0', '#7b68ee', '#e05c6c', '#5b9bd5'];

function DonutChart({ symbols }: { symbols: SymbolStat[] }) {
  const slices = symbols.slice(0, 5);
  const total = slices.reduce((s, x) => s + x.count, 0);
  if (total === 0) return null;

  const cx = 90, cy = 90, r = 65, strokeW = 22;
  const circ = 2 * Math.PI * r;

  let offset = 0;
  const arcs = slices.map((s, i) => {
    const pct = s.count / total;
    const dash = circ * pct;
    const gap = circ - dash;
    const rot = -90 + (offset / total) * 360;
    offset += s.count;
    return { color: COLORS[i % COLORS.length], symbol: s.symbol, pct, dash, gap, rot };
  });

  return (
    <div className="flex flex-col items-center gap-4">
      <div className="relative">
        <svg viewBox="0 0 180 180" className="w-[200px] h-[200px]">
          <circle cx={cx} cy={cy} r={r} fill="none" stroke="#1b1e27" strokeWidth={strokeW} />
          {arcs.map((a, i) => (
            <circle key={i} cx={cx} cy={cy} r={r} fill="none" stroke={a.color} strokeWidth={strokeW}
              strokeDasharray={`${a.dash} ${a.gap}`} strokeLinecap="butt"
              transform={`rotate(${a.rot} ${cx} ${cy})`} opacity={0.85} />
          ))}
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-[22px] font-black text-gray-200">{total}</span>
          <span className="text-[9px] uppercase tracking-wider text-gray-600">trades</span>
        </div>
      </div>
      <div className="flex flex-wrap justify-center gap-x-4 gap-y-1.5">
        {arcs.map((a) => (
          <div key={a.symbol} className="flex items-center gap-1.5">
            <div className="w-2.5 h-2.5 rounded-sm shrink-0" style={{ background: a.color }} />
            <span className="text-[11px] text-gray-300">{a.symbol}</span>
            <span className="text-[10px] text-gray-600">{(a.pct * 100).toFixed(0)}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SlideTopSymbol({ symbol, symbolTrades, bestWinRateSymbol, bestWinRate, bestWinRateTrades, topSymbols }: SlideTopSymbolProps) {
  const isSame = bestWinRateSymbol === symbol;

  return (
    <SlideShell slideKey="top-symbol">
      <div className="text-[20px] font-bold text-gray-400 mb-6 animate-fade-in-up">YOUR GO-TO MARKET</div>
      <div className="text-[48px] md:text-[64px] font-black tracking-tight leading-none animate-fade-in-up delay-200"
        style={{ background: 'linear-gradient(135deg, #f7931a, #e7a13d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>
        {symbol}
      </div>
      {symbolTrades != null && (
        <div className="text-[14px] text-gray-500 mt-2 animate-fade-in-up delay-300">
          {symbolTrades} trades
        </div>
      )}
      {topSymbols.length >= 2 && (
        <div className="w-full mt-6 animate-fade-in-up delay-300">
          <DonutChart symbols={topSymbols} />
        </div>
      )}
      {bestWinRateSymbol && !isSame && (
        <div className="w-full mt-5 border rounded-xl p-4 animate-fade-in-up delay-400" style={{ borderColor: 'rgba(78,201,176,0.2)', background: '#0a0f0d' }}>
          <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-2">Highest Win Rate</div>
          <div className="flex items-center justify-between">
            <div className="text-[24px] font-black" style={{ color: '#4ec9b0' }}>{bestWinRateSymbol}</div>
            <div className="text-right">
              <div className="text-[20px] font-black" style={{ color: '#4ec9b0' }}>{bestWinRate?.toFixed(1)}%</div>
              <div className="text-[11px] text-gray-500">{bestWinRateTrades} trades</div>
            </div>
          </div>
        </div>
      )}
      {isSame && bestWinRate != null && (
        <div className="w-full mt-5 border rounded-xl p-4 animate-fade-in-up delay-400" style={{ borderColor: 'rgba(78,201,176,0.2)', background: '#0a0f0d' }}>
          <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-2">Also your best win rate</div>
          <div className="text-[24px] font-black" style={{ color: '#4ec9b0' }}>{bestWinRate.toFixed(1)}%</div>
        </div>
      )}
    </SlideShell>
  );
}

import SlideShell from './slide-shell';
import { formatUsd, formatHoldTime, type TradeSnapshot } from '../../types';

interface SlideBestTradeProps {
  trade: TradeSnapshot;
  worstTrade?: TradeSnapshot;
}

function TradeCard({ trade, variant }: { trade: TradeSnapshot; variant: 'best' | 'worst' }) {
  const isBest = variant === 'best';
  const accent = isBest ? '#4ec9b0' : '#f44747';
  const borderColor = isBest ? '#1b2e27' : '#2e1b1b';
  const bg = isBest ? '#0a0f0d' : '#0f0a0a';

  return (
    <div className="w-full border rounded-xl p-4" style={{ borderColor, background: bg }}>
      <div className="flex items-center justify-between mb-2">
        <div className="text-[20px] font-black" style={{ color: accent }}>{trade.symbol}</div>
        <div
          className="text-[10px] uppercase tracking-wider font-bold px-2 py-0.5 rounded"
          style={{
            background: trade.direction === 'Long' ? 'rgba(78,201,176,0.15)' : 'rgba(244,71,71,0.15)',
            color: trade.direction === 'Long' ? '#4ec9b0' : '#f44747',
          }}
        >
          {trade.direction}
        </div>
      </div>
      <div
        className="text-[32px] font-black tracking-tight leading-none mb-3"
        style={{ color: accent }}
      >
        {formatUsd(trade.pnl)}
      </div>
      <div className="grid grid-cols-2 gap-1.5 text-[11px]">
        <div>
          <span className="text-gray-600">Entry </span>
          <span className="text-gray-300">${trade.entry_price.toFixed(2)}</span>
        </div>
        <div>
          <span className="text-gray-600">Exit </span>
          <span className="text-gray-300">${trade.exit_price.toFixed(2)}</span>
        </div>
        <div>
          <span className="text-gray-600">Hold </span>
          <span className="text-gray-300">{formatHoldTime(trade.duration_minutes)}</span>
        </div>
        {trade.rr_realized != null && (
          <div>
            <span className="text-gray-600">R:R </span>
            <span className="text-gray-300">{trade.rr_realized.toFixed(2)}</span>
          </div>
        )}
      </div>
    </div>
  );
}

export default function SlideBestTrade({ trade, worstTrade }: SlideBestTradeProps) {
  return (
    <SlideShell slideKey="best-trade">
      <div className="text-[20px] font-bold text-gray-400 mb-6 animate-fade-in-up">BEST &amp; WORST MOMENTS</div>
      <div className="w-full animate-slide-in-left mb-3">
        <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-2">Best Trade</div>
        <TradeCard trade={trade} variant="best" />
      </div>
      {worstTrade && (
        <div className="w-full animate-fade-in-up delay-300">
          <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-2">Worst Trade</div>
          <TradeCard trade={worstTrade} variant="worst" />
        </div>
      )}
    </SlideShell>
  );
}

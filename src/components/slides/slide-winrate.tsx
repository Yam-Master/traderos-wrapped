import SlideShell from './slide-shell';

interface SlideWinrateProps {
  winRate: number;
  totalTrades: number;
  wins: number;
  losses: number;
}

export default function SlideWinrate({ winRate, totalTrades, wins, losses }: SlideWinrateProps) {
  const pct = Math.min(100, Math.max(0, winRate));

  return (
    <SlideShell slideKey="winrate">
      <div className="text-[20px] font-bold text-gray-400 mb-6 animate-fade-in-up">YOUR WIN RATE</div>
      <div className="text-[64px] md:text-[80px] font-black tracking-tight leading-none animate-count-up" style={{ color: '#f7931a' }}>
        {pct.toFixed(1)}%
      </div>
      <div className="mt-4 flex gap-6 justify-center text-[12px] animate-fade-in-up delay-200">
        <span className="text-gray-400">{wins}W</span>
        <span className="text-gray-600">/</span>
        <span className="text-gray-400">{losses}L</span>
      </div>
      <div className="mt-2 text-[12px] text-gray-600 animate-fade-in-up delay-300">
        {totalTrades} total trades
      </div>
      <div className="mt-4 text-[13px] text-gray-500 animate-fade-in-up delay-400">
        {pct >= 60 ? 'Sharp execution.' : pct >= 50 ? 'Holding the edge.' : 'Room to tighten entries.'}
      </div>
    </SlideShell>
  );
}

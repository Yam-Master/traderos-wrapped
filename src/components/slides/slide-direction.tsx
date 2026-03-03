import SlideShell from './slide-shell';

interface SlideDirectionProps {
  longWinRate: number;
  longTrades: number;
  longPnl: number;
  shortWinRate: number;
  shortTrades: number;
  shortPnl: number;
}

export default function SlideDirection({ longWinRate, longTrades, shortWinRate, shortTrades }: SlideDirectionProps) {
  const better = longWinRate >= shortWinRate ? 'Long' : 'Short';

  return (
    <SlideShell slideKey="direction">
      <div className="text-[20px] font-bold text-gray-400 mb-8 animate-fade-in-up">LONG vs SHORT</div>
      <div className="w-full space-y-4">
        <div className="border rounded-xl p-5 animate-fade-in-up delay-100" style={{ borderColor: '#1b2e27', background: '#0a0f0d' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-[13px] font-bold uppercase tracking-wider" style={{ color: '#4ec9b0' }}>Long</div>
            <div className="text-[11px] text-gray-500">{longTrades} trades</div>
          </div>
          <div className="text-[48px] font-black tracking-tight leading-none" style={{ color: '#4ec9b0' }}>
            {longWinRate.toFixed(1)}%
          </div>
        </div>
        <div className="border rounded-xl p-5 animate-fade-in-up delay-300" style={{ borderColor: '#2e1b1b', background: '#0f0a0a' }}>
          <div className="flex items-center justify-between mb-2">
            <div className="text-[13px] font-bold uppercase tracking-wider" style={{ color: '#f44747' }}>Short</div>
            <div className="text-[11px] text-gray-500">{shortTrades} trades</div>
          </div>
          <div className="text-[48px] font-black tracking-tight leading-none" style={{ color: '#f44747' }}>
            {shortWinRate.toFixed(1)}%
          </div>
        </div>
      </div>
      <div className="mt-6 text-[13px] text-gray-500 animate-fade-in-up delay-500">
        You&apos;re stronger on the {better.toLowerCase()} side.
      </div>
    </SlideShell>
  );
}

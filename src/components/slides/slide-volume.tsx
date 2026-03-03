import SlideShell from './slide-shell';

interface SlideVolumeProps {
  tradeCount: number;
  totalPnl: number;
}

export default function SlideVolume({ tradeCount, totalPnl }: SlideVolumeProps) {
  const volume = Math.abs(totalPnl);

  return (
    <SlideShell slideKey="volume">
      <div className="text-[11px] uppercase tracking-[0.25em] text-gray-500 mb-6 animate-fade-in-up">This period</div>
      <div className="text-[20px] font-bold text-gray-400 mb-2 animate-fade-in-up delay-100">YOU TRADED</div>
      <div
        className="text-[72px] md:text-[96px] font-black tracking-tight leading-none animate-count-up"
        style={{ color: '#f7931a' }}
      >
        {tradeCount.toLocaleString()}
      </div>
      <div className="text-[18px] text-gray-400 mt-2 animate-fade-in-up delay-200">
        {tradeCount === 1 ? 'trade' : 'trades'}
      </div>
      <div className="mt-6 border rounded-xl px-5 py-3 animate-fade-in-up delay-300" style={{ borderColor: '#24252d', background: '#0c0d12' }}>
        <div className="text-[10px] uppercase tracking-wider text-gray-600 mb-1">Total Volume</div>
        <div className="text-[24px] font-black" style={{ color: '#e8e8ec' }}>
          ${volume.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
        </div>
      </div>
      <div className="mt-6 text-[13px] text-gray-600 animate-fade-in-up delay-500">
        {tradeCount >= 500 ? 'You were busy.' : tradeCount >= 100 ? 'Solid volume.' : 'Quality over quantity.'}
      </div>
    </SlideShell>
  );
}

import SlideShell from './slide-shell';
import type { TradeSnapshot } from '../../types';

interface SlideRhythmProps {
  bestSession: string | null;
  bestWeekday: string | null;
  trades: TradeSnapshot[];
}

const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const SESSIONS = ['Asia', 'Europe', 'US'];

function getSession(hour: number): string {
  if (hour < 8) return 'Asia';
  if (hour < 16) return 'Europe';
  return 'US';
}

function getDayIdx(day: number): number {
  return day === 0 ? 6 : day - 1;
}

function Heatmap({ trades }: { trades: TradeSnapshot[] }) {
  const counts: { wins: number; total: number }[][] = SESSIONS.map(() =>
    DAYS.map(() => ({ wins: 0, total: 0 }))
  );

  for (const t of trades) {
    const date = new Date(t.entry_date ?? '');
    if (isNaN(date.getTime())) continue;
    const session = t.session ?? getSession(date.getUTCHours());
    const dayIdx = t.weekday
      ? DAYS.indexOf(t.weekday.slice(0, 3))
      : getDayIdx(date.getUTCDay());
    const sIdx = SESSIONS.indexOf(session);
    if (sIdx === -1 || dayIdx === -1) continue;
    counts[sIdx][dayIdx].total++;
    if (t.pnl > 0) counts[sIdx][dayIdx].wins++;
  }

  const grid = counts.map((row) =>
    row.map((c) => ({
      count: c.total,
      winRate: c.total > 0 ? (c.wins / c.total) * 100 : 0,
    }))
  );

  function cellColor(wr: number, count: number): string {
    if (count === 0) return '#1b1e27';
    if (wr >= 60) return 'rgba(78,201,176,0.5)';
    if (wr >= 50) return 'rgba(78,201,176,0.25)';
    if (wr >= 40) return 'rgba(247,147,26,0.25)';
    return 'rgba(244,71,71,0.35)';
  }

  return (
    <div className="w-full">
      <div className="grid grid-cols-[48px_repeat(7,1fr)] gap-1 mb-1">
        <div />
        {DAYS.map((d) => (
          <div key={d} className="text-[9px] text-gray-600 text-center">{d}</div>
        ))}
      </div>
      {SESSIONS.map((session, sIdx) => (
        <div key={session} className="grid grid-cols-[48px_repeat(7,1fr)] gap-1 mb-1">
          <div className="text-[9px] text-gray-500 flex items-center">{session}</div>
          {DAYS.map((_, dIdx) => {
            const cell = grid[sIdx][dIdx];
            return (
              <div
                key={dIdx}
                className="aspect-square rounded-sm flex items-center justify-center"
                style={{ background: cellColor(cell.winRate, cell.count) }}
                title={`${cell.count} trades, ${cell.winRate.toFixed(0)}% WR`}
              >
                {cell.count > 0 && (
                  <span className="text-[8px] text-gray-300">{cell.winRate.toFixed(0)}</span>
                )}
              </div>
            );
          })}
        </div>
      ))}
      <div className="flex items-center justify-center gap-3 mt-2">
        {[
          { color: 'rgba(244,71,71,0.35)', label: '<40%' },
          { color: 'rgba(247,147,26,0.25)', label: '40-50%' },
          { color: 'rgba(78,201,176,0.25)', label: '50-60%' },
          { color: 'rgba(78,201,176,0.5)', label: '>60%' },
        ].map((l) => (
          <div key={l.label} className="flex items-center gap-1">
            <div className="w-2 h-2 rounded-sm" style={{ background: l.color }} />
            <span className="text-[8px] text-gray-600">{l.label}</span>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function SlideRhythm({ bestSession, bestWeekday, trades }: SlideRhythmProps) {
  return (
    <SlideShell slideKey="rhythm">
      <div className="text-[20px] font-bold text-gray-400 mb-6 animate-fade-in-up">YOUR RHYTHM</div>
      <div className="w-full flex gap-3 mb-6">
        {bestSession && (
          <div className="flex-1 border rounded-xl p-3 text-center animate-fade-in-up delay-100" style={{ borderColor: '#24252d', background: '#0c0d12' }}>
            <div className="text-[9px] uppercase tracking-wider text-gray-600 mb-1">Best Session</div>
            <div className="text-[20px] font-black" style={{ color: '#f7931a' }}>{bestSession}</div>
          </div>
        )}
        {bestWeekday && (
          <div className="flex-1 border rounded-xl p-3 text-center animate-fade-in-up delay-200" style={{ borderColor: '#24252d', background: '#0c0d12' }}>
            <div className="text-[9px] uppercase tracking-wider text-gray-600 mb-1">Best Day</div>
            <div className="text-[20px] font-black" style={{ color: '#f7931a' }}>{bestWeekday}</div>
          </div>
        )}
      </div>
      {trades.length >= 5 && (
        <div className="w-full border rounded-xl p-4 animate-fade-in-up delay-300" style={{ borderColor: '#24252d', background: '#0c0d12' }}>
          <div className="text-[9px] uppercase tracking-wider text-gray-600 mb-3">Win Rate by Session & Day</div>
          <Heatmap trades={trades} />
        </div>
      )}
    </SlideShell>
  );
}

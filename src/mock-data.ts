import type { AnalyzeResponse, TradeSnapshot } from './types';

const SYMBOLS = ['ETH', 'BTC', 'SOL', 'ARB', 'DOGE'];
const SESSIONS = ['Asia', 'Europe', 'US'];
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday'];
const TRENDS = ['Uptrend', 'Downtrend', 'Sideways'];

function rand(min: number, max: number) {
  return Math.random() * (max - min) + min;
}

function randomDate(start: Date, end: Date): Date {
  return new Date(start.getTime() + Math.random() * (end.getTime() - start.getTime()));
}

function generateTrades(count: number): TradeSnapshot[] {
  const trades: TradeSnapshot[] = [];
  const startDate = new Date('2025-06-01');
  const endDate = new Date('2026-02-28');

  for (let i = 0; i < count; i++) {
    const symbol = SYMBOLS[Math.floor(Math.random() * SYMBOLS.length)];
    const direction: 'Long' | 'Short' = Math.random() > 0.45 ? 'Long' : 'Short';
    const isWin = Math.random() < 0.57;
    const pnl = isWin ? rand(10, 2500) : -rand(10, 1800);
    const entryPrice = symbol === 'BTC' ? rand(50000, 100000) : symbol === 'ETH' ? rand(2000, 4000) : rand(0.5, 200);
    const exitPrice = direction === 'Long'
      ? entryPrice * (1 + pnl / (entryPrice * rand(0.5, 5)))
      : entryPrice * (1 - pnl / (entryPrice * rand(0.5, 5)));
    const entryDate = randomDate(startDate, endDate);
    const durationMinutes = rand(5, 1440 * 3);
    const exitDate = new Date(entryDate.getTime() + durationMinutes * 60000);

    trades.push({
      symbol,
      direction,
      pnl: Math.round(pnl * 100) / 100,
      rr_realized: isWin ? rand(0.5, 5) : -rand(0.2, 2),
      duration_minutes: Math.round(durationMinutes),
      entry_price: Math.round(entryPrice * 100) / 100,
      exit_price: Math.round(exitPrice * 100) / 100,
      entry_date: entryDate.toISOString(),
      exit_date: exitDate.toISOString(),
      rsi14: rand(20, 80),
      macd_signal: Math.random() > 0.5 ? 'bullish' : 'bearish',
      trend: TRENDS[Math.floor(Math.random() * TRENDS.length)],
      session: SESSIONS[Math.floor(Math.random() * SESSIONS.length)],
      weekday: WEEKDAYS[Math.floor(Math.random() * WEEKDAYS.length)],
    });
  }

  return trades.sort((a, b) => (a.entry_date ?? '').localeCompare(b.entry_date ?? ''));
}

export const mockTrades = generateTrades(347);

const wins = mockTrades.filter((t) => t.pnl > 0);
const losses = mockTrades.filter((t) => t.pnl <= 0);
const totalPnl = mockTrades.reduce((s, t) => s + t.pnl, 0);
const grossProfit = wins.reduce((s, t) => s + t.pnl, 0);
const grossLoss = Math.abs(losses.reduce((s, t) => s + t.pnl, 0));

const sorted = [...mockTrades].sort((a, b) => b.pnl - a.pnl);
export const mockWinnerRows = sorted.slice(0, 12);
export const mockLoserRows = sorted.filter((t) => t.pnl < 0).slice(-16).reverse();

export const mockAnalyzeData: AnalyzeResponse = {
  walletAddress: '0x742d35Cc6634C0532925a3b844Bc9e7595f2bD18',
  runId: 'demo-run-001',
  analytics: {
    closedTrades: mockTrades.length,
    winRate: ((wins.length / mockTrades.length) * 100).toFixed(1),
    totalPnl: Math.round(totalPnl * 100) / 100,
    profitFactor: grossLoss > 0 ? Math.round((grossProfit / grossLoss) * 100) / 100 : 0,
    maxDrawdown: -Math.round(rand(800, 3000) * 100) / 100,
    bestTrade: mockWinnerRows[0]?.pnl ?? null,
    worstTrade: mockLoserRows[0]?.pnl ?? null,
  },
  intelligence: {
    edges: [
      { label: 'Strong Trend Following', description: 'You consistently capture large moves in trending markets. Your entries during clear uptrends have a 68% win rate.' },
      { label: 'US Session Specialist', description: 'Your performance during the US session outperforms other sessions by 2.3x. Volume and volatility work in your favor.' },
      { label: 'Quick Loss Cutting', description: 'Average losing trade duration is 40% shorter than winners, showing disciplined stop management.' },
    ],
    leaks: [
      { label: 'Revenge Trading', description: 'After 2+ consecutive losses, your next trade has only a 31% win rate. You tend to size up and chase.', severity: 'high' },
      { label: 'Weekend Gaps', description: 'Trades held over weekends have 2.1x higher drawdown. Consider closing positions before Friday close.', severity: 'medium' },
      { label: 'Overtrading Wednesdays', description: 'Wednesday trade count is 40% above average with below-average returns. Quality dips with volume.', severity: 'low' },
    ],
    patterns: [
      { label: 'Morning Momentum', description: 'First trade of the day has a 62% win rate when taken in the first 30 minutes of a session.' },
    ],
  },
  wrappedPost: `My TraderOS Wrapped:\n\n${mockTrades.length} trades | ${((wins.length / mockTrades.length) * 100).toFixed(1)}% win rate\nTotal P&L: ${totalPnl >= 0 ? '+' : ''}$${Math.round(totalPnl).toLocaleString()}\n\nTop market: ETH\nBest session: US\n\n#TraderOS #Hyperliquid`,
  highlights: {
    topSymbol: 'ETH',
    bestSession: 'US',
    bestWeekday: 'Thursday',
  },
};

export const mockHeadlineTradeCount = mockTrades.length;
export const mockHeadlineWinRate = (wins.length / mockTrades.length) * 100;
export const mockHeadlinePnl = Math.round(totalPnl * 100) / 100;
export const mockShareText = mockAnalyzeData.wrappedPost;

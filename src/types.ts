export interface AnalyzeResponse {
  walletAddress: string;
  runId: string;
  analytics: {
    closedTrades: number;
    winRate: string;
    totalPnl: number;
    profitFactor: number;
    maxDrawdown: number;
    bestTrade: number | null;
    worstTrade: number | null;
  };
  intelligence: {
    edges: Array<{ label: string; description: string }>;
    leaks: Array<{ label: string; description: string; severity: 'low' | 'medium' | 'high' }>;
    patterns: Array<{ label: string; description: string }>;
  };
  wrappedPost: string;
  highlights: { topSymbol: string | null; bestSession: string | null; bestWeekday: string | null };
}

export interface TradeSnapshot {
  symbol: string;
  direction: 'Long' | 'Short';
  quantity?: number;
  pnl: number;
  rr_realized: number | null;
  duration_minutes: number;
  entry_price: number;
  exit_price: number;
  entry_date?: string;
  exit_date?: string;
  rsi14: number | null;
  macd_signal: string | null;
  trend: string | null;
  session: string | null;
  weekday: string | null;
}

export function formatUsd(v: number): string {
  return `${v >= 0 ? '+' : ''}$${v.toFixed(2)}`;
}

export function toTweetUrl(text: string): string {
  return `https://x.com/intent/tweet?text=${encodeURIComponent(text)}`;
}

export function formatHoldTime(minutes?: number): string {
  if (!minutes || minutes <= 0) return '-';
  const mins = Math.round(minutes);
  const days = Math.floor(mins / 1440);
  const hours = Math.floor((mins % 1440) / 60);
  const rem = mins % 60;
  if (days > 0) return `${days}d ${hours}h`;
  if (hours > 0) return `${hours}h ${rem}m`;
  return `${rem}m`;
}

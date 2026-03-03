import { useCallback, useEffect, useRef, useState } from 'react';
import type { AnalyzeResponse, TradeSnapshot } from '../types';
import WrappedProgress from './wrapped-progress';
import SlideIntro from './slides/slide-intro';
import SlideVolume from './slides/slide-volume';
import SlideWinrate from './slides/slide-winrate';
import SlidePnl from './slides/slide-pnl';
import SlideBestTrade from './slides/slide-best-trade';
import SlideTopSymbol from './slides/slide-top-symbol';
import SlideRhythm from './slides/slide-rhythm';
import SlideEdge from './slides/slide-edge';
import SlideLeak from './slides/slide-leak';
import SlideShare from './slides/slide-share';
import SlideDirection from './slides/slide-direction';
import SlideBehaviors from './slides/slide-behaviors';
import SlideStrengths from './slides/slide-strengths';

interface WrappedStoryProps {
  analyzeData: AnalyzeResponse;
  headlineTradeCount: number;
  headlineWinRate: number;
  headlinePnl: number;
  winnerRows: TradeSnapshot[];
  loserRows: TradeSnapshot[];
  trades: TradeSnapshot[];
  shareText: string;
  highlights: AnalyzeResponse['highlights'];
  onViewReport: () => void;
}

type SlideEl = React.ReactNode;

export default function WrappedStory({
  analyzeData,
  headlineTradeCount,
  headlineWinRate,
  headlinePnl,
  winnerRows,
  loserRows,
  trades,
  shareText,
  highlights,
  onViewReport,
}: WrappedStoryProps) {
  const [current, setCurrent] = useState(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const slides: SlideEl[] = [
    <SlideIntro key="intro" />,
    <SlideVolume key="volume" tradeCount={headlineTradeCount} totalPnl={headlinePnl} />,
    <SlideWinrate
      key="winrate"
      winRate={headlineWinRate}
      totalTrades={trades.length}
      wins={trades.filter((t) => t.pnl > 0).length}
      losses={trades.filter((t) => t.pnl <= 0).length}
    />,
  ];

  const longs = trades.filter((t) => t.direction === 'Long');
  const shorts = trades.filter((t) => t.direction === 'Short');
  if (longs.length > 0 && shorts.length > 0) {
    const longWR = (longs.filter((t) => t.pnl > 0).length / longs.length) * 100;
    const shortWR = (shorts.filter((t) => t.pnl > 0).length / shorts.length) * 100;
    const longPnl = longs.reduce((s, t) => s + t.pnl, 0);
    const shortPnl = shorts.reduce((s, t) => s + t.pnl, 0);
    slides.push(
      <SlideDirection
        key="direction"
        longWinRate={longWR}
        longTrades={longs.length}
        longPnl={longPnl}
        shortWinRate={shortWR}
        shortTrades={shorts.length}
        shortPnl={shortPnl}
      />
    );
  }

  slides.push(
    <SlidePnl
      key="pnl"
      pnl={headlinePnl}
      profitFactor={analyzeData.analytics.profitFactor}
      maxDrawdown={analyzeData.analytics.maxDrawdown}
      bestTrade={analyzeData.analytics.bestTrade}
      worstTrade={analyzeData.analytics.worstTrade}
      trades={trades}
    />
  );

  if (winnerRows.length > 0) {
    slides.push(<SlideBestTrade key="best-trade" trade={winnerRows[0]} worstTrade={loserRows.length > 0 ? loserRows[0] : undefined} />);
  }

  if (highlights.topSymbol) {
    const symbolCounts = new Map<string, { total: number; wins: number }>();
    for (const t of trades) {
      const s = symbolCounts.get(t.symbol) ?? { total: 0, wins: 0 };
      s.total++;
      if (t.pnl > 0) s.wins++;
      symbolCounts.set(t.symbol, s);
    }
    const topCount = symbolCounts.get(highlights.topSymbol)?.total;

    let bestWrSymbol: string | undefined;
    let bestWr = 0;
    let bestWrCount = 0;
    for (const [sym, stats] of symbolCounts) {
      if (stats.total < 5) continue;
      const wr = (stats.wins / stats.total) * 100;
      if (wr > bestWr) {
        bestWr = wr;
        bestWrSymbol = sym;
        bestWrCount = stats.total;
      }
    }

    const topSymbols = Array.from(symbolCounts.entries())
      .map(([sym, stats]) => ({ symbol: sym, count: stats.total, winRate: stats.total > 0 ? (stats.wins / stats.total) * 100 : 0 }))
      .sort((a, b) => b.count - a.count);

    slides.push(
      <SlideTopSymbol
        key="top-symbol"
        symbol={highlights.topSymbol}
        symbolTrades={topCount}
        bestWinRateSymbol={bestWrSymbol}
        bestWinRate={bestWr}
        bestWinRateTrades={bestWrCount}
        topSymbols={topSymbols}
      />
    );
  }

  if (analyzeData.intelligence.edges.length >= 2) {
    slides.push(<SlideStrengths key="strengths" edges={analyzeData.intelligence.edges} />);
  } else if (analyzeData.intelligence.edges.length === 1) {
    slides.push(<SlideEdge key="edge" edges={analyzeData.intelligence.edges} />);
  }

  if (highlights.bestSession || highlights.bestWeekday) {
    slides.push(
      <SlideRhythm
        key="rhythm"
        bestSession={highlights.bestSession}
        bestWeekday={highlights.bestWeekday}
        trades={trades}
      />
    );
  }

  if (analyzeData.intelligence.leaks.length >= 2) {
    slides.push(<SlideBehaviors key="behaviors" leaks={analyzeData.intelligence.leaks} />);
  } else if (analyzeData.intelligence.leaks.length === 1) {
    slides.push(<SlideLeak key="leak" leak={analyzeData.intelligence.leaks[0]} />);
  }

  slides.push(
    <SlideShare key="share" shareText={shareText} onViewReport={onViewReport} />
  );

  const total = slides.length;

  const goNext = useCallback(() => setCurrent((p) => Math.min(p + 1, total - 1)), [total]);
  const goPrev = useCallback(() => setCurrent((p) => Math.max(p - 1, 0)), []);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === 'ArrowRight' || e.key === 'ArrowDown' || (e.key === ' ' && !e.shiftKey)) {
        e.preventDefault();
        goNext();
      } else if (e.key === 'ArrowLeft' || e.key === 'ArrowUp' || (e.key === ' ' && e.shiftKey)) {
        e.preventDefault();
        goPrev();
      }
    }
    window.addEventListener('keydown', handleKey);
    return () => window.removeEventListener('keydown', handleKey);
  }, [goNext, goPrev]);

  function handleTouchStart(e: React.TouchEvent) {
    const touch = e.touches[0];
    touchStartRef.current = { x: touch.clientX, y: touch.clientY };
  }

  function handleTouchEnd(e: React.TouchEvent) {
    if (!touchStartRef.current) return;
    const touch = e.changedTouches[0];
    const dx = touch.clientX - touchStartRef.current.x;
    const dy = touch.clientY - touchStartRef.current.y;
    const threshold = 50;

    if (Math.abs(dx) > threshold || Math.abs(dy) > threshold) {
      if (dx < -threshold || dy < -threshold) goNext();
      else if (dx > threshold || dy > threshold) goPrev();
    }
    touchStartRef.current = null;
  }

  function handleClick(e: React.MouseEvent) {
    const target = e.target as HTMLElement;
    if (target.closest('button') || target.closest('a')) return;

    const rect = e.currentTarget.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const pct = x / rect.width;
    if (pct > 0.35) goNext();
    else goPrev();
  }

  return (
    <div
      className="fixed inset-0 z-40 font-mono"
      onClick={handleClick}
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <WrappedProgress total={total} current={current} />
      {slides[current]}
    </div>
  );
}

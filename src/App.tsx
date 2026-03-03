import { useState } from 'react';
import WrappedStory from './components/wrapped-story';
import {
  mockAnalyzeData,
  mockTrades,
  mockWinnerRows,
  mockLoserRows,
  mockHeadlineTradeCount,
  mockHeadlineWinRate,
  mockHeadlinePnl,
  mockShareText,
} from './mock-data';

export default function App() {
  const [view, setView] = useState<'story' | 'done'>('story');

  if (view === 'done') {
    return (
      <div className="min-h-dvh flex flex-col items-center justify-center font-mono" style={{ background: '#050508', color: '#e8e8ec' }}>
        <div className="text-center">
          <div className="text-[20px] font-bold text-gray-400 mb-4">Full Report</div>
          <p className="text-[13px] text-gray-500 mb-6 max-w-sm">
            This is where the detailed dashboard with charts would appear.
            In the real app, this shows equity curves, P&L distribution,
            rolling win rate, and more.
          </p>
          <button
            onClick={() => setView('story')}
            className="px-6 py-3 text-[13px] font-bold uppercase tracking-wider text-black rounded"
            style={{ background: '#f7931a' }}
          >
            Replay Story
          </button>
        </div>
      </div>
    );
  }

  return (
    <WrappedStory
      analyzeData={mockAnalyzeData}
      headlineTradeCount={mockHeadlineTradeCount}
      headlineWinRate={mockHeadlineWinRate}
      headlinePnl={mockHeadlinePnl}
      winnerRows={mockWinnerRows}
      loserRows={mockLoserRows}
      trades={mockTrades}
      shareText={mockShareText}
      highlights={mockAnalyzeData.highlights}
      onViewReport={() => setView('done')}
    />
  );
}

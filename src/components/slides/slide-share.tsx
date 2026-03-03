import { useState } from 'react';
import SlideShell from './slide-shell';
import { toTweetUrl } from '../../types';

interface SlideShareProps {
  shareText: string;
  onViewReport: () => void;
}

export default function SlideShare({ shareText, onViewReport }: SlideShareProps) {
  const [copied, setCopied] = useState(false);

  return (
    <SlideShell slideKey="share">
      <div className="text-[20px] font-bold text-gray-400 mb-6 animate-fade-in-up">SHARE YOUR WRAPPED</div>
      <div className="w-full border rounded-xl p-5 animate-scale-in animate-glow-breathe" style={{ borderColor: '#24252d', background: '#0c0d12' }}>
        <p className="text-[13px] text-gray-300 leading-relaxed mb-4">{shareText}</p>
        <div className="flex gap-2">
          <a
            href={toTweetUrl(shareText)}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 text-[12px] font-bold uppercase tracking-wider text-black text-center rounded"
            style={{ background: '#f7931a' }}
          >
            Post on X
          </a>
          <button
            onClick={() => {
              navigator.clipboard.writeText(shareText);
              setCopied(true);
              setTimeout(() => setCopied(false), 1200);
            }}
            className="px-4 py-2.5 text-[12px] font-bold uppercase tracking-wider border rounded"
            style={{ borderColor: '#333', color: '#f7931a' }}
          >
            {copied ? 'Copied' : 'Copy'}
          </button>
        </div>
      </div>
      <button
        onClick={onViewReport}
        className="mt-6 w-full py-3 text-[13px] font-bold uppercase tracking-wider text-black rounded animate-fade-in-up delay-300"
        style={{ background: '#4ec9b0' }}
      >
        View Full Report
      </button>
    </SlideShell>
  );
}

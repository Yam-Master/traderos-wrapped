import SlideShell from './slide-shell';

interface SlideLeakProps {
  leak: { label: string; description: string; severity: 'low' | 'medium' | 'high' };
}

const severityColors: Record<string, string> = {
  low: '#f7931a',
  medium: '#e7a13d',
  high: '#f44747',
};

export default function SlideLeak({ leak }: SlideLeakProps) {
  const color = severityColors[leak.severity] ?? '#f7931a';

  return (
    <SlideShell slideKey="leak">
      <div className="text-[20px] font-bold text-gray-400 mb-6 animate-fade-in-up">WATCH OUT FOR</div>
      <div className="w-full animate-scale-in">
        <div className="border rounded-xl p-5 text-left relative overflow-hidden" style={{ borderColor: '#2e1b1b', background: '#0f0a0a' }}>
          <div className="absolute top-0 left-0 w-1 h-full" style={{ background: color }} />
          <div className="pl-3">
            <div className="flex items-center gap-2 mb-2">
              <div className="text-[16px] font-black" style={{ color }}>{leak.label}</div>
              <div
                className="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded"
                style={{ background: `${color}20`, color }}
              >
                {leak.severity}
              </div>
            </div>
            <div className="text-[13px] text-gray-400 leading-relaxed">{leak.description}</div>
          </div>
        </div>
      </div>
    </SlideShell>
  );
}

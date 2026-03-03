import SlideShell from './slide-shell';

interface SlideBehaviorsProps {
  leaks: Array<{ label: string; description: string; severity: 'low' | 'medium' | 'high' }>;
}

const severityColors: Record<string, string> = {
  low: '#f7931a',
  medium: '#e7a13d',
  high: '#f44747',
};

const severityOrder: Record<string, number> = { high: 0, medium: 1, low: 2 };

export default function SlideBehaviors({ leaks }: SlideBehaviorsProps) {
  const sorted = [...leaks].sort((a, b) => (severityOrder[a.severity] ?? 2) - (severityOrder[b.severity] ?? 2));
  const displayed = sorted.slice(0, 4);

  return (
    <SlideShell slideKey="behaviors">
      <div className="text-[20px] font-bold text-gray-400 mb-6 animate-fade-in-up">BAD HABITS DETECTED</div>
      <div className="w-full space-y-3">
        {displayed.map((leak, i) => {
          const color = severityColors[leak.severity] ?? '#f7931a';
          const delays = ['', 'delay-100', 'delay-200', 'delay-300'];
          return (
            <div
              key={leak.label}
              className={`border rounded-xl p-4 text-left relative overflow-hidden animate-fade-in-up ${delays[i]}`}
              style={{ borderColor: `${color}30`, background: '#0c0d12' }}
            >
              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: color }} />
              <div className="pl-3">
                <div className="flex items-center gap-2 mb-1">
                  <div className="text-[13px] font-bold" style={{ color }}>{leak.label}</div>
                  <div
                    className="text-[9px] uppercase tracking-wider font-bold px-1.5 py-0.5 rounded"
                    style={{ background: `${color}20`, color }}
                  >
                    {leak.severity}
                  </div>
                </div>
                <div className="text-[11px] text-gray-500 leading-relaxed">{leak.description}</div>
              </div>
            </div>
          );
        })}
      </div>
      {leaks.length > 4 && (
        <div className="mt-4 text-[11px] text-gray-600 animate-fade-in-up delay-400">
          +{leaks.length - 4} more in full report
        </div>
      )}
    </SlideShell>
  );
}

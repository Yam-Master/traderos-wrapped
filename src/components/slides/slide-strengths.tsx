import SlideShell from './slide-shell';

interface SlideStrengthsProps {
  edges: Array<{ label: string; description: string }>;
}

export default function SlideStrengths({ edges }: SlideStrengthsProps) {
  const displayed = edges.slice(0, 4);

  return (
    <SlideShell slideKey="strengths">
      <div className="text-[20px] font-bold text-gray-400 mb-6 animate-fade-in-up">YOUR STRENGTHS</div>
      <div className="w-full space-y-3">
        {displayed.map((edge, i) => {
          const delays = ['', 'delay-100', 'delay-200', 'delay-300'];
          return (
            <div
              key={edge.label}
              className={`border rounded-xl p-4 text-left relative overflow-hidden animate-fade-in-up ${delays[i]}`}
              style={{ borderColor: 'rgba(78,201,176,0.2)', background: '#0a0f0d' }}
            >
              <div className="absolute top-0 left-0 w-1 h-full" style={{ background: '#4ec9b0' }} />
              <div className="pl-3">
                <div className="text-[13px] font-bold mb-1" style={{ color: '#4ec9b0' }}>{edge.label}</div>
                <div className="text-[11px] text-gray-500 leading-relaxed">{edge.description}</div>
              </div>
            </div>
          );
        })}
      </div>
    </SlideShell>
  );
}

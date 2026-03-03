import SlideShell from './slide-shell';

interface SlideEdgeProps {
  edges: Array<{ label: string; description: string }>;
}

export default function SlideEdge({ edges }: SlideEdgeProps) {
  const top = edges.slice(0, 3);

  return (
    <SlideShell slideKey="edge">
      <div className="text-[20px] font-bold text-gray-400 mb-6 animate-fade-in-up">YOUR STRONGEST EDGE</div>
      <div className="w-full space-y-3">
        {top.map((edge, i) => {
          const delays = ['', 'delay-200', 'delay-400'];
          return (
            <div
              key={edge.label}
              className={`border rounded-xl p-4 text-left animate-fade-in-up ${delays[i]}`}
              style={{ borderColor: '#1b2e27', background: '#0a0f0d' }}
            >
              <div className="text-[14px] font-bold mb-1" style={{ color: '#4ec9b0' }}>{edge.label}</div>
              <div className="text-[12px] text-gray-400 leading-relaxed">{edge.description}</div>
            </div>
          );
        })}
      </div>
    </SlideShell>
  );
}

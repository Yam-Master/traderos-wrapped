interface WrappedProgressProps {
  total: number;
  current: number;
}

export default function WrappedProgress({ total, current }: WrappedProgressProps) {
  return (
    <div className="fixed top-0 left-0 right-0 z-50 flex gap-1 px-3 pt-3 pb-1" style={{ background: 'linear-gradient(to bottom, rgba(5,5,8,0.9), transparent)' }}>
      {Array.from({ length: total }, (_, i) => (
        <div
          key={i}
          className="h-[3px] flex-1 rounded-full overflow-hidden"
          style={{ background: '#1b1e27' }}
        >
          <div
            className="h-full rounded-full transition-all duration-500"
            style={{
              width: i < current ? '100%' : i === current ? '100%' : '0%',
              background: i <= current ? '#f7931a' : 'transparent',
              opacity: i < current ? 0.6 : 1,
            }}
          />
        </div>
      ))}
    </div>
  );
}

interface SlideShellProps {
  slideKey: string;
  children: React.ReactNode;
}

export default function SlideShell({ slideKey, children }: SlideShellProps) {
  return (
    <div
      className="min-h-dvh flex flex-col items-center justify-center relative overflow-hidden"
      style={{
        background: 'radial-gradient(600px 400px at 50% 40%, rgba(247,147,26,0.12), transparent), #050508',
        color: '#e8e8ec',
      }}
    >
      <div key={slideKey} className="max-w-md mx-auto px-6 w-full flex flex-col items-center text-center">
        {children}
      </div>
    </div>
  );
}

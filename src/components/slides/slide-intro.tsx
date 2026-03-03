import SlideShell from './slide-shell';

export default function SlideIntro() {
  return (
    <SlideShell slideKey="intro">
      <div className="animate-fade-in">
        <div className="text-[11px] uppercase tracking-[0.25em] text-gray-500 mb-4 animate-fade-in-up">Your Trading Year in Review</div>
        <h1 className="text-[48px] md:text-[64px] font-black tracking-tight leading-none mb-3 animate-fade-in-up delay-200">
          <span style={{ background: 'linear-gradient(135deg, #f7931a, #e7a13d)', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>TraderOS</span>
        </h1>
        <h2 className="text-[36px] md:text-[48px] font-black tracking-tight leading-none animate-fade-in-up delay-300" style={{ color: '#f7931a' }}>
          Wrapped
        </h2>
        <div className="mt-8 flex gap-2 justify-center animate-fade-in-up delay-500">
          <div className="h-1.5 w-10 rounded-full" style={{ background: '#f7931a' }} />
          <div className="h-1.5 w-10 rounded-full" style={{ background: '#e7a13d' }} />
          <div className="h-1.5 w-10 rounded-full" style={{ background: '#4ec9b0' }} />
        </div>
        <p className="text-[13px] text-gray-600 mt-6 animate-fade-in-up delay-500">Tap to continue</p>
      </div>
    </SlideShell>
  );
}

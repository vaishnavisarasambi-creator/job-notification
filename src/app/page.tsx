import Link from 'next/link';

export default function Home() {
  return (
    <div className="min-h-screen bg-[#F7F6F3]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
        <div className="text-center">
          <h1 className="font-serif text-5xl md:text-6xl font-semibold text-[#111111] mb-6 tracking-tight">
            Stop Missing The Right Jobs.
          </h1>
          <p className="text-xl text-[#6B6B6B] mb-12 max-w-2xl mx-auto leading-relaxed">
            Precision-matched job discovery delivered daily at 9AM.
          </p>
          <Link
            href="/settings"
            className="inline-block px-8 py-4 text-lg font-medium bg-[#8B0000] text-white rounded hover:bg-[#6B0000] transition-colors"
          >
            Start Tracking
          </Link>
        </div>

        <div className="mt-24 grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="text-center p-6">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#8B0000]/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-[#8B0000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#111111] mb-2">Smart Matching</h3>
            <p className="text-[#6B6B6B]">AI-powered scoring based on your skills and preferences</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#8B0000]/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-[#8B0000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#111111] mb-2">Daily Digest</h3>
            <p className="text-[#6B6B6B]">Curated job list delivered every morning at 9AM</p>
          </div>
          <div className="text-center p-6">
            <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-[#8B0000]/10 flex items-center justify-center">
              <svg className="w-6 h-6 text-[#8B0000]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 5a2 2 0 012-2h10a2 2 0 012 2v16l-7-3.5L5 21V5z" />
              </svg>
            </div>
            <h3 className="font-serif text-lg font-semibold text-[#111111] mb-2">Save & Track</h3>
            <p className="text-[#6B6B6B]">Bookmark opportunities and track your applications</p>
          </div>
        </div>
      </div>
    </div>
  );
}

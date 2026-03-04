export default function Proof() {
  return (
    <div className="min-h-screen bg-[#F7F6F3] py-8">
      <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="font-serif text-4xl font-semibold text-[#111111] mb-2">Proof</h1>
          <p className="text-[#6B6B6B]">Artifact collection and verification</p>
        </div>

        <div className="bg-white border border-[#E0DED9] rounded-lg p-8">
          <h2 className="font-serif text-2xl font-semibold text-[#111111] mb-6">
            Development Checklist
          </h2>
          
          <div className="space-y-4">
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded border-2 border-[#4A7C59] bg-[#4A7C59] flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-[#111111]">UI Built</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded border-2 border-[#4A7C59] bg-[#4A7C59] flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-[#111111]">Logic Working</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded border-2 border-[#4A7C59] bg-[#4A7C59] flex items-center justify-center">
                <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-[#111111]">Test Passed</span>
            </div>
            
            <div className="flex items-center space-x-3">
              <div className="w-6 h-6 rounded border-2 border-[#E0DED9] flex items-center justify-center">
                <svg className="w-4 h-4 text-[#6B6B6B]" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                </svg>
              </div>
              <span className="text-[#6B6B6B]">Deployed</span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-[#E0DED9]">
            <h3 className="font-serif text-lg font-semibold text-[#111111] mb-4">
              Implementation Summary
            </h3>
            <ul className="space-y-2 text-[#6B6B6B]">
              <li>• Premium SaaS design system with off-white background</li>
              <li>• Deep red accent color (#8B0000) throughout</li>
              <li>• Serif headings (Playfair Display) for premium feel</li>
              <li>• 60 realistic Indian tech jobs dataset</li>
              <li>• Match score engine with deterministic scoring</li>
              <li>• LocalStorage persistence for preferences and saved jobs</li>
              <li>• Daily digest generation with email-style layout</li>
              <li>• Comprehensive filtering and sorting</li>
              <li>• Responsive navigation with mobile hamburger menu</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}

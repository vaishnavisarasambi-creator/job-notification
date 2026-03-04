import Link from 'next/link';

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#F7F6F3] flex items-center justify-center px-4">
      <div className="text-center">
        <h1 className="font-serif text-6xl font-semibold text-[#111111] mb-4">404</h1>
        <h2 className="font-serif text-2xl font-semibold text-[#111111] mb-4">
          Page Not Found
        </h2>
        <p className="text-[#6B6B6B] mb-8 max-w-md mx-auto">
          The page you are looking for does not exist.
        </p>
        <Link
          href="/"
          className="inline-block px-6 py-3 text-base font-medium bg-[#8B0000] text-white rounded hover:bg-[#6B0000] transition-colors"
        >
          Go Home
        </Link>
      </div>
    </div>
  );
}

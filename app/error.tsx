'use client';

export default function ErrorPage({ error, reset }: { error: Error; reset: () => void }) {
  return (
    <div className="rounded-2xl border border-red-200 bg-red-50 p-8">
      <h2 className="text-xl font-bold text-red-700">Something went wrong</h2>
      <p className="mt-2 text-red-600">{error.message}</p>
      <button onClick={reset} className="mt-4 rounded-xl bg-red-600 px-4 py-2 text-white">Try again</button>
    </div>
  );
}

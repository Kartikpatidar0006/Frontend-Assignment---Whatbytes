"use client";

interface ErrorPageProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function ErrorPage({ reset }: ErrorPageProps) {
  return (
    <div className="mx-auto flex min-h-[40vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-primary-dark">
        Something went wrong
      </h1>
      <p className="mt-2 text-gray-500">
        Please try again in a moment.
      </p>
      <button
        className="mt-6 rounded-lg bg-primary px-5 py-3 font-medium text-white hover:bg-[#094a8c]"
        onClick={reset}
        type="button"
      >
        Try again
      </button>
    </div>
  );
}

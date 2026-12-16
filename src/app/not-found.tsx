import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex min-h-[40vh] max-w-7xl flex-col items-center justify-center px-4 py-16 text-center sm:px-6 lg:px-8">
      <h1 className="text-3xl font-bold text-primary-dark">Page not found</h1>
      <p className="mt-2 text-gray-500">
        The page you are looking for doesn&apos;t exist.
      </p>
      <Link
        className="mt-6 rounded-lg bg-primary px-5 py-3 font-medium text-white hover:bg-[#094a8c]"
        href="/"
      >
        Back to products
      </Link>
    </div>
  );
}

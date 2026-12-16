"use client";

import { useEffect } from "react";
import Link from "next/link";

interface ToastProps {
  message: string;
  toastId: number;
  onDismiss: () => void;
}

export default function Toast({ message, toastId, onDismiss }: ToastProps) {
  useEffect(() => {
    const timeout = window.setTimeout(onDismiss, 2500);
    return () => window.clearTimeout(timeout);
  }, [onDismiss, toastId]);

  return (
    <div
      aria-live="polite"
      className="fixed bottom-5 left-1/2 z-50 flex w-[calc(100%-2rem)] max-w-md -translate-x-1/2 items-center justify-between gap-4 rounded-lg bg-primary-dark px-5 py-3 text-white shadow-lg"
      role="status"
    >
      <span>{message}</span>
      <Link className="shrink-0 font-medium underline" href="/cart">
        View cart
      </Link>
    </div>
  );
}

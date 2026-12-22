"use client";

import { ErrorState } from "@/components/ui/states";

export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <div className="mx-auto max-w-3xl px-4 py-20 sm:px-6 lg:px-8">
      <ErrorState
        title="We hit an unexpected problem"
        message={
          error.message ||
          "Please try reloading this view. If the issue persists, contact our support team."
        }
        onRetry={reset}
      />
    </div>
  );
}

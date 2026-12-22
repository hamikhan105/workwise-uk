import { LoadingState } from "@/components/ui/states";

export default function Loading() {
  return (
    <div className="mx-auto max-w-[1200px] px-4 py-16 sm:px-6">
      <LoadingState label="Loading Gulf Opportunities..." rows={4} />
    </div>
  );
}

import { Loader2Icon } from "lucide-react";

type FullPageLoaderProps = {
  label?: string;
};

export function FullPageLoader({ label = "Loading…" }: FullPageLoaderProps) {
  return (
    <div
      role="status"
      className="flex min-h-svh flex-col items-center justify-center gap-3"
    >
      <Loader2Icon
        className="size-6 animate-spin text-muted-foreground"
        aria-hidden
      />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

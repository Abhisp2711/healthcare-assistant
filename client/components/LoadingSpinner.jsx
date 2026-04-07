import { LoaderCircle } from "lucide-react";
import clsx from "clsx";

export default function LoadingSpinner({ label = "Loading...", fullscreen = false }) {
  return (
    <div
      className={clsx(
        "flex items-center justify-center gap-3 text-muted",
        fullscreen ? "min-h-screen" : "min-h-[220px]"
      )}
    >
      <LoaderCircle className="h-5 w-5 animate-spin text-accent" />
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
}

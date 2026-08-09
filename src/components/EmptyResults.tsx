import { ImageOff } from "lucide-react";

export function EmptyResults({ onClear }: { onClear: () => void }) {
  return (
    <div className="flex flex-col items-center gap-4 py-24 text-center">
      <ImageOff className="h-8 w-8 text-muted" aria-hidden="true" />
      <div>
        <p className="font-serif text-xl text-foreground">No prints match these filters</p>
        <p className="mt-2 text-sm text-muted">
          Try removing a filter or two to see more of the collection.
        </p>
      </div>
      <button
        type="button"
        onClick={onClear}
        className="mt-2 min-h-[44px] rounded-full border border-border px-6 text-sm font-semibold uppercase tracking-[0.06em] text-foreground transition-colors hover:border-foreground"
      >
        Clear filters
      </button>
    </div>
  );
}

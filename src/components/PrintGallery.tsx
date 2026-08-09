import type { Print } from "@/data/prints-content";
import { PrintCard } from "./PrintCard";

export function PrintGallery({ prints }: { prints: Print[] }) {
  return (
    <div className="gallery">
      {prints.map((print, i) => (
        <PrintCard key={print.id} print={print} priority={i < 3} />
      ))}
    </div>
  );
}

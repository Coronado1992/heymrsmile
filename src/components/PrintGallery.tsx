import type { Print } from "@/data/prints-content";
import { PrintCard } from "./PrintCard";

export function PrintGallery({ prints }: { prints: Print[] }) {
  return (
    <div className="gallery">
      {prints.map((print) => (
        <PrintCard key={print.id} print={print} />
      ))}
    </div>
  );
}

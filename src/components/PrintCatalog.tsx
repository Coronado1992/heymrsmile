"use client";

import { useMemo, useState } from "react";
import {
  availabilityOptions,
  printCategoryTaxonomy,
  sortOptions,
  type ColorMode,
  type Orientation,
  type PrimaryCategory,
  type Print,
  type SortValue,
  type StockAvailability,
} from "@/data/prints-content";
import { EmptyResults } from "./EmptyResults";
import { PrintGallery } from "./PrintGallery";

type AllOption = "all";
type CategoryFilter = PrimaryCategory | AllOption;
type OrientationFilter = Orientation | AllOption;
type ColorFilter = ColorMode | AllOption;
type AvailabilityFilter = StockAvailability | AllOption;

const selectClassName =
  "min-h-[44px] w-full rounded-sm border border-border bg-background px-3 text-sm text-foreground focus:border-foreground focus:outline-none";

export function PrintCatalog({ prints }: { prints: Print[] }) {
  const [category, setCategory] = useState<CategoryFilter>("all");
  const [orientation, setOrientation] = useState<OrientationFilter>("all");
  const [colorMode, setColorMode] = useState<ColorFilter>("all");
  const [availability, setAvailability] = useState<AvailabilityFilter>("all");
  const [sort, setSort] = useState<SortValue>("featured");

  const visiblePrints = useMemo(() => {
    const filtered = prints.filter((print) => {
      if (!print.availableForPrint) return false;
      if (category !== "all" && !print.categories.includes(category)) return false;
      if (orientation !== "all" && print.orientation !== orientation) return false;
      if (colorMode !== "all" && print.colorMode !== colorMode) return false;
      if (availability !== "all" && print.availability !== availability) return false;
      return true;
    });

    return filtered.toSorted((a, b) => {
      if (sort === "newest") return b.createdAt.localeCompare(a.createdAt);
      if (sort === "oldest") return a.createdAt.localeCompare(b.createdAt);
      return Number(b.featured) - Number(a.featured) || b.createdAt.localeCompare(a.createdAt);
    });
  }, [availability, category, colorMode, orientation, prints, sort]);

  function clearFilters() {
    setCategory("all");
    setOrientation("all");
    setColorMode("all");
    setAvailability("all");
    setSort("featured");
  }

  return (
    <section className="mt-16 lg:mt-24" aria-labelledby="print-filters-heading">
      <div className="border-y border-border py-6">
        <div className="flex items-center justify-between gap-4">
          <h2
            id="print-filters-heading"
            className="text-xs font-semibold uppercase tracking-[0.14em] text-muted"
          >
            Filter the collection
          </h2>
          <button
            type="button"
            onClick={clearFilters}
            className="min-h-[44px] text-xs font-semibold uppercase tracking-[0.08em] text-foreground underline underline-offset-4 hover:text-accent"
          >
            Clear filters
          </button>
        </div>

        <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-5">
          <label className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
            Category
            <select
              value={category}
              onChange={(event) => setCategory(event.target.value as CategoryFilter)}
              className={`${selectClassName} mt-2`}
            >
              <option value="all">All categories</option>
              {Object.entries(printCategoryTaxonomy).map(([value, item]) => (
                <option key={value} value={value}>
                  {item.label}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
            Orientation
            <select
              value={orientation}
              onChange={(event) => setOrientation(event.target.value as OrientationFilter)}
              className={`${selectClassName} mt-2`}
            >
              <option value="all">All orientations</option>
              <option value="landscape">Landscape</option>
              <option value="portrait">Portrait</option>
              <option value="square">Square</option>
            </select>
          </label>

          <label className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
            Color
            <select
              value={colorMode}
              onChange={(event) => setColorMode(event.target.value as ColorFilter)}
              className={`${selectClassName} mt-2`}
            >
              <option value="all">Color and B&amp;W</option>
              <option value="color">Color</option>
              <option value="black-and-white">Black and white</option>
            </select>
          </label>

          <label className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
            Edition
            <select
              value={availability}
              onChange={(event) => setAvailability(event.target.value as AvailabilityFilter)}
              className={`${selectClassName} mt-2`}
            >
              <option value="all">All editions</option>
              {availabilityOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          <label className="text-xs font-semibold uppercase tracking-[0.08em] text-muted">
            Sort by
            <select
              value={sort}
              onChange={(event) => setSort(event.target.value as SortValue)}
              className={`${selectClassName} mt-2`}
            >
              {sortOptions.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>
        </div>
      </div>

      <p className="my-8 text-sm text-muted" aria-live="polite">
        {visiblePrints.length} {visiblePrints.length === 1 ? "print" : "prints"}
      </p>

      {visiblePrints.length > 0 ? (
        <PrintGallery prints={visiblePrints} />
      ) : (
        <EmptyResults onClear={clearFilters} />
      )}
    </section>
  );
}

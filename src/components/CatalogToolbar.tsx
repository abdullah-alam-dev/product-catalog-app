"use client";

import { motion } from "framer-motion";
import { forwardRef } from "react";
import { CloseIcon, SearchIcon } from "@/components/ui/Icons";
import { SORT_OPTIONS } from "@/lib/catalog";
import { CATEGORIES, type CategoryFilter, type SortOption } from "@/types/product";

interface CatalogToolbarProps {
  query: string;
  category: CategoryFilter;
  sort: SortOption;
  categoryCounts: Record<CategoryFilter, number>;
  onQueryChange: (value: string) => void;
  onCategoryChange: (value: CategoryFilter) => void;
  onSortChange: (value: SortOption) => void;
}

const FILTERS: CategoryFilter[] = ["All", ...CATEGORIES];

const CatalogToolbar = forwardRef<HTMLInputElement, CatalogToolbarProps>(function CatalogToolbar(
  { query, category, sort, categoryCounts, onQueryChange, onCategoryChange, onSortChange },
  searchRef,
) {
  return (
    <div className="toolbar">
      <div className="toolbar-row">
        <div className="search-field">
          <SearchIcon size={18} className="search-icon" />
          <input
            ref={searchRef}
            type="search"
            className="search-input"
            placeholder="Search products..."
            value={query}
            onChange={(event) => onQueryChange(event.target.value)}
            aria-label="Search products"
          />
          {query ? (
            <button
              type="button"
              className="search-clear"
              onClick={() => onQueryChange("")}
              aria-label="Clear search"
            >
              <CloseIcon size={14} />
            </button>
          ) : (
            <kbd className="search-kbd" aria-hidden="true">
              /
            </kbd>
          )}
        </div>

        <label className="sort-field">
          <span>Sort by</span>
          <select value={sort} onChange={(event) => onSortChange(event.target.value as SortOption)}>
            {SORT_OPTIONS.map((option) => (
              <option key={option.value} value={option.value}>
                {option.label}
              </option>
            ))}
          </select>
        </label>
      </div>

      <div className="chips" role="group" aria-label="Filter by category">
        {FILTERS.map((filter) => {
          const active = filter === category;
          return (
            <button
              key={filter}
              type="button"
              className={`filter-chip${active ? " filter-chip--active" : ""}`}
              aria-pressed={active}
              onClick={() => onCategoryChange(filter)}
            >
              {active ? (
                <motion.span
                  layoutId="active-filter"
                  className="filter-chip-bg"
                  transition={{ type: "spring", stiffness: 420, damping: 34 }}
                />
              ) : null}
              <span className="filter-chip-label">{filter}</span>
              <span className="filter-chip-count">{categoryCounts[filter]}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
});

export default CatalogToolbar;

import { EntryState, FilterState, SectionFilter } from '../types/folio';

interface FilterBarProps {
  filters: FilterState;
  onChange: (next: FilterState) => void;
  onReset: () => void;
}

const SECTION_TABS: { id: SectionFilter; label: string }[] = [
  { id: 'all', label: 'All Sections' },
  { id: 'uni', label: 'Uni Projects' },
  { id: 'personal', label: 'Personal Projects' },
  { id: 'competitions', label: 'Competitions' },
  { id: 'experience', label: 'Personal Experience' },
];

export function FilterBar({ filters, onChange, onReset }: FilterBarProps) {
  const hasActiveSubFilters =
    filters.state !== 'all' ||
    filters.period !== 'all' ||
    filters.minRating > 0 ||
    filters.search.trim() !== '';

  return (
    <section
      id="filters-bar"
      aria-label="Filter projects and diary entries"
      className="p-5 rounded-md border border-outline-variant bg-surface-card flex flex-col gap-4"
    >
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2" role="group" aria-label="Category filter">
          {SECTION_TABS.map((tab) => {
            const active = filters.section === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                aria-pressed={active}
                onClick={() => onChange({ ...filters, section: tab.id })}
                className={
                  active
                    ? 'px-4 py-1.5 rounded-full bg-primary text-on-primary font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0'
                    : 'px-4 py-1.5 rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-tertiary-container font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0'
                }
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <select
            aria-label="Filter by state"
            value={filters.state}
            onChange={(e) =>
              onChange({ ...filters, state: e.target.value as 'all' | EntryState })
            }
            className="rounded border border-outline-variant bg-surface text-on-surface font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold py-1.5 pl-3 pr-8 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
          >
            <option value="all">All States</option>
            <option value="Completed">Completed</option>
            <option value="In Progress">In Progress</option>
            <option value="Awarded">Awarded</option>
            <option value="Logged">Logged</option>
          </select>

          <select
            aria-label="Filter by period"
            value={filters.period}
            onChange={(e) => onChange({ ...filters, period: e.target.value })}
            className="rounded border border-outline-variant bg-surface text-on-surface font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold py-1.5 pl-3 pr-8 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
          >
            <option value="all">All Periods</option>
            <option value="2026">2026</option>
            <option value="2025">2025</option>
            <option value="2024">2024</option>
          </select>

          <select
            aria-label="Filter by minimum star rating"
            value={String(filters.minRating)}
            onChange={(e) =>
              onChange({ ...filters, minRating: parseFloat(e.target.value || '0') })
            }
            className="rounded border border-outline-variant bg-surface text-on-surface font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold py-1.5 pl-3 pr-8 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
          >
            <option value="0">All Ratings</option>
            <option value="4.5">4.5+ Stars</option>
            <option value="4">4.0+ Stars</option>
          </select>

          <div className="relative">
            <span
              className="material-symbols-outlined text-[18px] text-on-surface-variant absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none"
              aria-hidden="true"
            >
              search
            </span>
            <input
              type="search"
              value={filters.search}
              onChange={(e) => onChange({ ...filters, search: e.target.value })}
              placeholder="Search title or note..."
              aria-label="Search title or note"
              className="rounded border border-outline-variant bg-surface text-on-surface placeholder:text-on-surface-variant font-body text-[14px] leading-[21px] pl-9 pr-3 py-1.5 w-48 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
            />
          </div>

          {hasActiveSubFilters && (
            <button
              type="button"
              onClick={onReset}
              className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-secondary hover:underline cursor-pointer whitespace-nowrap"
            >
              Reset
            </button>
          )}
        </div>
      </div>
    </section>
  );
}

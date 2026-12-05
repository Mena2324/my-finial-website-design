import { useEffect, useMemo, useState } from 'react';
import { CardDetailModal } from './components/CardDetailModal';
import { EntryCard } from './components/EntryCard';
import { FilterBar } from './components/FilterBar';
import { Header } from './components/Header';
import { HeroBanner } from './components/HeroBanner';
import { OwnerStudioModal } from './components/OwnerStudioModal';
import { INITIAL_ENTRIES, SECTION_LABELS } from './data/initialEntries';
import { EntryState, FilterState, FolioEntry, SectionFilter, SectionId } from './types/folio';

const ENTRIES_STORAGE_KEY = 'atelier_folio_entries_v1';
const OWNER_STORAGE_KEY = 'atelier_folio_owner_unlocked';

const DEFAULT_FILTERS: FilterState = {
  section: 'all',
  state: 'all',
  period: 'all',
  minRating: 0,
  search: '',
};

export default function App() {
  const [entries, setEntries] = useState<FolioEntry[]>(() => {
    try {
      const saved = localStorage.getItem(ENTRIES_STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        if (Array.isArray(parsed) && parsed.length > 0) {
          return parsed.map((item: FolioEntry) => {
            if (typeof item.poster === 'string' && item.poster.includes('lh3.googleusercontent.com/aida/')) {
              const match = INITIAL_ENTRIES.find((init) => init.id === item.id);
              const fallbackBySection = INITIAL_ENTRIES.find((init) => init.section === item.section);
              return {
                ...item,
                poster: match?.poster ?? fallbackBySection?.poster ?? INITIAL_ENTRIES[0].poster,
              };
            }
            return item;
          });
        }
      }
    } catch {
      // Ignore storage access errors
    }
    return INITIAL_ENTRIES;
  });

  const [isOwnerUnlocked, setIsOwnerUnlocked] = useState<boolean>(() => {
    try {
      return localStorage.getItem(OWNER_STORAGE_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [filters, setFilters] = useState<FilterState>(DEFAULT_FILTERS);
  const [activeDetailId, setActiveDetailId] = useState<string | null>(null);
  const [ownerModalOpen, setOwnerModalOpen] = useState(false);
  const [ownerPreselectId, setOwnerPreselectId] = useState<string | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(ENTRIES_STORAGE_KEY, JSON.stringify(entries));
    } catch {
      // Ignore storage access errors
    }
  }, [entries]);

  useEffect(() => {
    try {
      localStorage.setItem(OWNER_STORAGE_KEY, isOwnerUnlocked ? 'true' : 'false');
    } catch {
      // Ignore storage access errors
    }
  }, [isOwnerUnlocked]);

  const filteredBuckets = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    const filtered = entries.filter((item) => {
      if (filters.section !== 'all') {
        if (
          filters.section === 'experience' &&
          item.section !== 'motorbike' &&
          item.section !== 'archery'
        ) {
          return false;
        }
        if (filters.section !== 'experience' && item.section !== filters.section) {
          return false;
        }
      }
      if (filters.state !== 'all' && item.state !== filters.state) return false;
      if (filters.period !== 'all' && !item.period.includes(filters.period)) return false;
      if (item.rating < filters.minRating) return false;
      if (
        query &&
        !`${item.title} ${item.rateNote} ${item.describe}`.toLowerCase().includes(query)
      ) {
        return false;
      }
      return true;
    });

    const buckets: Record<SectionId, FolioEntry[]> = {
      uni: [],
      personal: [],
      competitions: [],
      motorbike: [],
      archery: [],
    };

    filtered.forEach((item) => {
      if (buckets[item.section]) {
        buckets[item.section].push(item);
      }
    });

    return buckets;
  }, [entries, filters]);

  const activeDetailEntry = useMemo(
    () => entries.find((item) => item.id === activeDetailId) ?? null,
    [entries, activeDetailId]
  );

  const showSection = (group: Exclude<SectionFilter, 'all'>) =>
    filters.section === 'all' || filters.section === group;

  const handleAddComment = (entryId: string, author: string, text: string) => {
    setEntries((prev) =>
      prev.map((item) =>
        item.id === entryId
          ? {
              ...item,
              comments: [...item.comments, { author, date: 'Just now', text }],
            }
          : item
      )
    );
  };

  const handleSaveMedia = (payload: {
    targetId: string;
    newTitle?: string;
    newSection?: SectionId;
    newPeriod?: string;
    newState?: EntryState;
    poster: string;
    youtubeUrl: string;
  }) => {
    if (payload.targetId === '__new__') {
      const section = payload.newSection || 'uni';
      const period = payload.newPeriod?.trim() || 'Dec 2026';
      const newEntry: FolioEntry = {
        id: `entry-${Date.now()}`,
        section,
        categoryLabel: SECTION_LABELS[section] || 'Project',
        title: payload.newTitle?.trim() || 'New Poster & Video Entry',
        period,
        year: period.match(/\d{4}/)?.[0] || '2026',
        state: payload.newState || 'Completed',
        rating: 4.5,
        rateNote: 'Added via Owner Media Access.',
        poster: payload.poster,
        youtubeUrl: payload.youtubeUrl,
        describe: 'Poster and unlisted YouTube demonstration added by owner.',
        problem: 'Initial prototype setup documented in video.',
        solution: 'Verified solution and uploaded poster.',
        comments: [],
      };
      setEntries((prev) => [newEntry, ...prev]);
    } else {
      setEntries((prev) =>
        prev.map((item) =>
          item.id === payload.targetId
            ? { ...item, poster: payload.poster, youtubeUrl: payload.youtubeUrl }
            : item
        )
      );
    }
  };

  const handleResetFilters = () => {
    setFilters(DEFAULT_FILTERS);
  };

  const renderEmptyNotice = () => (
    <div className="p-6 rounded-md border border-dashed border-outline-variant bg-surface-container-low text-center">
      <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
        No entries match the current filters in this section.
      </p>
      <button
        type="button"
        onClick={handleResetFilters}
        className="mt-2 font-label text-[14px] leading-[20px] font-semibold text-secondary hover:underline cursor-pointer"
      >
        Reset all filters
      </button>
    </div>
  );

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <Header
        isOwnerUnlocked={isOwnerUnlocked}
        onOpenOwnerStudio={() => {
          setOwnerPreselectId(null);
          setOwnerModalOpen(true);
        }}
        onNavigateSection={(section) =>
          setFilters((prev) => ({ ...prev, section: section as SectionFilter }))
        }
      />

      <main className="flex-1 max-w-7xl w-full mx-auto px-page-margin py-8 flex flex-col gap-12">
        <HeroBanner totalEntries={entries.length} />

        <FilterBar
          filters={filters}
          onChange={setFilters}
          onReset={handleResetFilters}
        />

        {/* SECTION 1: UNI PROJECTS (3-Column Grid + Left Vertical Scrollbar) */}
        {showSection('uni') && (
          <section id="uni-projects" className="flex flex-col gap-4 scroll-mt-20">
            <div className="flex items-center justify-between gap-4 border-b-2 border-primary pb-2">
              <h2 className="font-headline text-[30px] leading-[38px] tracking-[-0.25px] font-bold text-on-surface">
                Uni Projects
              </h2>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant tabular-nums">
                {filteredBuckets.uni.length} entries
              </span>
            </div>

            {filteredBuckets.uni.length === 0 ? (
              renderEmptyNotice()
            ) : (
              <div className="folio-left-scroll folio-scroll-y max-h-[540px] overflow-y-auto pl-3 pr-1 py-1">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
                  {filteredBuckets.uni.map((item) => (
                    <EntryCard
                      key={item.id}
                      item={item}
                      onSelect={setActiveDetailId}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* SECTION 2: PERSONAL PROJECTS (2-Column Grid + Left Vertical Scrollbar) */}
        {showSection('personal') && (
          <section id="personal-projects" className="flex flex-col gap-4 scroll-mt-20">
            <div className="flex items-center justify-between gap-4 border-b-2 border-primary pb-2">
              <h2 className="font-headline text-[30px] leading-[38px] tracking-[-0.25px] font-bold text-on-surface">
                Personal Projects
              </h2>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant tabular-nums">
                {filteredBuckets.personal.length} entries
              </span>
            </div>

            {filteredBuckets.personal.length === 0 ? (
              renderEmptyNotice()
            ) : (
              <div className="folio-left-scroll folio-scroll-y max-h-[460px] overflow-y-auto pl-3 pr-1 py-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  {filteredBuckets.personal.map((item) => (
                    <EntryCard
                      key={item.id}
                      item={item}
                      onSelect={setActiveDetailId}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* SECTION 3: COMPETITIONS (2-Column Grid + Left Vertical Scrollbar) */}
        {showSection('competitions') && (
          <section id="competitions" className="flex flex-col gap-4 scroll-mt-20">
            <div className="flex items-center justify-between gap-4 border-b-2 border-primary pb-2">
              <h2 className="font-headline text-[30px] leading-[38px] tracking-[-0.25px] font-bold text-on-surface">
                Competitions
              </h2>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant tabular-nums">
                {filteredBuckets.competitions.length} entries
              </span>
            </div>

            {filteredBuckets.competitions.length === 0 ? (
              renderEmptyNotice()
            ) : (
              <div className="folio-left-scroll folio-scroll-y max-h-[420px] overflow-y-auto pl-3 pr-1 py-1">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
                  {filteredBuckets.competitions.map((item) => (
                    <EntryCard
                      key={item.id}
                      item={item}
                      onSelect={setActiveDetailId}
                    />
                  ))}
                </div>
              </div>
            )}
          </section>
        )}

        {/* SECTION 4: PERSONAL EXPERIENCE (Motorbike & Archery Horizontal Carousels) */}
        {showSection('experience') && (
          <section id="personal-experience" className="flex flex-col gap-8 scroll-mt-20">
            <div className="flex items-center justify-between gap-4 border-b-2 border-primary pb-2">
              <h2 className="font-headline text-[30px] leading-[38px] tracking-[-0.25px] font-bold text-on-surface">
                Personal Experience
              </h2>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant tabular-nums">
                {filteredBuckets.motorbike.length + filteredBuckets.archery.length} entries
              </span>
            </div>

            {/* Motorbike Horizontal Row */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-[22px] leading-[30px] font-semibold text-on-surface underline decoration-secondary decoration-2 underline-offset-4">
                  Motorbike
                </h3>
                <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant">
                  Scroll horizontally →
                </span>
              </div>
              {filteredBuckets.motorbike.length === 0 ? (
                renderEmptyNotice()
              ) : (
                <div className="folio-scroll-x flex gap-6 overflow-x-auto pb-4 snap-x">
                  {filteredBuckets.motorbike.map((item) => (
                    <EntryCard
                      key={item.id}
                      item={item}
                      isHorizontal
                      onSelect={setActiveDetailId}
                    />
                  ))}
                </div>
              )}
            </div>

            {/* Archery Horizontal Row */}
            <div className="flex flex-col gap-3">
              <div className="flex items-center justify-between">
                <h3 className="font-headline text-[22px] leading-[30px] font-semibold text-on-surface underline decoration-secondary decoration-2 underline-offset-4">
                  Archery
                </h3>
                <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant">
                  Scroll horizontally →
                </span>
              </div>
              {filteredBuckets.archery.length === 0 ? (
                renderEmptyNotice()
              ) : (
                <div className="folio-scroll-x flex gap-6 overflow-x-auto pb-4 snap-x">
                  {filteredBuckets.archery.map((item) => (
                    <EntryCard
                      key={item.id}
                      item={item}
                      isHorizontal
                      onSelect={setActiveDetailId}
                    />
                  ))}
                </div>
              )}
            </div>
          </section>
        )}
      </main>

      <footer className="border-t border-outline-variant bg-surface-container-low mt-12">
        <div className="max-w-7xl mx-auto px-page-margin py-6 flex flex-wrap items-center justify-between gap-4">
          <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
            Atelier Folio · Built with Midnight Navy, Cobalt, Soft Lavender &amp; Warm Cream.
          </p>
          <p className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant">
            Comments powered by Cusdis · Unlisted YouTube supported
          </p>
        </div>
      </footer>

      <CardDetailModal
        entry={activeDetailEntry}
        isOwnerUnlocked={isOwnerUnlocked}
        onClose={() => setActiveDetailId(null)}
        onEditMedia={(entryId) => {
          setActiveDetailId(null);
          setOwnerPreselectId(entryId);
          setOwnerModalOpen(true);
        }}
        onAddComment={handleAddComment}
      />

      <OwnerStudioModal
        isOpen={ownerModalOpen}
        preselectId={ownerPreselectId}
        entries={entries}
        isOwnerUnlocked={isOwnerUnlocked}
        onUnlock={() => setIsOwnerUnlocked(true)}
        onLock={() => setIsOwnerUnlocked(false)}
        onClose={() => setOwnerModalOpen(false)}
        onSaveMedia={handleSaveMedia}
      />
    </div>
  );
}

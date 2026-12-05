interface HeaderProps {
  isOwnerUnlocked: boolean;
  onOpenOwnerStudio: () => void;
  onNavigateSection: (sectionId: string) => void;
}

export function Header({
  isOwnerUnlocked,
  onOpenOwnerStudio,
  onNavigateSection,
}: HeaderProps) {
  return (
    <header className="sticky top-0 z-30 bg-surface border-b border-outline-variant">
      <div className="max-w-7xl mx-auto px-page-margin py-3 flex flex-wrap items-center justify-between gap-4">
        <a
          href="#top"
          className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary rounded"
        >
          <div className="w-9 h-9 rounded bg-primary text-on-primary flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              auto_stories
            </span>
          </div>
          <div>
            <span className="font-headline text-[22px] leading-[30px] font-semibold text-on-surface block whitespace-nowrap">
              Atelier Folio
            </span>
            <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant block whitespace-nowrap">
              Portfolio &amp; Engineering Diary
            </span>
          </div>
        </a>

        <nav aria-label="Section navigation" className="hidden lg:flex items-center gap-6">
          <a
            href="#uni-projects"
            onClick={() => onNavigateSection('all')}
            className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Uni Projects
          </a>
          <a
            href="#personal-projects"
            onClick={() => onNavigateSection('all')}
            className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Personal Projects
          </a>
          <a
            href="#competitions"
            onClick={() => onNavigateSection('all')}
            className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Competitions
          </a>
          <a
            href="#personal-experience"
            onClick={() => onNavigateSection('all')}
            className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface hover:text-secondary transition-colors duration-150 whitespace-nowrap shrink-0"
          >
            Personal Experience
          </a>
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-tertiary-container text-on-tertiary-container font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium whitespace-nowrap">
            <span className="material-symbols-outlined text-[15px]" aria-hidden="true">
              {isOwnerUnlocked ? 'lock_open' : 'lock'}
            </span>
            <span>{isOwnerUnlocked ? 'Owner Unlocked' : 'Visitor View'}</span>
          </span>
          <button
            type="button"
            onClick={onOpenOwnerStudio}
            className="inline-flex items-center justify-center gap-2 px-4 py-2 rounded border border-outline-variant bg-surface-card text-on-surface hover:bg-tertiary-container hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-colors duration-150 cursor-pointer whitespace-nowrap shrink-0"
          >
            <span className="material-symbols-outlined text-[18px] text-secondary" aria-hidden="true">
              video_library
            </span>
            <span className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold">
              Owner Media Access
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}

import { parseYouTubeId, stateBadgeClass } from '../data/initialEntries';
import { FolioEntry } from '../types/folio';
import { ResilientImage } from './ResilientImage';
import { StarRating } from './StarRating';

interface EntryCardProps {
  item: FolioEntry;
  isHorizontal?: boolean;
  onSelect: (id: string) => void;
}

export function EntryCard({ item, isHorizontal = false, onSelect }: EntryCardProps) {
  const hasYt = Boolean(parseYouTubeId(item.youtubeUrl));

  return (
    <article
      role="button"
      tabIndex={0}
      onClick={() => onSelect(item.id)}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault();
          onSelect(item.id);
        }
      }}
      className={`${
        isHorizontal ? 'min-w-[320px] w-[360px] shrink-0 snap-start' : 'h-full'
      } bg-surface-card border border-outline-variant hover:border-secondary rounded-md overflow-hidden flex flex-col cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-colors duration-150`}
    >
      <div className="relative bg-surface-container">
        <ResilientImage
          src={item.poster}
          alt={`${item.title} poster`}
          fallbackTitle={item.title}
          className="w-full h-40 object-cover"
        />
        {hasYt && (
          <span className="absolute top-2.5 right-2.5 inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-primary text-on-primary font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium">
            <span className="material-symbols-outlined text-[14px]" aria-hidden="true">
              smart_display
            </span>
            <span>Video</span>
          </span>
        )}
      </div>

      <div className="p-4 flex-1 flex flex-col justify-between gap-3">
        <div className="flex flex-col gap-2">
          <div className="flex items-start justify-between gap-2">
            <div>
              <h3 className="font-title text-[16px] leading-[24px] font-semibold text-on-surface">
                {item.title}
              </h3>
              <p className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant tabular-nums">
                {item.period}
              </p>
            </div>
            <span
              className={`px-2.5 py-0.5 rounded-full font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium shrink-0 ${stateBadgeClass(
                item.state
              )}`}
            >
              {item.state}
            </span>
          </div>
          <p className="font-body text-[14px] leading-[21px] text-on-surface-variant text-pretty">
            {item.rateNote}
          </p>
        </div>

        <div className="pt-2 border-t border-outline-variant flex items-center justify-between gap-2">
          <div className="flex items-center gap-1 text-secondary">
            <StarRating rating={item.rating} />
            <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface ml-1 tabular-nums">
              {item.rating.toFixed(1)}/5
            </span>
          </div>
          <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-secondary whitespace-nowrap">
            Open modal →
          </span>
        </div>
      </div>
    </article>
  );
}

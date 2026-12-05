import { FormEvent, useEffect, useRef, useState } from 'react';
import { parseYouTubeId, stateBadgeClass } from '../data/initialEntries';
import { FolioEntry } from '../types/folio';
import { ResilientImage } from './ResilientImage';
import { StarRating } from './StarRating';

interface CardDetailModalProps {
  entry: FolioEntry | null;
  isOwnerUnlocked: boolean;
  onClose: () => void;
  onEditMedia: (entryId: string) => void;
  onAddComment: (entryId: string, author: string, text: string) => void;
}

export function CardDetailModal({
  entry,
  isOwnerUnlocked,
  onClose,
  onEditMedia,
  onAddComment,
}: CardDetailModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [mediaTab, setMediaTab] = useState<'poster' | 'video'>('poster');
  const [author, setAuthor] = useState('');
  const [commentBody, setCommentBody] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (entry) {
      setMediaTab('poster');
      setAuthor('');
      setCommentBody('');
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [entry]);

  const handleSubmitComment = (e: FormEvent) => {
    e.preventDefault();
    if (!entry) return;
    const trimmedAuthor = author.trim();
    const trimmedBody = commentBody.trim();
    if (!trimmedAuthor || !trimmedBody) return;
    onAddComment(entry.id, trimmedAuthor, trimmedBody);
    setAuthor('');
    setCommentBody('');
  };

  const ytId = entry ? parseYouTubeId(entry.youtubeUrl) : '';

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="detail-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto w-[calc(100%-24px)] max-w-4xl rounded-lg border border-outline-variant bg-surface-card text-on-surface p-0 shadow-2xl"
    >
      {entry && (
        <div className="p-6 lg:p-8 flex flex-col gap-6 max-h-[88vh] overflow-y-auto folio-scroll-y">
          {/* Modal Header */}
          <header className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant">
            <div className="flex flex-col gap-1">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-secondary uppercase">
                {entry.categoryLabel}
              </span>
              <h2
                id="detail-modal-title"
                className="font-headline text-[30px] leading-[38px] tracking-[-0.25px] font-bold text-on-surface"
              >
                {entry.title}
              </h2>
            </div>
            <button
              type="button"
              aria-label="Close dialog"
              onClick={onClose}
              className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-tertiary-container hover:border-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-colors duration-150 cursor-pointer shrink-0"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                close
              </span>
            </button>
          </header>

          {/* Period / State / My Rate Strip */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 p-4 rounded-md bg-surface-container-low border border-outline-variant">
            <div>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant block">
                Period
              </span>
              <span className="font-title text-[16px] leading-[24px] font-semibold text-on-surface tabular-nums">
                {entry.period}
              </span>
            </div>
            <div>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant block">
                State
              </span>
              <span
                className={`inline-flex mt-0.5 px-3 py-0.5 rounded-full font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium ${stateBadgeClass(
                  entry.state
                )}`}
              >
                {entry.state}
              </span>
            </div>
            <div>
              <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant block">
                My Rate &amp; Note
              </span>
              <div className="flex items-center gap-1.5 mt-0.5">
                <StarRating rating={entry.rating} />
                <span className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface tabular-nums">
                  {entry.rating.toFixed(1)} / 5
                </span>
              </div>
              <p className="font-body text-[14px] leading-[21px] text-on-surface-variant mt-1">
                {entry.rateNote}
              </p>
            </div>
          </div>

          {/* Two-Column Body */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
            {/* Left Media Column */}
            <div className="lg:col-span-5 flex flex-col gap-3">
              <div className="flex items-center justify-between gap-2">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant">
                  Pictures / Certificate &amp; Video
                </span>
                <div className="inline-flex rounded border border-outline-variant bg-surface p-0.5">
                  <button
                    type="button"
                    onClick={() => setMediaTab('poster')}
                    className={
                      mediaTab === 'poster'
                        ? 'px-2.5 py-1 rounded-sm bg-primary text-on-primary font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium cursor-pointer'
                        : 'px-2.5 py-1 rounded-sm text-on-surface hover:bg-tertiary-container font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium cursor-pointer'
                    }
                  >
                    Poster
                  </button>
                  <button
                    type="button"
                    onClick={() => setMediaTab('video')}
                    className={
                      mediaTab === 'video'
                        ? 'px-2.5 py-1 rounded-sm bg-primary text-on-primary font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium cursor-pointer'
                        : 'px-2.5 py-1 rounded-sm text-on-surface hover:bg-tertiary-container font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium cursor-pointer'
                    }
                  >
                    Unlisted Video
                  </button>
                </div>
              </div>

              {mediaTab === 'poster' ? (
                <div className="rounded-md border border-outline-variant bg-surface-container overflow-hidden">
                  <ResilientImage
                    src={entry.poster}
                    alt={`${entry.title} poster or certificate`}
                    fallbackTitle={entry.title}
                    className="w-full h-64 object-cover"
                  />
                  <div className="p-3 bg-surface-container-low flex items-center justify-between gap-2">
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant">
                      Certificate or pic of work
                    </span>
                    {isOwnerUnlocked && (
                      <button
                        type="button"
                        onClick={() => onEditMedia(entry.id)}
                        className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-secondary hover:underline cursor-pointer"
                      >
                        Edit media
                      </button>
                    )}
                  </div>
                </div>
              ) : (
                <div className="rounded-md border border-outline-variant bg-surface-container overflow-hidden">
                  <div className="w-full aspect-video bg-primary text-on-primary flex flex-col items-center justify-center text-center">
                    {ytId ? (
                      <iframe
                        className="w-full h-full"
                        src={`https://www.youtube-nocookie.com/embed/${ytId}`}
                        title={`${entry.title} unlisted video`}
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    ) : (
                      <div className="p-4 flex flex-col items-center justify-center">
                        <span
                          className="material-symbols-outlined text-[32px] mb-2"
                          aria-hidden="true"
                        >
                          videocam_off
                        </span>
                        <p className="font-body text-[14px] leading-[21px]">
                          No unlisted YouTube video attached yet.
                        </p>
                      </div>
                    )}
                  </div>
                  <div className="p-3 bg-surface-container-low flex items-center justify-between gap-2">
                    <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant">
                      Unlisted YouTube Embed
                    </span>
                    {ytId ? (
                      <a
                        href={entry.youtubeUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-secondary hover:underline"
                      >
                        Open on YouTube
                      </a>
                    ) : (
                      isOwnerUnlocked && (
                        <button
                          type="button"
                          onClick={() => onEditMedia(entry.id)}
                          className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-secondary hover:underline cursor-pointer"
                        >
                          Attach video
                        </button>
                      )
                    )}
                  </div>
                </div>
              )}
            </div>

            {/* Right Text Column */}
            <div className="lg:col-span-7 flex flex-col gap-4">
              <div className="p-4 rounded-md bg-surface border border-outline-variant">
                <h3 className="font-title text-[16px] leading-[24px] font-semibold text-on-surface mb-1">
                  Describe
                </h3>
                <p className="font-body text-[14px] leading-[21px] text-on-surface-variant text-pretty">
                  {entry.describe}
                </p>
              </div>
              <div className="p-4 rounded-md bg-surface border border-outline-variant">
                <h3 className="font-title text-[16px] leading-[24px] font-semibold text-error mb-1 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    report_problem
                  </span>
                  <span>Problem</span>
                </h3>
                <p className="font-body text-[14px] leading-[21px] text-on-surface-variant text-pretty">
                  {entry.problem}
                </p>
              </div>
              <div className="p-4 rounded-md bg-tertiary-container border border-outline-variant">
                <h3 className="font-title text-[16px] leading-[24px] font-semibold text-on-tertiary-container mb-1 flex items-center gap-1.5">
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    check_circle
                  </span>
                  <span>Solution</span>
                </h3>
                <p className="font-body text-[14px] leading-[21px] text-on-tertiary-container text-pretty">
                  {entry.solution}
                </p>
              </div>
            </div>
          </div>

          {/* Bottom: Give me your opinion (Cusdis Comments) */}
          <section
            aria-label="Cusdis Comments"
            className="pt-4 border-t border-outline-variant flex flex-col gap-4"
          >
            <div className="flex flex-wrap items-center justify-between gap-2">
              <h3 className="font-headline text-[22px] leading-[30px] font-semibold text-on-surface">
                Give me your opinion:
              </h3>
              <span className="px-2.5 py-0.5 rounded-full bg-secondary-container text-on-secondary-container font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium">
                Cusdis Comments
              </span>
            </div>

            <div className="p-4 rounded-md border border-outline-variant bg-surface flex flex-col gap-4">
              <div className="flex flex-col gap-3">
                {entry.comments.length === 0 ? (
                  <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
                    No opinions yet. Be the first to leave a note via Cusdis.
                  </p>
                ) : (
                  entry.comments.map((c, idx) => (
                    <div
                      key={`${c.author}-${idx}`}
                      className="p-3 rounded bg-surface-container-low border border-outline-variant"
                    >
                      <div className="flex items-center justify-between gap-2 mb-1">
                        <span className="font-title text-[16px] leading-[24px] font-semibold text-on-surface">
                          {c.author}
                        </span>
                        <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant">
                          {c.date}
                        </span>
                      </div>
                      <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
                        {c.text}
                      </p>
                    </div>
                  ))
                )}
              </div>

              <form
                onSubmit={handleSubmitComment}
                className="grid grid-cols-1 sm:grid-cols-12 gap-3 pt-3 border-t border-outline-variant"
              >
                <input
                  type="text"
                  required
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Your name"
                  aria-label="Your name"
                  className="sm:col-span-3 rounded border border-outline-variant bg-surface-card text-on-surface font-body text-[14px] leading-[21px] px-3 py-2 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
                <input
                  type="text"
                  required
                  value={commentBody}
                  onChange={(e) => setCommentBody(e.target.value)}
                  placeholder="Share your opinion on this build or diary entry..."
                  aria-label="Share your opinion"
                  className="sm:col-span-7 rounded border border-outline-variant bg-surface-card text-on-surface font-body text-[14px] leading-[21px] px-3 py-2 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
                <button
                  type="submit"
                  className="sm:col-span-2 px-4 py-2 rounded bg-secondary text-on-secondary hover:bg-primary font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-150 cursor-pointer whitespace-nowrap"
                >
                  Post opinion
                </button>
              </form>
            </div>
          </section>
        </div>
      )}
    </dialog>
  );
}

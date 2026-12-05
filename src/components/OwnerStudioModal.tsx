import { ChangeEvent, FormEvent, useEffect, useRef, useState } from 'react';
import { DEFAULT_POSTER_URL, parseYouTubeId } from '../data/initialEntries';
import { EntryState, FolioEntry, SectionId } from '../types/folio';

interface OwnerStudioModalProps {
  isOpen: boolean;
  preselectId: string | null;
  entries: FolioEntry[];
  isOwnerUnlocked: boolean;
  onUnlock: () => void;
  onLock: () => void;
  onClose: () => void;
  onSaveMedia: (payload: {
    targetId: string;
    newTitle?: string;
    newSection?: SectionId;
    newPeriod?: string;
    newState?: EntryState;
    poster: string;
    youtubeUrl: string;
  }) => void;
}

export function OwnerStudioModal({
  isOpen,
  preselectId,
  entries,
  isOwnerUnlocked,
  onUnlock,
  onLock,
  onClose,
  onSaveMedia,
}: OwnerStudioModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState(false);

  const [targetId, setTargetId] = useState<string>('__new__');
  const [newTitle, setNewTitle] = useState('');
  const [newSection, setNewSection] = useState<SectionId>('uni');
  const [newPeriod, setNewPeriod] = useState('');
  const [newState, setNewState] = useState<EntryState>('Completed');
  const [posterUrl, setPosterUrl] = useState(DEFAULT_POSTER_URL);
  const [youtubeUrl, setYoutubeUrl] = useState('');

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (isOpen) {
      setPinError(false);
      setPinInput('');
      const initialTarget = preselectId || '__new__';
      setTargetId(initialTarget);
      if (initialTarget !== '__new__') {
        const found = entries.find((e) => e.id === initialTarget);
        setPosterUrl(found ? found.poster : DEFAULT_POSTER_URL);
        setYoutubeUrl(found ? found.youtubeUrl || '' : '');
      } else {
        setPosterUrl(DEFAULT_POSTER_URL);
        setYoutubeUrl('');
        setNewTitle('');
        setNewPeriod('');
        setNewSection('uni');
        setNewState('Completed');
      }
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [isOpen, preselectId, entries]);

  const handleTargetChange = (nextTarget: string) => {
    setTargetId(nextTarget);
    if (nextTarget === '__new__') {
      setPosterUrl(DEFAULT_POSTER_URL);
      setYoutubeUrl('');
    } else {
      const found = entries.find((e) => e.id === nextTarget);
      setPosterUrl(found ? found.poster : DEFAULT_POSTER_URL);
      setYoutubeUrl(found ? found.youtubeUrl || '' : '');
    }
  };

  const handleUnlockSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (pinInput.trim() === '2026') {
      setPinError(false);
      setPinInput('');
      onUnlock();
    } else {
      setPinError(true);
    }
  };

  const handleFileUpload = (e: ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === 'string') {
        setPosterUrl(reader.result);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleSaveSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveMedia({
      targetId,
      newTitle,
      newSection,
      newPeriod,
      newState,
      poster: posterUrl.trim() || DEFAULT_POSTER_URL,
      youtubeUrl: youtubeUrl.trim(),
    });
    onClose();
  };

  const parsedYtId = parseYouTubeId(youtubeUrl);

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby="owner-modal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === dialogRef.current) {
          onClose();
        }
      }}
      className="m-auto w-[calc(100%-24px)] max-w-lg rounded-lg border border-outline-variant bg-surface-card text-on-surface p-0 shadow-2xl"
    >
      <div className="p-6 flex flex-col gap-5 max-h-[88vh] overflow-y-auto folio-scroll-y">
        <header className="flex items-start justify-between gap-4 pb-4 border-b border-outline-variant">
          <div>
            <h2
              id="owner-modal-title"
              className="font-headline text-[22px] leading-[30px] font-semibold text-on-surface"
            >
              Owner Media Access
            </h2>
            <p className="font-body text-[14px] leading-[21px] text-on-surface-variant">
              Restricted to updating &amp; adding posters and unlisted YouTube videos.
            </p>
          </div>
          <button
            type="button"
            aria-label="Close dialog"
            onClick={onClose}
            className="inline-flex items-center justify-center w-9 h-9 rounded-full border border-outline-variant bg-surface text-on-surface hover:bg-tertiary-container cursor-pointer shrink-0"
          >
            <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
              close
            </span>
          </button>
        </header>

        {!isOwnerUnlocked ? (
          <div className="flex flex-col gap-4">
            <div className="p-4 rounded-md bg-tertiary-container text-on-tertiary-container">
              <p className="font-body text-[14px] leading-[21px]">
                Enter your owner PIN to unlock poster uploads and unlisted YouTube video links. (Demo PIN:{' '}
                <strong className="font-semibold">2026</strong>)
              </p>
            </div>
            <form onSubmit={handleUnlockSubmit} className="flex items-center gap-3">
              <input
                type="password"
                required
                value={pinInput}
                onChange={(e) => setPinInput(e.target.value)}
                placeholder="Enter owner PIN"
                aria-label="Owner PIN"
                className="flex-1 rounded border border-outline-variant bg-surface text-on-surface font-body text-[14px] leading-[21px] px-3 py-2 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
              />
              <button
                type="submit"
                className="px-5 py-2 rounded bg-primary text-on-primary hover:bg-secondary font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-150 cursor-pointer"
              >
                Unlock
              </button>
            </form>
            {pinError && (
              <p className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-error">
                Incorrect PIN. Try 2026.
              </p>
            )}
          </div>
        ) : (
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-2 p-3 rounded bg-secondary-container text-on-secondary-container">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium flex items-center gap-1.5">
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  verified_user
                </span>
                Owner session active
              </span>
              <button
                type="button"
                onClick={onLock}
                className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-secondary hover:underline cursor-pointer"
              >
                Lock access
              </button>
            </div>

            <form onSubmit={handleSaveSubmit} className="flex flex-col gap-4">
              <div>
                <label
                  htmlFor="owner-target-card"
                  className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface block mb-1"
                >
                  Target Card (or add new poster/video)
                </label>
                <select
                  id="owner-target-card"
                  value={targetId}
                  onChange={(e) => handleTargetChange(e.target.value)}
                  className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-[14px] leading-[21px] px-3 py-2 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
                >
                  <option value="__new__">+ Add New Poster &amp; Unlisted Video Entry</option>
                  {entries.map((item) => (
                    <option key={item.id} value={item.id}>
                      {item.categoryLabel}: {item.title}
                    </option>
                  ))}
                </select>
              </div>

              {targetId === '__new__' && (
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-3 rounded bg-surface-container-low border border-outline-variant">
                  <input
                    type="text"
                    value={newTitle}
                    onChange={(e) => setNewTitle(e.target.value)}
                    placeholder="Entry title"
                    aria-label="New entry title"
                    className="rounded border border-outline-variant bg-surface-card text-on-surface font-body text-[14px] leading-[21px] px-3 py-2 focus:outline-none focus:border-secondary"
                  />
                  <select
                    value={newSection}
                    onChange={(e) => setNewSection(e.target.value as SectionId)}
                    aria-label="New entry section"
                    className="rounded border border-outline-variant bg-surface-card text-on-surface font-body text-[14px] leading-[21px] px-3 py-2 focus:outline-none focus:border-secondary"
                  >
                    <option value="uni">Uni Projects</option>
                    <option value="personal">Personal Projects</option>
                    <option value="competitions">Competitions</option>
                    <option value="motorbike">Motorbike</option>
                    <option value="archery">Archery</option>
                  </select>
                  <input
                    type="text"
                    value={newPeriod}
                    onChange={(e) => setNewPeriod(e.target.value)}
                    placeholder="Period (e.g. Dec 2026)"
                    aria-label="New entry period"
                    className="rounded border border-outline-variant bg-surface-card text-on-surface font-body text-[14px] leading-[21px] px-3 py-2 focus:outline-none focus:border-secondary"
                  />
                  <select
                    value={newState}
                    onChange={(e) => setNewState(e.target.value as EntryState)}
                    aria-label="New entry state"
                    className="rounded border border-outline-variant bg-surface-card text-on-surface font-body text-[14px] leading-[21px] px-3 py-2 focus:outline-none focus:border-secondary"
                  >
                    <option value="Completed">Completed</option>
                    <option value="In Progress">In Progress</option>
                    <option value="Awarded">Awarded</option>
                    <option value="Logged">Logged</option>
                  </select>
                </div>
              )}

              <div>
                <label
                  htmlFor="owner-poster-url"
                  className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface block mb-1"
                >
                  Poster / Certificate Image URL or Upload
                </label>
                <input
                  id="owner-poster-url"
                  type="text"
                  value={posterUrl}
                  onChange={(e) => setPosterUrl(e.target.value)}
                  placeholder="https://..."
                  className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-[14px] leading-[21px] px-3 py-2 mb-2 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
                <input
                  type="file"
                  accept="image/*"
                  aria-label="Upload poster image"
                  onChange={handleFileUpload}
                  className="block w-full text-[14px] leading-[21px] text-on-surface-variant file:mr-3 file:py-1.5 file:px-3 file:rounded file:border-0 file:bg-tertiary file:text-on-tertiary file:font-label file:text-[12px] file:font-medium hover:file:bg-tertiary-container file:cursor-pointer"
                />
              </div>

              <div>
                <label
                  htmlFor="owner-youtube-url"
                  className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-on-surface block mb-1"
                >
                  Unlisted YouTube Video URL
                </label>
                <input
                  id="owner-youtube-url"
                  type="url"
                  value={youtubeUrl}
                  onChange={(e) => setYoutubeUrl(e.target.value)}
                  placeholder="https://youtu.be/your-unlisted-id"
                  className="w-full rounded border border-outline-variant bg-surface text-on-surface font-body text-[14px] leading-[21px] px-3 py-2 focus:outline-none focus:border-secondary focus:ring-1 focus:ring-secondary"
                />
                <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant mt-1 block">
                  {parsedYtId
                    ? `Detected YouTube video ID: ${parsedYtId}`
                    : 'Supports standard, youtu.be, and Shorts unlisted links.'}
                </span>
              </div>

              <div className="pt-2 flex items-center justify-end gap-3">
                <button
                  type="submit"
                  className="px-5 py-2.5 rounded bg-secondary text-on-secondary hover:bg-primary font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-150 cursor-pointer"
                >
                  Save Poster &amp; Video
                </button>
              </div>
            </form>
          </div>
        )}
      </div>
    </dialog>
  );
}

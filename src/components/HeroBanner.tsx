import { HERO_PORTRAIT_URL } from '../data/initialEntries';
import { ResilientImage } from './ResilientImage';

interface HeroBannerProps {
  totalEntries: number;
}

export function HeroBanner({ totalEntries }: HeroBannerProps) {
  return (
    <section
      id="top"
      aria-label="Introduction and University Details"
      className="rounded-lg border border-outline-variant bg-surface-card overflow-hidden"
    >
      <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
        {/* Left: Picture of me & my works */}
        <div className="lg:col-span-7 relative min-h-[300px] bg-surface-container flex flex-col justify-end">
          <ResilientImage
            src={HERO_PORTRAIT_URL}
            alt="Me working at my engineering desk with robotics prototypes and notebooks"
            fallbackTitle="Picture of Me & My Works"
            className="w-full h-80 lg:h-96 object-cover flex-1"
          />
          <div className="p-6 bg-primary text-on-primary flex flex-wrap items-center justify-between gap-4">
            <div>
              <h1 className="font-display text-[32px] leading-[40px] tracking-[-0.25px] lg:text-[44px] lg:leading-[52px] lg:tracking-[-0.5px] font-bold text-on-primary text-balance">
                Picture of Me &amp; My Works
              </h1>
              <p className="font-body text-[14px] leading-[21px] text-primary-container mt-1 text-pretty">
                A living archive of university builds, late-night prototypes, competitions, and life outside the lab.
              </p>
            </div>
          </div>
        </div>

        {/* Right: University / Details / Contact + Down Arrow */}
        <div className="lg:col-span-5 p-6 lg:p-8 flex flex-col justify-between gap-6 bg-surface-card border-t lg:border-t-0 lg:border-l border-outline-variant">
          <div className="flex flex-col gap-5">
            <div className="flex items-center justify-between gap-3">
              <span className="px-3 py-1 rounded-full bg-tertiary text-on-tertiary font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium">
                Class of 2026
              </span>
              <a
                href="#filters-bar"
                aria-label="Scroll to projects"
                className="inline-flex items-center justify-center w-10 h-10 rounded-full border border-outline-variant bg-surface text-secondary hover:bg-secondary hover:text-on-secondary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-secondary transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                  arrow_downward
                </span>
              </a>
            </div>

            <div>
              <h2 className="font-headline text-[30px] leading-[38px] tracking-[-0.25px] font-bold text-on-surface">
                University &amp; Details
              </h2>
              <p className="font-body text-[14px] leading-[21px] text-on-surface-variant mt-2 text-pretty">
                B.Eng. Mechatronics &amp; Embedded Systems — Faculty of Engineering. Focused on autonomous robotics, FPGA signal processing, and practical hardware design.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2 border-t border-outline-variant">
              <div className="p-3 rounded bg-surface-container-low">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant block">
                  Focus
                </span>
                <span className="font-title text-[16px] leading-[24px] font-semibold text-on-surface">
                  Robotics &amp; Firmware
                </span>
              </div>
              <div className="p-3 rounded bg-surface-container-low">
                <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant block">
                  Diary Entries
                </span>
                <span className="font-title text-[16px] leading-[24px] font-semibold text-on-surface tabular-nums">
                  {totalEntries} Logged Works
                </span>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-outline-variant flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-col gap-0.5">
              <span className="font-label text-[12px] leading-[16px] tracking-[0.25px] font-medium text-on-surface-variant">
                Contact
              </span>
              <a
                href="mailto:menazaki012@gmail.com"
                className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-secondary hover:underline"
              >
                menazaki012@gmail.com
              </a>
              <a
                href="https://wa.me/60102610579"
                target="_blank"
                rel="noopener noreferrer"
                className="font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold text-secondary hover:underline tabular-nums"
              >
                WhatsApp: +60102610579
              </a>
            </div>
            <div className="flex items-center gap-2">
              <a
                href="#uni-projects"
                className="px-3.5 py-2 rounded bg-secondary text-on-secondary hover:bg-primary font-label text-[14px] leading-[20px] tracking-[0.1px] font-semibold transition-colors duration-150 whitespace-nowrap"
              >
                Explore Works
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

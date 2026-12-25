import { useRef } from "react";
import { ArrowRight, Heart, X } from "lucide-react";
import { LOADING_SCREEN_CONFIG } from "../data/memoriesData";

const letter = LOADING_SCREEN_CONFIG.christmasLetter;

function Sprig() {
  return (
    <g>
      <path d="M0 0Q16 2 34-10" fill="none" stroke="#9A7740" strokeWidth="1.4" />
      <path
        fill="#406653"
        d="M7 0Q11-9 20-10Q17-2 7 0M14-1Q23-2 27 5Q18 5 14-1M22-4Q25-13 32-15Q30-7 22-4M27-6Q36-10 41-5Q32-2 27-6"
      />
      <circle cx="3" cy="-3" r="3" fill="#B33D3C" />
      <circle cx="8" cy="2" r="2.8" fill="#8D2631" />
      <circle cx="1" cy="3" r="2.4" fill="#CA5542" />
    </g>
  );
}

function Envelope() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 72"
      className="w-16 shrink-0 drop-shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:rotate-6 min-[350px]:w-[4.75rem] sm:w-[5.5rem]"
    >
      <path fill="#F5CE8C" d="M8 8l1.5 5L14 15l-4.5 1.5L8 22l-1.5-5.5L2 15l4.5-2zM85 45l1 4 4 1-4 1-1 4-1-4-4-1 4-1z" />
      <g transform="rotate(-9 45 37)">
        <rect x="13" y="17" width="64" height="43" rx="3" fill="#E9C89B" />
        <path d="M14 59L42 34Q45 31 48 34L76 59Z" fill="#FFF0D5" stroke="#D9B58B" />
        <path d="M14 18L42 43Q45 46 48 43L76 18Z" fill="#FFF8E9" stroke="#DBBE95" />
        <circle cx="45" cy="41" r="9" fill="#912634" stroke="#CA6552" />
        <circle cx="45" cy="41" r="6.7" fill="none" stroke="#D66A59" />
        <Heart x="41" y="37" width="8" height="8" fill="#FFE4AC" stroke="none" />
        <g transform="translate(67 19) rotate(-12) scale(.72)">
          <Sprig />
        </g>
      </g>
    </svg>
  );
}

export function ChristmasLetter({ onOpenChange }: { onOpenChange: (open: boolean) => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const letterBody = useRef<HTMLDivElement>(null);

  const openLetter = () => {
    dialog.current?.showModal();
    letterBody.current?.scrollTo(0, 0);
    onOpenChange(true);
  };

  return (
    <>
      <button
        type="button"
        aria-haspopup="dialog"
        onClick={openLetter}
        className="group mt-5 flex w-full max-w-[310px] shrink-0 items-center justify-center gap-3 rounded-2xl border border-[#DFB97E]/50 bg-gradient-to-br from-[#712C35] to-[#411922] px-3 py-2 shadow-lg transition-colors hover:border-[#F1CD90] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F1CD90] sm:max-w-[360px] sm:gap-4"
      >
        <Envelope />
        <span className="flex flex-col items-start gap-1.5 text-left">
          <span className="font-serif text-xl font-semibold leading-tight text-[#FFF4DE] min-[350px]:text-[1.4rem] sm:text-[1.625rem]">
            {letter.title}
          </span>
          <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2D29C]">
            {letter.openText}
            <ArrowRight aria-hidden="true" className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
          </span>
        </span>
      </button>

      <dialog
        ref={dialog}
        aria-labelledby="christmas-title"
        onClose={() => onOpenChange(false)}
        onClick={(event) => {
          if (event.target === event.currentTarget) event.currentTarget.close();
        }}
        className="christmas-letter m-auto max-h-none w-[calc(100%-1.5rem)] max-w-[35rem] select-text overflow-hidden rounded-2xl bg-[#FFF9EE] text-paper-ink shadow-2xl backdrop:bg-[#0F0708]/80 backdrop:backdrop-blur-md"
      >
        <article className="relative flex max-h-[calc(100vh-2rem)] flex-col p-2 supports-[height:100dvh]:max-h-[calc(100dvh-2rem)]">
          <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-xl border border-[#C7A670]/60" />
          <header className="relative flex shrink-0 items-center justify-center gap-2 pb-2 pt-5 min-[350px]:gap-3">
            <svg aria-hidden="true" viewBox="0 0 46 24" className="w-8 -scale-x-100 min-[350px]:w-10">
              <g transform="translate(2 17)"><Sprig /></g>
            </svg>
            <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6437]">
              {letter.date}
            </span>
            <svg aria-hidden="true" viewBox="0 0 46 24" className="w-8 min-[350px]:w-10">
              <g transform="translate(2 17)"><Sprig /></g>
            </svg>
            <button
              type="button"
              aria-label="Cerrar carta"
              onClick={() => dialog.current?.close()}
              className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-full text-[#79474A] hover:bg-[#8B303A]/10 focus-visible:outline-[#8B303A]"
            >
              <X aria-hidden="true" className="h-5 w-5" />
            </button>
          </header>

          <div
            ref={letterBody}
            tabIndex={0}
            className="christmas-letter-body overflow-y-auto overscroll-contain px-5 pb-6 font-serif lining-nums focus-visible:outline-[#C7A670] sm:px-10 sm:pb-8"
          >
            <h2 id="christmas-title" className="text-balance text-center text-3xl font-semibold italic leading-tight text-[#862E39] min-[350px]:text-[2.1rem] sm:text-[2.65rem]">
              {letter.title}
            </h2>
            <div className="mt-5 space-y-3 text-[1.125rem] font-medium leading-[1.4] sm:text-xl sm:leading-[1.45]">
              {letter.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <p className="mx-auto mt-5 max-w-sm text-balance text-center text-2xl font-semibold italic leading-tight text-[#862E39] sm:text-[1.7rem]">
              {letter.closing}
            </p>
            <Heart aria-hidden="true" className="mx-auto mt-4 h-4 w-4 fill-current text-[#862E39]" />
          </div>
        </article>
      </dialog>
    </>
  );
}

import { useEffect, useRef } from "react";
import { ArrowRight, Heart, X } from "lucide-react";
import { LOADING_SCREEN_CONFIG, type CapsuleLetter } from "../data/memoriesData";

const letters = LOADING_SCREEN_CONFIG.letters.filter((letter) => letter.enabled);

type Theme = CapsuleLetter["theme"];

function Decoration({ theme }: { theme: Theme }) {
  if (theme === "midnight") {
    return (
      <g fill="#DBA447">
        <path
          d="M15-9v-7m0 15v6M11-5H3m16 0h8M12-8l-5-5m11 5 5-5M12-2 7 3m11-5 5 5"
          stroke="#DBA447" strokeWidth="1.8" strokeLinecap="round"
        />
        <path d="M15-8l1 2 2 1-2 1-1 2-1-2-2-1 2-1zM34-12l1.5 5L40-5l-4.5 1.5L34 2l-1.5-5.5L28-5l4.5-2z" />
      </g>
    );
  }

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

function Envelope({ theme }: { theme: Theme }) {
  const midnight = theme === "midnight";
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 72"
      className="letter-envelope w-16 shrink-0 drop-shadow-md motion-safe:transition-transform motion-safe:duration-300 motion-safe:group-hover:-translate-y-0.5 motion-safe:group-hover:rotate-6 min-[350px]:w-[4.75rem] sm:w-[5.5rem]"
    >
      <path fill="#F5CE8C" d="M8 8l1.5 5L14 15l-4.5 1.5L8 22l-1.5-5.5L2 15l4.5-2zM85 45l1 4 4 1-4 1-1 4-1-4-4-1 4-1z" />
      <g transform="rotate(-9 45 37)">
        <rect x="13" y="17" width="64" height="43" rx="3" fill="#E9C89B" />
        <path d="M14 59L42 34Q45 31 48 34L76 59Z" fill="#FFF0D5" stroke="#D9B58B" />
        <path d="M14 18L42 43Q45 46 48 43L76 18Z" fill="#FFF8E9" stroke="#DBBE95" />
        <circle cx="45" cy="41" r="9" fill={midnight ? "#253D65" : "#912634"} stroke={midnight ? "#D5A655" : "#CA6552"} />
        <circle cx="45" cy="41" r="6.7" fill="none" stroke={midnight ? "#E4BC77" : "#D66A59"} />
        <Heart x="41" y="37" width="8" height="8" fill="#FFE4AC" stroke="none" />
        <g transform={midnight ? "translate(67 19) scale(.72)" : "translate(67 19) rotate(-12) scale(.72)"}>
          <Decoration theme={theme} />
        </g>
      </g>
    </svg>
  );
}

interface LoadingLettersProps {
  selected: CapsuleLetter | null;
  onSelect: (letter: CapsuleLetter | null) => void;
}

export function LoadingLetters({ selected, onSelect }: LoadingLettersProps) {
  if (!letters.length) return null;
  return (
    <section aria-label="Cartas" className="loading-letters mt-5 grid w-full max-w-[310px] shrink-0 gap-3 sm:max-w-[360px]">
      {letters.map((letter) => (
        <button
          key={letter.id}
          type="button"
          aria-haspopup="dialog"
          onClick={() => onSelect(letter)}
          className={`group flex items-center gap-3 rounded-2xl border border-[#DFB97E]/50 bg-gradient-to-br px-4 py-2 text-left shadow-lg transition-colors hover:border-[#F1CD90] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#F1CD90] sm:gap-4 ${
            letter.theme === "midnight" ? "from-[#304668] to-[#151C35]" : "from-[#712C35] to-[#411922]"
          }`}
        >
          <Envelope theme={letter.theme} />
          <span className="flex flex-col items-start gap-1.5">
            <span className="letter-cover-title font-serif text-xl font-semibold leading-tight text-[#FFF4DE] min-[350px]:text-[1.4rem] sm:text-[1.625rem]">
              {letter.title}
            </span>
            <span className="flex items-center gap-2 text-[10px] font-semibold uppercase tracking-[0.2em] text-[#F2D29C]">
              {LOADING_SCREEN_CONFIG.openLetterText}
              <ArrowRight aria-hidden="true" className="h-4 w-4 motion-safe:transition-transform motion-safe:group-hover:translate-x-1" />
            </span>
          </span>
        </button>
      ))}
      {selected && <LetterDialog letter={selected} onClose={() => onSelect(null)} />}
    </section>
  );
}

function LetterDialog({ letter, onClose }: { letter: CapsuleLetter; onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    if (!dialog.current?.open) dialog.current?.showModal();
  }, []);

  return (
    <dialog
      ref={dialog}
      aria-labelledby="letter-title"
      onClose={onClose}
      onClick={(event) => {
        if (event.target === event.currentTarget) event.currentTarget.close();
      }}
      className={`letter-dialog m-auto max-h-none w-[calc(100%-1.5rem)] max-w-[35rem] select-text overflow-hidden rounded-2xl bg-[#FFF9EE] shadow-2xl backdrop:bg-[#0F0708]/80 backdrop:backdrop-blur-md ${
        letter.theme === "midnight" ? "text-[#253D65]" : "text-[#862E39]"
      }`}
    >
      <article className="relative flex max-h-[calc(100vh-2rem)] flex-col p-2 supports-[height:100dvh]:max-h-[calc(100dvh-2rem)]">
        <div aria-hidden="true" className="pointer-events-none absolute inset-2 rounded-xl border border-[#C7A670]/60" />
        <header className="relative flex shrink-0 items-center justify-center gap-2 pb-2 pt-5 min-[350px]:gap-3">
          <svg aria-hidden="true" viewBox="0 0 46 24" className="w-8 -scale-x-100 min-[350px]:w-10">
            <g transform="translate(2 17)"><Decoration theme={letter.theme} /></g>
          </svg>
          <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#8C6437]">
            {letter.date}
          </span>
          <svg aria-hidden="true" viewBox="0 0 46 24" className="w-8 min-[350px]:w-10">
            <g transform="translate(2 17)"><Decoration theme={letter.theme} /></g>
          </svg>
          <button
            type="button"
            aria-label="Cerrar carta"
            onClick={() => dialog.current?.close()}
            className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center rounded-full hover:bg-paper-ink/5 focus-visible:outline-current"
          >
            <X aria-hidden="true" className="h-5 w-5" />
          </button>
        </header>

        <div
          tabIndex={0}
          className="letter-body overflow-y-auto overscroll-contain px-5 pb-6 font-serif lining-nums focus-visible:outline-[#C7A670] sm:px-10 sm:pb-8"
        >
          <h2 id="letter-title" className="text-balance text-center text-3xl font-semibold italic leading-tight min-[350px]:text-[2.1rem] sm:text-[2.65rem]">
            {letter.title}
          </h2>
          <div className="mt-5 space-y-3 text-[1.125rem] font-medium leading-[1.4] text-paper-ink sm:text-xl sm:leading-[1.45]">
            {letter.paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <p className="mx-auto mt-5 max-w-sm text-balance text-center text-2xl font-semibold italic leading-tight sm:text-[1.7rem]">
            {letter.closing}
          </p>
          <Heart aria-hidden="true" className="mx-auto mt-4 h-4 w-4 fill-current" />
        </div>
      </article>
    </dialog>
  );
}

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Archive, Volume2, VolumeX, Sparkles } from "lucide-react";
import { GALLERY_PHOTOS, LOADING_SCREEN_CONFIG, type CapsuleLetter } from "../data/memoriesData";
import { sendTelegramNotification } from "../utils/telegramNotifier";
import { LoadingLetters } from "./LoadingLetters";

interface LoadingScreenProps {
  isMusicPlaying: boolean;
  onToggleMusic: () => void;
  onOpenArchive: () => void;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({
  isMusicPlaying,
  onToggleMusic,
  onOpenArchive,
}) => {
  const [photoIndex, setPhotoIndex] = useState(0);
  const [phraseIndex, setPhraseIndex] = useState(0);
  const [activeLetter, setActiveLetter] = useState<CapsuleLetter | null>(null);
  const isReading = activeLetter !== null;
  const cfg = LOADING_SCREEN_CONFIG;

  // Rotación automática de fotos
  useEffect(() => {
    if (isReading) return;
    const timer = setInterval(() => {
      setPhotoIndex((prev) => (prev + 1) % GALLERY_PHOTOS.length);
    }, cfg.slideDurationMs);

    return () => clearInterval(timer);
  }, [cfg.slideDurationMs, isReading]);

  // Rotación automática de frases estilo pantalla de carga
  useEffect(() => {
    if (isReading) return;
    const phraseTimer = setInterval(() => {
      setPhraseIndex((prev) => (prev + 1) % cfg.phrases.length);
    }, 6500);

    return () => clearInterval(phraseTimer);
  }, [cfg.phrases.length, isReading]);

  const currentPhoto = GALLERY_PHOTOS[photoIndex];

  const handleOpenArchiveClick = () => {
    sendTelegramNotification(
      "Abrió el Archivo",
      "Tocó el botón discreto desde la Pantalla de Carga para ver los recuerdos"
    );
    onOpenArchive();
  };

  return (
    <div className="loading-screen fixed inset-0 w-full h-full bg-[#181210] text-[#FAF8F5] overflow-x-hidden overflow-y-auto select-none flex flex-col justify-between">
      {/* Fondo ambiental difuminado que respira con los colores de la foto actual */}
      <AnimatePresence mode="wait">
        <motion.div
          key={`bg-${currentPhoto.id}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.28 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.6, ease: "easeInOut" }}
          className="pointer-events-none absolute inset-0 overflow-hidden"
        >
          <img
            src={currentPhoto.imageUrl}
            alt=""
            className="w-full h-full object-cover blur-3xl scale-110"
          />
        </motion.div>
      </AnimatePresence>

      {/* Viñeta cinematográfica oscura */}
      <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#120D0B] via-[#181210]/55 to-[#120D0B]/90" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_25%,rgba(14,10,8,0.85)_100%)]" />

      {/* BARRA SUPERIOR: Etiqueta sutil y botón pequeño discreto al archivo */}
      <header className="relative z-20 w-full px-5 sm:px-8 pt-5 sm:pt-7 flex items-center justify-between gap-3">
        <div className="inline-flex items-center gap-2 text-[10px] sm:text-[11px] uppercase tracking-[0.12em] min-[360px]:tracking-[0.24em] text-[#D4C3B3]/70">
          <span className="w-1.5 h-1.5 shrink-0 rounded-full bg-[#D4C3B3] animate-pulse" />
          <span className="text-balance">{cfg.seasonTag}</span>
        </div>

        <div className="flex items-center gap-2">
          {/* Botón discreto de música */}
          <button
            type="button"
            onClick={onToggleMusic}
            aria-label="Música de fondo"
            className="p-2 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 text-[#D4C3B3]/75 hover:text-[#FAF8F5] transition-all backdrop-blur-md"
          >
            {isMusicPlaying ? (
              <Volume2 className="w-3.5 h-3.5" />
            ) : (
              <VolumeX className="w-3.5 h-3.5" />
            )}
          </button>

          {/* Botón pequeño y discreto por si quiere entrar a la cápsula */}
          <button
            type="button"
            onClick={handleOpenArchiveClick}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/12 border border-white/10 text-[11px] tracking-wider text-[#D4C3B3]/65 hover:text-[#FAF8F5] transition-all backdrop-blur-md"
          >
            <Archive className="w-3 h-3" />
            <span>{cfg.archiveButtonText}</span>
          </button>
        </div>
      </header>

      {/* CENTRO: Carrusel de nuestras imágenes estilo showcase / loading screen */}
      <main className="relative z-10 flex-1 flex flex-col items-center justify-center px-5 py-4">
        <div className="loading-photo relative w-full flex-1 min-h-[180px] max-h-[388px] max-w-[310px] sm:max-h-[450px] sm:max-w-[360px] rounded-2xl overflow-hidden border border-[#D4C3B3]/25 shadow-[0_25px_70px_rgba(0,0,0,0.75)] bg-[#221A17]">
          <AnimatePresence mode="wait">
            <motion.div
              key={currentPhoto.id}
              initial={{ opacity: 0, scale: 1.0 }}
              animate={{ opacity: 1, scale: 1.07 }}
              exit={{ opacity: 0 }}
              transition={{
                opacity: { duration: 1.1, ease: "easeInOut" },
                scale: { duration: cfg.slideDurationMs / 1000 + 0.8, ease: "linear" },
              }}
              className="absolute inset-0 w-full h-full"
            >
              <img
                src={currentPhoto.imageUrl}
                alt={currentPhoto.caption}
                className="w-full h-full object-cover sepia-[0.08]"
              />
              {/* Sombra inferior sutil para leer la fecha/caption */}
              <div className="absolute inset-x-0 bottom-0 h-32 bg-gradient-to-t from-[#120D0B]/90 via-[#120D0B]/60 to-transparent" />
            </motion.div>
          </AnimatePresence>

          {/* Pie sutil dentro de la foto */}
          <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5 z-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={`cap-${currentPhoto.id}`}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.5 }}
              >
                <span className="text-[9px] uppercase tracking-[0.22em] text-[#F2E6D9]/90 block">
                  {currentPhoto.date}
                </span>
                <p className="font-serif italic text-base sm:text-lg text-[#FAF8F5]/95 leading-snug mt-0.5">
                  {currentPhoto.caption}
                </p>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Indicadores minimalistas de las 6 fotos */}
        <div className="loading-dots flex shrink-0 items-center gap-1.5 mt-4">
          {GALLERY_PHOTOS.map((photo, idx) => (
            <button
              key={photo.id}
              type="button"
              onClick={() => setPhotoIndex(idx)}
              aria-label={`Ver recuerdo ${idx + 1}`}
              className={`h-1 rounded-full transition-all duration-500 ${
                idx === photoIndex
                  ? "w-6 bg-[#D4C3B3]"
                  : "w-1.5 bg-[#D4C3B3]/25 hover:bg-[#D4C3B3]/50"
              }`}
            />
          ))}
        </div>

        <LoadingLetters selected={activeLetter} onSelect={setActiveLetter} />
      </main>

      {/* ESQUINA INFERIOR IZQUIERDA: HUD estilo Fortnite ("LOADING..." + barra + frases) */}
      <footer className="relative z-20 w-full px-6 sm:px-10 pb-7 sm:pb-9 pt-2">
        <div className="max-w-lg space-y-3">
          {/* Frase cambiante estilo consejo/tip de pantalla de carga */}
          <div className="min-h-[40px] flex items-end">
            <AnimatePresence mode="wait">
              <motion.p
                key={phraseIndex}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -6 }}
                transition={{ duration: 0.6 }}
                className="text-xs sm:text-sm text-[#D4C3B3]/85 font-serif italic leading-relaxed flex items-start gap-2"
              >
                <Sparkles className="w-3.5 h-3.5 text-[#8C6D53] shrink-0 mt-0.5" />
                <span>“{cfg.phrases[phraseIndex]}”</span>
              </motion.p>
            </AnimatePresence>
          </div>

          {/* Indicador LOADING... + spinner + barra animada abajo a la izquierda */}
          <div className="space-y-2">
            <div className="flex items-center gap-3">
              {/* Ruedita / Spinner estilo gamer minimalista */}
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 1.4, repeat: Infinity, ease: "linear" }}
                className="w-4 h-4 rounded-full border-2 border-[#D4C3B3]/25 border-t-[#FAF8F5]"
              />
              <span className="font-sans text-xs sm:text-sm font-semibold uppercase tracking-[0.32em] text-[#FAF8F5]">
                {cfg.statusLabel}
              </span>
            </div>

            {/* Barra de carga infinita */}
            <div className="w-48 sm:w-64 h-[3px] bg-white/10 rounded-full overflow-hidden relative">
              <motion.div
                className="absolute top-0 bottom-0 w-1/2 bg-gradient-to-r from-transparent via-[#D4C3B3] to-transparent"
                animate={{ x: ["-100%", "220%"] }}
                transition={{
                  duration: 2.1,
                  repeat: Infinity,
                  ease: "easeInOut",
                }}
              />
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};

import React, { useState, useEffect, useRef } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import {
  AUTH_CONFIG,
  MUSIC_CONFIG,
  CINEMA_GIFT_CONFIG,
  LOADING_SCREEN_CONFIG,
} from "./data/memoriesData";
import { LockScreen } from "./components/LockScreen";
import { LoadingScreen } from "./components/LoadingScreen";
import { GiftReveal } from "./components/GiftReveal";
import { FloatingMusicPlayer } from "./components/FloatingMusicPlayer";
import { TimelineSection } from "./components/TimelineSection";
import { PolaroidGallery } from "./components/PolaroidGallery";
import { CountdownSection } from "./components/CountdownSection";
import { ArchivedGiftModal } from "./components/ArchivedGiftModal";
import { FinalRingLetter } from "./components/FinalRingLetter";
import { sendTelegramNotification } from "./utils/telegramNotifier";

export function App() {
  const [isUnlocked, setIsUnlocked] = useState<boolean>(false);
  // Si LOADING_SCREEN_CONFIG.enabled es true, empezamos directo en la pantalla de carga sin pedir login
  const [wantsArchive, setWantsArchive] = useState<boolean>(!LOADING_SCREEN_CONFIG.enabled);
  const [showGift, setShowGift] = useState<boolean>(false);
  const [giftDismissed, setGiftDismissed] = useState<boolean>(false);
  const [isMusicPlaying, setIsMusicPlaying] = useState<boolean>(false);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  // Revisar localStorage al cargar
  useEffect(() => {
    try {
      const saved = localStorage.getItem(AUTH_CONFIG.storageKey);
      if (saved === "true") {
        setIsUnlocked(true);
      }

      if (LOADING_SCREEN_CONFIG.enabled) {
        sendTelegramNotification(
          "Visita a la Pantalla de Carga",
          saved === "true"
            ? "Dispositivo reconocido (sesión guardada)"
            : "Dispositivo sin sesión iniciada"
        );
      } else if (saved === "true") {
        sendTelegramNotification("Visita a la Cápsula", "Usuario ya autenticado previamente");
      } else {
        sendTelegramNotification("Visita a la Pantalla de Bloqueo", "Alguien cargó la página");
      }

      if (CINEMA_GIFT_CONFIG.enabled && saved === "true") {
        setShowGift(true);
      }
    } catch {
      // Ignorar si localStorage está restringido
    }
  }, []);

  // Configurar elemento <audio> para /cancion.mp3
  useEffect(() => {
    const audio = new Audio(MUSIC_CONFIG.audioSrc);
    audio.loop = true;
    audio.volume = MUSIC_CONFIG.defaultVolume;
    audioRef.current = audio;

    return () => {
      audio.pause();
      audioRef.current = null;
    };
  }, []);

  const startMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    audio.volume = MUSIC_CONFIG.defaultVolume;
    audio
      .play()
      .then(() => {
        setIsMusicPlaying(true);
      })
      .catch(() => {
        setIsMusicPlaying(false);
      });
  };

  const pauseMusic = () => {
    const audio = audioRef.current;
    if (audio && !audio.paused) {
      audio.pause();
    }
    setIsMusicPlaying(false);
  };

  const toggleMusic = () => {
    const audio = audioRef.current;
    if (!audio) return;
    if (isMusicPlaying) {
      pauseMusic();
    } else {
      startMusic();
    }
  };

  const handleOpenArchive = () => {
    setWantsArchive(true);
    if (isUnlocked) {
      startMusic();
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleBackToLoading = () => {
    setWantsArchive(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleUnlock = () => {
    try {
      localStorage.setItem(AUTH_CONFIG.storageKey, "true");
    } catch {
      // Ignorar errores de almacenamiento
    }
    setIsUnlocked(true);
    setWantsArchive(true);
    sendTelegramNotification("Cápsula Desbloqueada", "Introdujo usuario y fecha correctamente para entrar al Archivo");

    if (CINEMA_GIFT_CONFIG.enabled) {
      setShowGift(true);
    } else {
      startMusic();
    }
  };

  const handleGiftDismissed = () => {
    setShowGift(false);
    setGiftDismissed(true);
    startMusic();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleLockCapsule = () => {
    try {
      localStorage.removeItem(AUTH_CONFIG.storageKey);
    } catch {
      // Ignorar errores de almacenamiento
    }
    pauseMusic();
    setIsUnlocked(false);
    setWantsArchive(!LOADING_SCREEN_CONFIG.enabled);
    setShowGift(false);
    setGiftDismissed(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const scrollToTimeline = () => {
    const el = document.getElementById("los-11-dias");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  // Lógica de pantallas:
  // 1. Si LOADING_SCREEN_CONFIG.enabled y aún no tocó "Archivo" -> Pantalla de Carga directa (sin login)
  // 2. Si tocó "Archivo" y NO está logueada -> LockScreen
  // 3. Si tocó "Archivo" y SÍ está logueada -> Cápsula (o Gift si estuviera activo)
  const showLoadingScreen = LOADING_SCREEN_CONFIG.enabled && !wantsArchive;
  const showLockScreen = !showLoadingScreen && !isUnlocked;
  const showGiftScreen =
    !showLoadingScreen && isUnlocked && showGift && CINEMA_GIFT_CONFIG.enabled && !giftDismissed;
  const showCapsule = !showLoadingScreen && isUnlocked && !showGiftScreen;

  return (
    <div className="min-h-screen w-full paper-grain text-[#2C221E] relative selection:bg-[#D4C3B3]/50">
      <AnimatePresence mode="wait">
        {showLoadingScreen ? (
          <motion.div
            key="loading-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.7 }}
          >
            <LoadingScreen
              isMusicPlaying={isMusicPlaying}
              onToggleMusic={toggleMusic}
              onOpenArchive={handleOpenArchive}
            />
          </motion.div>
        ) : showLockScreen ? (
          <motion.div
            key="lock-screen-wrapper"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative"
          >
            {LOADING_SCREEN_CONFIG.enabled && (
              <div className="fixed top-4 left-4 z-40">
                <button
                  type="button"
                  onClick={handleBackToLoading}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF8F5]/90 hover:bg-[#FAF8F5] border border-[#E2D9C8] text-xs text-[#7A6A5E] hover:text-[#2C221E] shadow-sm backdrop-blur-md transition-all"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{LOADING_SCREEN_CONFIG.backToLoadingText}</span>
                </button>
              </div>
            )}
            <LockScreen onUnlock={handleUnlock} />
          </motion.div>
        ) : showGiftScreen ? (
          <motion.div
            key="gift-screen"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.8 }}
          >
            <GiftReveal onContinueToCapsule={handleGiftDismissed} />
          </motion.div>
        ) : showCapsule ? (
          <motion.main
            key="capsule-content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.1, ease: "easeInOut" }}
            className="relative"
          >
            {/* Botón flotante arriba a la izquierda para volver a la pantalla de carga */}
            {LOADING_SCREEN_CONFIG.enabled && (
              <div className="fixed top-4 left-4 z-40">
                <button
                  type="button"
                  onClick={handleBackToLoading}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FAF8F5]/90 hover:bg-[#FAF8F5] border border-[#E2D9C8] text-xs text-[#7A6A5E] hover:text-[#2C221E] shadow-sm backdrop-blur-md transition-all"
                >
                  <ArrowLeft className="w-3.5 h-3.5" />
                  <span>{LOADING_SCREEN_CONFIG.backToLoadingText}</span>
                </button>
              </div>
            )}

            {/* Controlador de Música Flotante */}
            <FloatingMusicPlayer
              isPlaying={isMusicPlaying}
              onToggle={toggleMusic}
            />

            {/* Pantalla 1: Nuestra Fecha / Despedida de Diciembre */}
            <CountdownSection onContinue={scrollToTimeline} />

            {/* Divisor sutil */}
            <div className="max-w-xs mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#E2D9C8] to-transparent" />

            {/* Pantalla 2: Los 11 Días (Línea de Tiempo de Videos 9:16) */}
            <TimelineSection onVideoPlay={pauseMusic} />

            {/* Divisor sutil */}
            <div className="max-w-xs mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#E2D9C8] to-transparent" />

            {/* Pantalla 3: Micro-Galería Interactiva Polaroid */}
            <PolaroidGallery />

            {/* Divisor sutil */}
            <div className="max-w-xs mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#E2D9C8] to-transparent" />

            {/* Cofre de Detalles / Regalos Archivados */}
            <ArchivedGiftModal />

            {/* Divisor sutil */}
            <div className="max-w-xs mx-auto h-[1px] bg-gradient-to-r from-transparent via-[#E2D9C8] to-transparent" />

            {/* Pantalla 4: El Cierre y El Anillo (Epílogo + Generador QR) */}
            <FinalRingLetter onLockCapsule={handleLockCapsule} />
          </motion.main>
        ) : null}
      </AnimatePresence>
    </div>
  );
}

export default App;

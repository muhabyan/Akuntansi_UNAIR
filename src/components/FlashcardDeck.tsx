// =============================================================
// src/components/FlashcardDeck.tsx
// UI/UX Batch 7 — Gacha-style carousel flashcard.
// Konsep mengikuti referensi pengguna: kartu tengah, flip 3D,
// tombol acak/spin, navigasi kiri-kanan, dan keyboard shortcut.
// Isi akademik tetap berasal dari data flashcard.
// =============================================================
import { useCallback, useEffect, useId, useMemo, useRef, useState } from 'react';
import { CheckCircle2, ChevronLeft, ChevronRight, Dices, Eye, Layers3, RotateCcw, SkipForward, Star, CalendarClock, Brain, Frown, Smile, ThumbsUp } from 'lucide-react';
import { calculateNextReview, type SRSData, type SRSGrade } from '../lib/srsAlgo';
import type { StudyCard } from '../types';
import { buildFlashcardSpinSequence, pickRandomFlashcardTarget } from './flashcardRandom';
import {
  getFlashcardAccessibleLabel,
  getFlashcardAnnouncement,
  getFlashcardFlipInstruction,
  getNextFlashcardFlipState,
  isFlashcardInteractiveTarget,
} from './flashcardAccessibility';
import { createFlashcardTimerRegistry } from './flashcardTimers';

interface FlashcardDeckProps {
  courseCode?: string;
  cards: StudyCard[];
  variant?: 'default' | 'akbi' | 'semester';
}

export function shouldUseAkbiReducedMotion(
  isAkbiWorkspace: boolean,
  prefersReducedMotion: boolean,
): boolean {
  return isAkbiWorkspace && prefersReducedMotion;
}

export default function FlashcardDeck({ cards, courseCode, variant = 'default' }: FlashcardDeckProps) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [flippedCards, setFlippedCards] = useState<Record<number, boolean>>({});
  const [isSpinning, setIsSpinning] = useState(false);
  const [studySeed, setStudySeed] = useState(0);
  const [liveAnnouncement, setLiveAnnouncement] = useState('');
  const [srsCards, setSrsCards] = useState<Record<string, SRSData>>(() => {
    if (!courseCode) return {};
    try {
      const stored = localStorage.getItem(`flashcard-srs-${courseCode}`);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });
  const [starredCards, setStarredCards] = useState<Record<string, boolean>>(() => {
    if (!courseCode) return {};
    try {
      const stored = localStorage.getItem(`flashcard-stars-${courseCode}`);
      return stored ? JSON.parse(stored) : {};
    } catch {
      return {};
    }
  });
  const isAkbiWorkspace = variant === 'akbi';
  const isSemesterWorkspace = variant === 'semester';
  const [seenCards, setSeenCards] = useState<Record<number, boolean>>(() => (isAkbiWorkspace && cards.length > 0 ? { 0: true } : ({} as Record<number, boolean>)));
  const [masteredCards, setMasteredCards] = useState<Record<number, boolean>>({});
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(() => (
    isAkbiWorkspace
    && typeof window !== 'undefined'
    && typeof window.matchMedia === 'function'
    && window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ));
  const instructionId = useId();
  const spinTimerRegistryRef = useRef<ReturnType<typeof createFlashcardTimerRegistry> | null>(null);

  if (!spinTimerRegistryRef.current) {
    spinTimerRegistryRef.current = createFlashcardTimerRegistry((timeoutId) => window.clearTimeout(timeoutId));
  }

  const totalCards = cards.length;

  const visibleRange = useMemo(() => {
    if (totalCards <= 5) return 2;
    return 3;
  }, [totalCards]);

  const openedCount = useMemo(
    () => Object.values(flippedCards).filter(Boolean).length,
    [flippedCards],
  );
  const seenCount = useMemo(() => Object.values(seenCards).filter(Boolean).length, [seenCards]);
  const masteredCount = useMemo(() => Object.values(masteredCards).filter(Boolean).length, [masteredCards]);
  const masteryPercent = totalCards > 0 ? Math.round((masteredCount / totalCards) * 100) : 0;

  const currentCard = cards[activeIndex];
  const currentMastered = Boolean(masteredCards[activeIndex]);
  const nextUnmasteredIndex = useMemo(() => {
    if (!isAkbiWorkspace || totalCards <= 1) return undefined;
    return Array.from({ length: totalCards - 1 }, (_, offset) => (activeIndex + offset + 1) % totalCards)
      .find((index) => !masteredCards[index]);
  }, [activeIndex, isAkbiWorkspace, masteredCards, totalCards]);
  const nextUnmasteredLabel = nextUnmasteredIndex !== undefined
    ? 'Berikutnya belum dikuasai'
    : (currentMastered ? 'Semua konsep dikuasai' : 'Konsep ini satu-satunya tersisa');

  const handleSRSGrade = useCallback((grade: SRSGrade) => {
    if (!currentCard || !currentCard.id || !courseCode || isSpinning) return;
    
    setSrsCards((prev) => {
      const currentData = prev[currentCard.id!];
      const newData = calculateNextReview(grade, currentData);
      const next = { ...prev, [currentCard.id!]: newData };
      
      try {
        localStorage.setItem(`flashcard-srs-${courseCode}`, JSON.stringify(next));
      } catch {
        // Storage can be disabled; keep the in-memory SRS state usable.
      }
      
      return next;
    });

    const labels = { 1: 'Lupa', 2: 'Sulit', 3: 'Baik', 4: 'Mudah' };
    setLiveAnnouncement(`Kartu ditandai: ${labels[grade as keyof typeof labels]}. Akan diulang sesuai jadwal SRS.`);
    
    setTimeout(() => {
      const nextIndex = (activeIndex + 1) % totalCards;
      setActiveIndex(nextIndex);
    }, 400);
  }, [activeIndex, courseCode, currentCard, isSpinning, totalCards]);

  const markSeen = useCallback((index: number) => {
    if (!isAkbiWorkspace) return;
    setSeenCards((previous) => (previous[index] ? previous : { ...previous, [index]: true }));
  }, [isAkbiWorkspace]);

  const handlePrev = useCallback(() => {
    if (isSpinning || totalCards === 0) return;
    const nextIndex = (activeIndex - 1 + totalCards) % totalCards;
    setActiveIndex(nextIndex);
    markSeen(nextIndex);
    setLiveAnnouncement(getFlashcardAnnouncement(
      cards[nextIndex],
      nextIndex,
      totalCards,
      Boolean(flippedCards[nextIndex]),
      'Berpindah ke kartu sebelumnya.',
    ));
  }, [activeIndex, cards, flippedCards, isSpinning, markSeen, totalCards]);

  const handleNext = useCallback(() => {
    if (isSpinning || totalCards === 0) return;
    const nextIndex = (activeIndex + 1) % totalCards;
    setActiveIndex(nextIndex);
    markSeen(nextIndex);
    setLiveAnnouncement(getFlashcardAnnouncement(
      cards[nextIndex],
      nextIndex,
      totalCards,
      Boolean(flippedCards[nextIndex]),
      'Berpindah ke kartu berikutnya.',
    ));
  }, [activeIndex, cards, flippedCards, isSpinning, markSeen, totalCards]);

  const toggleFlip = useCallback((index: number) => {
    if (isSpinning || index !== activeIndex) return;
    const nextFlipped = getNextFlashcardFlipState(Boolean(flippedCards[index]));
    setFlippedCards((prev) => ({ ...prev, [index]: nextFlipped }));
    setLiveAnnouncement(getFlashcardAnnouncement(
      cards[index],
      index,
      totalCards,
      nextFlipped,
      nextFlipped ? 'Jawaban dibuka.' : 'Kembali ke pertanyaan.',
    ));
  }, [activeIndex, cards, flippedCards, isSpinning, totalCards]);

  const closeAll = useCallback(() => {
    if (isSpinning) return;
    setFlippedCards({});
    if (currentCard) {
      setLiveAnnouncement(getFlashcardAnnouncement(
        currentCard,
        activeIndex,
        totalCards,
        false,
        'Semua jawaban ditutup.',
      ));
    }
  }, [activeIndex, currentCard, isSpinning, totalCards]);

  const clearSpinTimers = useCallback(() => {
    spinTimerRegistryRef.current?.clear();
  }, []);

  const spinCards = useCallback(() => {
    if (isSpinning || totalCards === 0) return;

    clearSpinTimers();
    setFlippedCards({});

    const targetIndex = pickRandomFlashcardTarget(totalCards);

    if (shouldUseAkbiReducedMotion(isAkbiWorkspace, prefersReducedMotion)) {
      if (prefersReducedMotion) {
        setActiveIndex(targetIndex);
        setStudySeed((seed) => seed + 1);
        markSeen(targetIndex);
        setLiveAnnouncement(getFlashcardAnnouncement(
          cards[targetIndex],
          targetIndex,
          totalCards,
          false,
          'Kartu acak dipilih tanpa animasi.',
        ));
        return;
      }
    }

    setIsSpinning(true);
    setLiveAnnouncement('Mengacak kartu.');

    const sequence = buildFlashcardSpinSequence(activeIndex, targetIndex, totalCards);
    let elapsed = 0;

    sequence.forEach((nextIndex, step) => {
      const progress = (step + 1) / sequence.length;
      elapsed += 34 + Math.round(52 * (progress ** 2));

      const timeoutId = window.setTimeout(() => {
        setActiveIndex(nextIndex);

        if (step === sequence.length - 1) {
          spinTimerRegistryRef.current?.clear();
          setStudySeed((seed) => seed + 1);
          markSeen(targetIndex);
          setIsSpinning(false);
          setLiveAnnouncement(getFlashcardAnnouncement(
            cards[targetIndex],
            targetIndex,
            totalCards,
            false,
            'Pengacakan selesai.',
          ));
        }
      }, elapsed);

      spinTimerRegistryRef.current?.add(timeoutId);
    });
  }, [activeIndex, cards, clearSpinTimers, isAkbiWorkspace, isSpinning, markSeen, prefersReducedMotion, totalCards]);


  const toggleMastered = useCallback(() => {
    if (!isAkbiWorkspace || isSpinning || !currentCard) return;
    const nextMastered = !currentMastered;
    setMasteredCards((previous) => ({ ...previous, [activeIndex]: nextMastered }));
    setLiveAnnouncement(getFlashcardAnnouncement(
      currentCard,
      activeIndex,
      totalCards,
      Boolean(flippedCards[activeIndex]),
      nextMastered ? 'Konsep ditandai dikuasai.' : 'Tanda penguasaan dibatalkan.',
    ));
  }, [activeIndex, currentCard, currentMastered, flippedCards, isAkbiWorkspace, isSpinning, totalCards]);

  const toggleStar = useCallback((e: React.MouseEvent, id?: string) => {
    e.stopPropagation();
    if (!id || !courseCode) return;
    setStarredCards((prev) => {
      const next = { ...prev };
      if (next[id]) {
        delete next[id];
      } else {
        next[id] = true;
      }
      try {
        localStorage.setItem(`flashcard-stars-${courseCode}`, JSON.stringify(next));
      } catch {
        /* localStorage quota / disabled - abaikan */
      }
      return next;
    });
  }, [courseCode]);

  const goToNextUnmastered = useCallback(() => {
    if (!isAkbiWorkspace || isSpinning || totalCards === 0) return;
    if (nextUnmasteredIndex === undefined) {
      setLiveAnnouncement(currentMastered
        ? 'Semua konsep pada sesi ini sudah ditandai dikuasai.'
        : 'Kartu aktif adalah satu-satunya konsep yang belum dikuasai.');
      return;
    }
    setActiveIndex(nextUnmasteredIndex);
    markSeen(nextUnmasteredIndex);
    setLiveAnnouncement(getFlashcardAnnouncement(
      cards[nextUnmasteredIndex],
      nextUnmasteredIndex,
      totalCards,
      Boolean(flippedCards[nextUnmasteredIndex]),
      'Berpindah ke konsep berikutnya yang belum dikuasai.',
    ));
  }, [cards, currentMastered, flippedCards, isAkbiWorkspace, isSpinning, markSeen, nextUnmasteredIndex, totalCards]);

  const resetStudySession = useCallback(() => {
    if (!isAkbiWorkspace || isSpinning) return;
    clearSpinTimers();
    setActiveIndex(0);
    setFlippedCards({});
    setMasteredCards({});
    setSeenCards(totalCards > 0 ? { 0: true } : ({} as Record<number, boolean>));
    setStudySeed((seed) => seed + 1);
    setLiveAnnouncement('Sesi penguasaan direset ke kartu pertama.');
  }, [clearSpinTimers, isAkbiWorkspace, isSpinning, totalCards]);

  useEffect(() => () => clearSpinTimers(), [clearSpinTimers]);

  useEffect(() => {
    if (!isAkbiWorkspace) {
      setPrefersReducedMotion(false);
      return undefined;
    }
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') return undefined;
    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const syncPreference = () => setPrefersReducedMotion(mediaQuery.matches);
    syncPreference();
    mediaQuery.addEventListener?.('change', syncPreference);
    return () => mediaQuery.removeEventListener?.('change', syncPreference);
  }, [isAkbiWorkspace]);

  const touchStartRef = useRef<number | null>(null);
  const touchEndRef = useRef<number | null>(null);

  const handleTouchStart = useCallback((e: React.TouchEvent) => {
    touchStartRef.current = e.targetTouches[0].clientX;
    touchEndRef.current = null;
  }, []);

  const handleTouchMove = useCallback((e: React.TouchEvent) => {
    touchEndRef.current = e.targetTouches[0].clientX;
  }, []);

  const handleTouchEnd = useCallback(() => {
    if (touchStartRef.current === null || touchEndRef.current === null) return;
    const distance = touchStartRef.current - touchEndRef.current;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) handleNext();
    else if (distance < -minSwipeDistance) handlePrev();
    touchStartRef.current = null;
    touchEndRef.current = null;
  }, [handleNext, handlePrev]);

  useEffect(() => {
    const handleKeyDown = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement;
      const isInput = target.tagName === 'INPUT' || target.tagName === 'TEXTAREA' || target.tagName === 'SELECT' || target.isContentEditable;
      if (isInput) return;

      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        handlePrev();
      }
      if (event.key === 'ArrowRight') {
        event.preventDefault();
        handleNext();
      }
      if ((event.key === 'Enter' || event.key === ' ') && !isFlashcardInteractiveTarget(event.target)) {
        event.preventDefault();
        toggleFlip(activeIndex);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [activeIndex, handleNext, handlePrev, toggleFlip]);

  if (totalCards === 0) return null;

  return (
    <div className={`animate-fade-in-up space-y-6${isAkbiWorkspace ? ' akbi-flashcard-deck' : ''}`} aria-busy={isSpinning} data-flashcard-variant={variant}>
      <p id={instructionId} className="sr-only">
        Kartu tengah dapat dibalik. Gunakan tombol sebelumnya atau berikutnya untuk berpindah, lalu aktifkan kartu untuk membuka atau menutup jawaban.
      </p>
      <div className="sr-only" role="status" aria-live="polite" aria-atomic="true">
        {liveAnnouncement}
      </div>
      {!isSemesterWorkspace && <section className="learning-surface overflow-hidden">
        <div className="relative isolate overflow-hidden bg-calm-aurora px-5 py-5 md:px-6 md:py-6">

          <div className="relative flex flex-wrap items-start justify-between gap-5">
            <div className="max-w-3xl">
              <div className="eyebrow mb-2">Pengingat Konsep</div>
              <h3 className="flex items-center gap-3 font-display text-2xl font-bold text-ink md:text-3xl">
                <span className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-accent/30 bg-accent/10 text-accent">
                  <Layers3 size={22} />
                </span>
                {isAkbiWorkspace ? 'Flashcard AKBI' : 'Flashcard Materi'}
              </h3>
              <p className="mt-3 max-w-2xl text-sm leading-7 text-secondary">
                {isAkbiWorkspace
                  ? 'Gunakan satu kartu sebagai satu unit latihan. Jawab dari ingatan, periksa penjelasan, lalu tandai konsep yang sudah dikuasai sebelum beralih.'
                  : 'Pilih kartu tengah dan balik untuk melihat jawaban. Gunakan tombol acak atau panah untuk beralih ke konsep lain.'}
              </p>
            </div>

            <div className="grid min-w-[230px] gap-2 rounded-lg border border-line bg-surface p-4 text-sm">
              <div className="flex justify-between gap-8"><span className="text-muted">Total kartu</span><span className="font-bold text-ink">{totalCards}</span></div>
              <div className="flex justify-between gap-8"><span className="text-muted">{isAkbiWorkspace ? 'Sudah dilihat' : 'Kartu aktif'}</span><span className="font-bold text-accent">{isAkbiWorkspace ? seenCount : activeIndex + 1}</span></div>
              <div className="flex justify-between gap-8"><span className="text-muted">{isAkbiWorkspace ? 'Dikuasai' : 'Terbuka'}</span><span className="font-bold text-ink">{isAkbiWorkspace ? masteredCount : openedCount}</span></div>
            </div>
          </div>
          {isAkbiWorkspace && (
            <div className="relative mt-5 rounded-lg border border-line bg-elevated p-3.5">
              <div className="mb-2 flex items-center justify-between gap-3 text-xs font-bold text-secondary">
                <span>Penguasaan sesi</span>
                <span className="text-gold">{masteredCount}/{totalCards} · {masteryPercent}%</span>
              </div>
              <div className="akbi-flashcard-session-bar" aria-hidden="true"><span style={{ width: `${masteryPercent}%` }} /></div>
            </div>
          )}
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-navy-500/65 p-4 md:px-5">
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={closeAll}
              disabled={isSpinning}
              className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-bold text-secondary transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
            >
              <RotateCcw size={15} /> Tutup semua
            </button>
            {isAkbiWorkspace && (
              <button
                onClick={resetStudySession}
                disabled={isSpinning}
                className="inline-flex items-center gap-2 rounded-lg border border-line bg-surface px-3.5 py-2 text-sm font-bold text-secondary transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
              >
                <RotateCcw size={15} /> Reset sesi
              </button>
            )}
            <button
              onClick={spinCards}
              disabled={isSpinning}
              className="inline-flex items-center gap-2 rounded-lg bg-gray-900 px-4 py-2 text-sm font-bold text-white transition-colors hover:bg-gray-800 disabled:cursor-not-allowed disabled:opacity-60"
            >
              <Dices size={17} className={isSpinning ? 'animate-spin' : ''} /> {isSpinning ? 'Mengacak...' : 'Acak kartu'}
            </button>
          </div>
        </div>
      </section>}

      {isSemesterWorkspace && currentCard ? (
        <section className="practice-flashcard" aria-label="Kartu belajar" onTouchStart={handleTouchStart} onTouchMove={handleTouchMove} onTouchEnd={handleTouchEnd}>
          <div className="practice-flashcard-tools">
            <span>Kartu {activeIndex + 1} dari {totalCards}</span>
            <div>
              <button type="button" disabled={isSpinning || totalCards < 2} onClick={spinCards} aria-label="Acak kartu" title="Acak kartu"><Dices size={18} /></button>
              {currentCard.id && <button type="button" aria-label="Tandai kartu sulit" title="Tandai kartu sulit" aria-pressed={Boolean(starredCards[currentCard.id])} onClick={event => toggleStar(event, currentCard.id)}><Star size={18} fill={starredCards[currentCard.id] ? 'currentColor' : 'none'} /></button>}
            </div>
          </div>
          <div className="practice-flashcard-body">
            <h4>{currentCard.front}</h4>
            <p id={`${instructionId}-semester-answer`} className="practice-flashcard-answer" hidden={!flippedCards[activeIndex]}>{currentCard.back}</p>
          </div>
          <div className="practice-flashcard-controls">
            <button type="button" onClick={handlePrev} disabled={isSpinning || totalCards < 2} aria-label="Kartu sebelumnya"><ChevronLeft size={22} /></button>
            <button type="button" className="practice-primary" disabled={isSpinning} onClick={() => toggleFlip(activeIndex)} aria-expanded={Boolean(flippedCards[activeIndex])} aria-controls={`${instructionId}-semester-answer`}>
              {flippedCards[activeIndex] ? 'Tutup jawaban' : 'Buka jawaban'}
            </button>
            <button type="button" onClick={handleNext} disabled={isSpinning || totalCards < 2} aria-label="Kartu berikutnya"><ChevronRight size={22} /></button>
          </div>
        </section>
      ) : <section
        className="flashcard-gacha-stage relative isolate overflow-hidden rounded-[2rem] border border-line bg-elevated px-2 py-8 shadow-sm md:px-6 md:py-10"
        onTouchStart={handleTouchStart}
        onTouchMove={handleTouchMove}
        onTouchEnd={handleTouchEnd}
      >
        <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-24 bg-elevated" />

        <div className="relative mx-auto h-[430px] w-full max-w-6xl perspective-1000 md:h-[470px]">
          {cards.map((card, index) => {
            let offset = (index - activeIndex) % totalCards;
            const half = Math.floor(totalCards / 2);

            if (offset < -half) offset += totalCards;
            if (offset > half) offset -= totalCards;

            const isCenter = offset === 0;
            const isVisible = Math.abs(offset) <= visibleRange;
            if (!isVisible) return null;

            const translateX = offset * 250;
            const scale = 1;
            const zIndex = 80 - Math.abs(offset);
            const opacity = isCenter ? 1 : 0.78;
            const rotateY = 0;
            const isFlipped = !!flippedCards[index];

            if (!isCenter) return (
              <div
                key={`${studySeed}-${index}-${card.front}`}
                aria-hidden="true"
                className="flashcard-gacha-card-shell pointer-events-none absolute left-1/2 top-1/2 hidden h-[300px] w-[210px] origin-center rounded-[1.3rem] border-2 border-line-strong bg-surface p-5 text-muted shadow-sm transition-[transform,opacity] duration-200 motion-reduce:transition-none sm:block"
                style={{
                  transform: `translate(-50%, -50%) translateX(${offset * 300}px)`,
                  zIndex,
                  opacity,
                }}
              >
                <div className={`flex h-full flex-col gap-5 overflow-hidden ${offset < 0 ? 'items-start text-left' : 'items-end text-right'}`}>
                  <span className="rounded-full border border-line-strong bg-elevated px-3 py-1 text-xs font-bold">#{index + 1}</span>
                  <p className="line-clamp-2 max-w-[160px] text-sm font-semibold leading-snug">{card.front}</p>
                </div>
              </div>
            );

            return (
              <div
                key={`${studySeed}-${index}-${card.front}`}
                aria-hidden={!isCenter}
                onClick={() => { if (isCenter && !isSpinning) toggleFlip(index); }}
                className="flashcard-gacha-card-shell absolute left-1/2 top-1/2 h-[385px] w-[290px] origin-center transition-all duration-200 ease-out md:h-[420px] md:w-[330px]"
                style={{
                  transform: `translate(-50%, -50%) translateX(${translateX}px) scale(${scale}) rotateY(${rotateY}deg)`,
                  zIndex,
                  opacity,
                }}
              >
                <div
                  role="button"
                  onClick={() => toggleFlip(index)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      toggleFlip(index);
                    }
                  }}
                  tabIndex={isCenter && !isSpinning ? 0 : -1}
                  aria-pressed={isFlipped}
                  aria-describedby={`${instructionId} ${instructionId}-${index}`}
                  className={`flashcard-gacha-card group relative h-full w-full cursor-pointer transform-style-3d rounded-[1.7rem] text-left transition-transform duration-200 ease-in-out focus:outline-none ${isFlipped ? 'rotate-y-180' : ''}`}
                  aria-label={getFlashcardAccessibleLabel(card, index, totalCards, isFlipped)}
                >
                  <span id={`${instructionId}-${index}`} className="sr-only">
                    {getFlashcardFlipInstruction(isFlipped)}
                  </span>
                  <div aria-hidden={isFlipped} className="absolute inset-0 backface-hidden overflow-hidden rounded-[1.7rem] border border-line bg-surface p-6 shadow-sm">
                    <div className="absolute inset-x-0 top-0 h-1.5 bg-accent" />
                    <div className="relative flex h-full flex-col">
                      <div className="mb-5 flex items-center gap-2">
                        <span className="shrink-0 rounded-full border border-gold/30 bg-gold/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-gold">Pertanyaan</span>
                        <span className="shrink-0 rounded-full border border-line bg-elevated px-2.5 py-1 text-xs font-black text-muted">#{index + 1}</span>
                        {courseCode && card.id && (
                            <button
                              type="button"
                              onClick={(e) => toggleStar(e, card.id)}
                              className={`ml-auto shrink-0 rounded-full p-1.5 transition-colors ${
                                starredCards[card.id]
                                  ? 'text-gold bg-gold/10 hover:bg-gold/20'
                                  : 'text-slate-400 hover:text-gold hover:bg-gold/10'
                              }`}
                              title="Tandai kartu sulit"
                            >
                              <Star size={16} fill={starredCards[card.id] ? 'currentColor' : 'none'} />
                            </button>
                        )}
                      </div>

                      <div className="flex flex-1 items-center justify-center text-center">
                        <h4 className="text-balance font-display text-2xl font-black leading-tight text-[rgb(var(--color-text-title))] md:text-[1.7rem] md:leading-tight">
                          {card.front}
                        </h4>
                      </div>

                      <div className="mt-5 flex items-center justify-center gap-2 rounded-2xl border border-line bg-elevated px-3 py-2 text-xs font-bold text-muted">
                        <Eye size={14} className="text-gold" /> {isCenter ? 'Klik untuk membuka jawaban' : 'Geser ke tengah untuk membuka'}
                      </div>
                    </div>
                  </div>

                  <div aria-hidden={!isFlipped} className="absolute inset-0 rotate-y-180 backface-hidden overflow-x-hidden overflow-y-auto overscroll-contain rounded-[1.7rem] border border-accent/40 bg-elevated p-6 text-ink shadow-sm">
                    <div className="absolute inset-x-0 top-0 h-1.5 bg-accent" />
                    <div className="relative flex min-h-full flex-col">
                      <div className="mb-5 flex items-center gap-2">
                        <span className="shrink-0 rounded-full border border-accent/30 bg-accent/10 px-3 py-1 text-[10px] font-black uppercase tracking-[0.18em] text-accent">Jawaban</span>
                        <span className="shrink-0 rounded-full border border-line bg-surface px-2.5 py-1 text-xs font-bold text-secondary">#{index + 1}</span>
                        {courseCode && card.id && (
                            <button
                              type="button"
                              onClick={(e) => toggleStar(e, card.id)}
                              className={`ml-auto shrink-0 rounded-full p-1.5 transition-colors ${
                                starredCards[card.id]
                                  ? 'text-gold bg-gold/10 hover:bg-gold/20'
                                  : 'text-slate-400 hover:text-gold hover:bg-gold/10'
                              }`}
                              title="Tandai kartu sulit"
                            >
                              <Star size={16} fill={starredCards[card.id] ? 'currentColor' : 'none'} />
                            </button>
                        )}
                      </div>

                      <div className="flex flex-1 items-center justify-center text-center">
                        <p className="text-pretty text-base font-semibold leading-8 text-ink md:text-lg">
                          {card.back}
                        </p>
                      </div>

                      <div className="mt-5 rounded-2xl border border-line bg-surface px-3 py-2 text-center text-xs font-bold text-secondary">
                        Klik lagi untuk kembali ke pertanyaan
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        <div className="relative z-20 mt-8 flex flex-wrap items-center justify-center gap-5">
          <button
            onClick={handlePrev}
            disabled={isSpinning}
            className="inline-flex h-13 w-13 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-sm transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Kartu sebelumnya"
          >
            <ChevronLeft size={26} />
          </button>

          <div className="min-w-[190px] rounded-2xl border border-line bg-surface px-5 py-3 text-center shadow-sm">
            <div className="text-[11px] font-black uppercase tracking-[0.18em] text-[rgb(var(--color-text-muted))]">Kartu aktif</div>
            <div className="mt-1 font-display text-xl font-black text-[rgb(var(--color-text-title))]">{activeIndex + 1} / {totalCards}</div>
          </div>

          <button
            onClick={handleNext}
            disabled={isSpinning}
            className="inline-flex h-13 w-13 items-center justify-center rounded-full border border-line bg-surface text-ink shadow-sm transition-colors hover:border-accent hover:text-accent disabled:cursor-not-allowed disabled:opacity-50"
            aria-label="Kartu berikutnya"
          >
            <ChevronRight size={26} />
          </button>
        </div>
      </section>}

      {currentCard && (!isSemesterWorkspace || flippedCards[activeIndex]) && (
        <section className="learning-card rounded-[1.5rem] p-4 md:p-5">
          {isAkbiWorkspace ? (
            <div className="akbi-flashcard-mastery">
              <div className="akbi-flashcard-mastery__copy">
                <div className="eyebrow mb-2">Kartu Aktif · #{activeIndex + 1}</div>
                <h4 className="font-display text-xl font-black text-[rgb(var(--color-text-title))]">{currentCard.front}</h4>
                <p>Tandai dikuasai hanya setelah jawaban dapat dijelaskan kembali tanpa melihat sisi belakang kartu.</p>
              </div>
              <div className="akbi-flashcard-mastery__actions">
                <button type="button" onClick={() => toggleFlip(activeIndex)} disabled={isSpinning}>
                  {flippedCards[activeIndex] ? 'Tutup jawaban' : 'Buka jawaban'}
                </button>
                <button type="button" onClick={toggleMastered} disabled={isSpinning} aria-pressed={currentMastered}>
                  <CheckCircle2 size={15} className="mr-1 inline" /> {currentMastered ? 'Sudah dikuasai' : 'Tandai dikuasai'}
                </button>
                <button type="button" onClick={goToNextUnmastered} disabled={isSpinning || nextUnmasteredIndex === undefined}>
                  <SkipForward size={15} className="mr-1 inline" /> {nextUnmasteredLabel}
                </button>
              </div>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              <div className="flex items-start justify-between gap-4">
                <div className="w-full">
                  <div className="eyebrow mb-2 flex items-center gap-2">
                    <CalendarClock size={14} /> 
                    {currentCard.id && srsCards[currentCard.id] ? 
                      `Review Berikutnya: ${new Date(srsCards[currentCard.id].nextReviewDate).toLocaleDateString()}` : 
                      'Kartu Baru (Belum Direview)'}
                  </div>
                  {!isSemesterWorkspace && <h4 className="font-display text-lg font-bold text-[rgb(var(--color-text-title))]">{currentCard.front}</h4>}
                </div>
              </div>

              {flippedCards[activeIndex] ? (
                <div className="mt-4 pt-4 border-t border-[rgb(var(--color-border)/0.5)]">
                  <p className="text-sm text-[rgb(var(--color-text-muted))] mb-3 font-semibold text-center">Seberapa sulit Anda mengingat jawaban ini?</p>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    <button onClick={() => handleSRSGrade(1)} className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-red-200 bg-red-50 text-red-700 hover:bg-red-100 dark:bg-red-900/20 dark:border-red-800 dark:text-red-400 transition-colors">
                      <Frown size={20} />
                      <span className="text-xs font-bold uppercase tracking-wider">Lupa</span>
                      <span className="text-[10px] opacity-70">&lt; 1 Menit</span>
                    </button>
                    <button onClick={() => handleSRSGrade(2)} className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-orange-200 bg-orange-50 text-orange-700 hover:bg-orange-100 dark:bg-orange-900/20 dark:border-orange-800 dark:text-orange-400 transition-colors">
                      <Brain size={20} />
                      <span className="text-xs font-bold uppercase tracking-wider">Sulit</span>
                      <span className="text-[10px] opacity-70">10 Menit</span>
                    </button>
                    <button onClick={() => handleSRSGrade(3)} className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100 dark:bg-emerald-900/20 dark:border-emerald-800 dark:text-emerald-400 transition-colors">
                      <Smile size={20} />
                      <span className="text-xs font-bold uppercase tracking-wider">Baik</span>
                      <span className="text-[10px] opacity-70">1 Hari</span>
                    </button>
                    <button onClick={() => handleSRSGrade(4)} className="flex flex-col items-center gap-1.5 p-3 rounded-xl border border-blue-200 bg-blue-50 text-blue-700 hover:bg-blue-100 dark:bg-blue-900/20 dark:border-blue-800 dark:text-blue-400 transition-colors">
                      <ThumbsUp size={20} />
                      <span className="text-xs font-bold uppercase tracking-wider">Mudah</span>
                      <span className="text-[10px] opacity-70">4 Hari</span>
                    </button>
                  </div>
                </div>
              ) : (
                <button
                  onClick={() => toggleFlip(activeIndex)}
                  disabled={isSpinning}
                  className="w-full mt-4 rounded-xl bg-blue-600 text-white font-bold py-3 hover:bg-blue-700 transition shadow-sm disabled:opacity-50"
                >
                  Tampilkan Jawaban & Evaluasi
                </button>
              )}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

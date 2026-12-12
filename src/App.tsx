// =============================================================
// src/App.tsx — Root: routing (home / semester / detail MK / baca)
// View berat di-lazy-load agar bundle awal ringan (code-splitting).
// =============================================================
import { lazy, Suspense, useState, useEffect, useCallback, useLayoutEffect, useRef } from 'react';
import { ArrowLeft, ArrowUp, ArrowUpRight, ChevronRight, Moon, Sun } from 'lucide-react';
import Navbar from './components/Navbar';
import HomeView from './components/HomeView';
import SemesterView from './components/SemesterView';
import { SEMESTERS, ALL_COURSES } from './data/courseData';
import { canonicalCourseCode, canonicalCoursePath } from './lib/legacyCourseCodes';
import { readingMeeting, readingPath } from './lib/readingLocation';
import { isStudioCourseContext, keepStudioCourseContext } from './components/studio/studio-course-link';
import './components/studio/studio-course.css';
import type { Course, CourseTabId, ViewId } from './types';
import HomeEntrance, { shouldShowEntrance } from './components/HomeEntrance';
import HomeFooter from './components/HomeFooter';
import { HomeWordmark } from './components/brand/HomeWordmarks';
import './styles/home-identity.css';
import './styles/home-reels.css';
import './styles/home-navigation.css';
import './styles/akuntansihub-v6.css';
import './styles/study-workspace.css';
import './styles/study-navigation.css';
import './styles/account-access.css';
import { useHomeAddress } from './hooks/useHomeAddress';
import AccountPage from './components/AuthModal';
import PomodoroTimer from './components/PomodoroTimer';
import OnboardingTour from './components/OnboardingTour';
import AITutorFloating from './components/AITutorFloating';
import LiveChatFloating from './components/LiveChatFloating';
import FeedbackFloating from './components/FeedbackFloating';
import StudyUtilityDock from './components/StudyUtilityDock';
import UtilityEscapeHandler from './components/UtilityEscapeHandler';
import AICommandHandler from './components/AICommandHandler';
import PWAPrompt from './components/PWAPrompt';
import { NotificationProvider } from './contexts/NotificationContext';
import ScheduleNotifier from './components/ScheduleNotifier';
import UpdateNotifier from './components/UpdateNotifier';
import ErrorBoundary from './components/ErrorBoundary';
import { advanceMobileToolbarScroll, initialMobileToolbarScrollState } from './utils/readingToolbarScroll';
import { installInPageAnchorHandler } from './utils/inPageAnchors';

const CourseDetailView = lazy(() => import('./components/CourseDetailView'));
const ReadingView = lazy(() => import('./components/ReadingView'));
const CourseLayout = lazy(() => import('./components/course/CourseLayout'));
const AkbiManagementReportsView = lazy(() => import('./components/AkbiManagementReportsView'));
const Akm1FinancialReportsView = lazy(() => import('./components/Akm1FinancialReportsView'));
const GuideView = lazy(() => import('./components/GuideView'));
const OpportunitiesView = lazy(() => import('./components/OpportunitiesView'));

const UNIVERSAL_COURSES = [
  // Semester 1 & 2
  'AKK201', 'AKK106', 'PJK201', 'MNU101', 'AKA103', 'EKT109', 'MAS122', 'AKM201',
  // Semester 2 Supporting / PDB
  'MNU108', 'AGX101', 'NOP103', 'BAI101', 'NOP104', 'SIP107', 'PHP103', 'MNM107', 'MNM106',
  // Semester 3 & 4
  'AKK202', 'AKM301', 'AKA201', 'MNK102', 'AKK203', 'PJK301', 'SII306',
  // Semester 5
  'MNU307'
];

type CourseRouteResolution = {
  isCourseRoute: boolean;
  course: Course | null;
};

function resolveCourseFromPath(pathname: string): CourseRouteResolution {
  const match = pathname.match(/^\/course\/([^/]+)\/?$/i);
  if (!match) return { isCourseRoute: false, course: null };

  try {
    // A renamed course keeps its old URL: the old code is mapped to the current one (old bookmarks and shared links).
    const routeCode = canonicalCourseCode(decodeURIComponent(match[1])).toUpperCase();
    const course =
      ALL_COURSES.find(({ course }) =>
        course.code.toUpperCase() === routeCode || course.newCode?.toUpperCase() === routeCode
      )?.course ?? null;
    return { isCourseRoute: true, course };
  } catch {
    return { isCourseRoute: true, course: null };
  }
}

function getRouteState(pathname: string): { course: Course | null; notFound: boolean; isLogin?: boolean; isGuide?: boolean; isOpportunities?: boolean; semesterId?: string } {
  if (/^\/login\/?$/.test(pathname)) return { course: null, notFound: false, isLogin: true };
  if (/^\/peluang\/?$/.test(pathname)) return { course: null, notFound: false, isOpportunities: true };
  if (pathname === '/guide' || pathname === '/panduan') return { course: null, notFound: false, isGuide: true };
  if (pathname === '/' || pathname === '') return { course: null, notFound: false };
  if (pathname.startsWith('/semester/')) {
    const id = pathname.split('/')[2];
    return { course: null, notFound: false, semesterId: id };
  }
  const resolved = resolveCourseFromPath(pathname);
  return {
    course: resolved.course,
    notFound: !resolved.isCourseRoute || resolved.course === null,
  };
}

function pushUrl(path: string, state: Record<string, unknown> | null = null) {
  const { pathname, search, hash } = window.location;
  const current = path === '/' ? pathname : pathname + search + hash;
  if (current !== path) {
    window.history.pushState(state, '', path);
  }
}

// A course URL with a legacy code is replaced (not pushed) by the current one: Back still leaves the page, and old
// links stop spreading, so the alias can be removed later.
function replaceLegacyCourseUrl() {
  const { pathname, search, hash } = window.location;
  const current = canonicalCoursePath(pathname);
  if (current) window.history.replaceState(window.history.state, '', `${current}${search}${hash}`);
}

function getInitialTheme(): 'light' | 'dark' {
  const saved = localStorage.getItem('theme') as 'light' | 'dark' | null;
  if (saved === 'light' || saved === 'dark') return saved;
  if (window.location.pathname === '/') return 'light';
  return window.matchMedia?.('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

function getInitialEdition() {
  if (!import.meta.env.DEV) return false;
  const variant = new URLSearchParams(window.location.search).get('arah');
  try {
    if (variant) sessionStorage.setItem('akuntansihub:preview-layout', variant);
    return (variant ?? sessionStorage.getItem('akuntansihub:preview-layout')) === 'corporate';
  } catch {
    return variant === 'corporate';
  }
}

function ViewLoader() {
  return (
    <div className="flex flex-col items-center justify-center py-32 text-slate-500 animate-fade-in-up">
      <div className="w-9 h-9 rounded-full border-2 border-navy-500 border-t-gold animate-spin mb-4" />
      <p className="text-sm font-semibold">Memuat materi…</p>
    </div>
  );
}

function NotFoundView({ onHome }: { onHome: () => void }) {
  return (
    <section className="mx-auto max-w-2xl px-5 py-24 text-center animate-fade-in-up">
      <p className="text-sm font-bold uppercase tracking-[0.28em] text-gold">404</p>
      <h1 className="mt-4 text-3xl font-black text-white md:text-4xl">Halaman tidak ditemukan</h1>
      <p className="mt-4 text-slate-400">
        Alamat yang dibuka tidak valid atau mata kuliah tersebut belum tersedia.
      </p>
      <button
        type="button"
        onClick={onHome}
        className="mt-8 rounded-xl border border-gold/40 bg-gold/10 px-5 py-3 text-sm font-bold text-gold transition hover:bg-gold/20"
      >
        Kembali ke beranda
      </button>
    </section>
  );
}

export default function App() {
  const [entrancePending, setEntrancePending] = useState(shouldShowEntrance);
  const pageShell = useRef<HTMLDivElement>(null);
  const enterHome = useCallback(() => {
    setEntrancePending(false);
    requestAnimationFrame(() => document.getElementById('archive-title')?.focus({ preventScroll: true }));
  }, []);
  const [initialRoute] = useState(() => getRouteState(window.location.pathname));
  const [editionRequested] = useState(getInitialEdition);
  const [activeView, setActiveView] = useState<ViewId>(initialRoute.isLogin ? 'login' : initialRoute.isGuide ? 'guide' : initialRoute.isOpportunities ? 'opportunities' : (initialRoute.semesterId ?? window.history.state?.fromSemester ?? 'home') as ViewId);
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(initialRoute.course);
  const [catalogArrival, setCatalogArrival] = useState<string | null>(null);
  const [routeNotFound, setRouteNotFound] = useState(initialRoute.notFound);
  const [activeTab, setActiveTab] = useState<CourseTabId>(() =>
    (readingMeeting(window.location.search) ?? 0) > 7 ? 'tm8-14' : 'tm1-7');
  const [activeQuizSetId, setActiveQuizSetId] = useState<string | null>(null);
  const [readingTm, setReadingTm] = useState(() => initialRoute.course ? readingMeeting(window.location.search, initialRoute.course.code) : null);
  const [theme, setTheme] = useState<'light' | 'dark'>(getInitialTheme);
  const [selectedReportId, setSelectedReportId] = useState<string | null>(null);

  useEffect(() => {
    const html = document.documentElement;
    html.classList.toggle('dark', theme === 'dark');
  }, [theme]);

  useEffect(() => {
    let settleTimer: number | undefined;
    let utilityIdleTimer: number | undefined;
    let toolbarIdleTimer: number | undefined;
    let lastUserScrollIntentAt = Number.NEGATIVE_INFINITY;
    let lastUserScrollAt = Number.NEGATIVE_INFINITY;
    let lastEdgeRevealAt = 0;
    let initialReadingGraceUntil = 0;
    let lastScrollY = window.scrollY;
    let lastTouchY: number | null = null;
    let mobileToolbarScrollState = initialMobileToolbarScrollState;
    const controlIdleDelay = 3600;
    const userScrollIntentWindow = 800;

    const isReadingMode = () => document.body.classList.contains('reading-mode-active');
    const hasOpenUtilityPanel = () => Boolean(document.querySelector('[data-utility-panel][aria-hidden="false"]'));
    const hasOpenReaderPanel = () => hasOpenUtilityPanel() || document.body.classList.contains('reading-outline-menu-open');

    const clearUtilityIdleTimer = () => {
      window.clearTimeout(utilityIdleTimer);
      utilityIdleTimer = undefined;
    };

    const hideReadingUtilities = () => {
      clearUtilityIdleTimer();
      if (!isReadingMode() || hasOpenUtilityPanel()) return;
      document.body.classList.add('reading-utilities-hidden');
    };

    const revealReadingUtilities = (scheduleHide = true) => {
      if (!isReadingMode()) return;
      document.body.classList.remove('reading-utilities-hidden');
      clearUtilityIdleTimer();
      if (scheduleHide && !hasOpenUtilityPanel()) {
        utilityIdleTimer = window.setTimeout(hideReadingUtilities, controlIdleDelay);
      }
    };

    const clearToolbarIdleTimer = () => {
      window.clearTimeout(toolbarIdleTimer);
      toolbarIdleTimer = undefined;
    };

    const hideReadingToolbar = () => {
      clearToolbarIdleTimer();
      if (!isReadingMode() || hasOpenReaderPanel()) return;
      document.body.classList.add('reading-toolbar-hidden');
    };

    const revealReadingToolbar = (scheduleHide = true) => {
      if (!isReadingMode()) return;
      document.body.classList.remove('reading-toolbar-hidden');
      clearToolbarIdleTimer();
      if (scheduleHide && !window.matchMedia('(max-width: 767px)').matches && !hasOpenReaderPanel()) {
        toolbarIdleTimer = window.setTimeout(hideReadingToolbar, controlIdleDelay);
      }
    };

    const showMobileScrollState = () => {
      if (!window.matchMedia('(max-width: 767px)').matches || document.body.classList.contains('driver-active')) return;
      document.body.classList.add('mobile-utility-scrolling');
      window.clearTimeout(settleTimer);
      settleTimer = window.setTimeout(() => {
        document.body.classList.remove('mobile-utility-scrolling');
      }, 320);
    };

    const markUserScrollIntent = (direction: 'up' | 'down') => {
      lastUserScrollIntentAt = performance.now();
      lastUserScrollAt = lastUserScrollIntentAt;
      if (!isReadingMode()) return;
      hideReadingUtilities();
      if (!window.matchMedia('(max-width: 767px)').matches) {
        if (direction === 'up') revealReadingToolbar(true);
        else hideReadingToolbar();
      }
      showMobileScrollState();
    };

    const syncUtilityPanelState = () => {
      const panelOpen = isReadingMode() && hasOpenUtilityPanel();
      document.body.classList.toggle('reading-utility-panel-open', panelOpen);
      if (panelOpen) {
        revealReadingUtilities(false);
        revealReadingToolbar(false);
      } else if (isReadingMode()) {
        revealReadingUtilities(true);
        revealReadingToolbar(true);
      }
    };

    const handleScroll = () => {
      const now = performance.now();
      const currentScrollY = window.scrollY;
      const deltaY = currentScrollY - lastScrollY;
      const direction = deltaY < 0 ? 'up' : 'down';
      const userDriven = now >= initialReadingGraceUntil && now - lastUserScrollIntentAt <= userScrollIntentWindow;

      if (isReadingMode() && !hasOpenReaderPanel() && window.matchMedia('(max-width: 767px)').matches && (userDriven || currentScrollY <= 80)) {
        const next = advanceMobileToolbarScroll(mobileToolbarScrollState, deltaY, currentScrollY);
        mobileToolbarScrollState = next.state;
        if (next.action === 'show') revealReadingToolbar(false);
        else if (next.action === 'hide') hideReadingToolbar();
      }

      if (isReadingMode() && userDriven) {
        lastUserScrollAt = now;
        hideReadingUtilities();
        if (!window.matchMedia('(max-width: 767px)').matches) {
          if (direction === 'up') revealReadingToolbar(true);
          else hideReadingToolbar();
        }
      }

      if (!isReadingMode() || userDriven) showMobileScrollState();
      lastScrollY = currentScrollY;
    };

    const handleWheel = (event: WheelEvent) => {
      if (!isReadingMode() || event.deltaY === 0) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('.mobile-utility-panel, .reading-outline-sheet')) return;
      markUserScrollIntent(event.deltaY > 0 ? 'down' : 'up');
    };

    const handleTouchStart = (event: TouchEvent) => {
      lastTouchY = event.touches[0]?.clientY ?? null;
    };

    const handleTouchMove = (event: TouchEvent) => {
      if (!isReadingMode() || lastTouchY === null) return;
      const target = event.target instanceof Element ? event.target : null;
      if (target?.closest('.mobile-utility-panel, .reading-outline-sheet')) return;
      const currentY = event.touches[0]?.clientY;
      if (currentY === undefined || Math.abs(currentY - lastTouchY) < 4) return;
      markUserScrollIntent(currentY < lastTouchY ? 'down' : 'up');
      lastTouchY = currentY;
    };

    const handlePointerUp = (event: PointerEvent) => {
      if (!isReadingMode() || performance.now() - lastUserScrollAt < 220) return;
      const target = event.target instanceof Element ? event.target : null;
      if (!target?.closest('.reading-layout')) return;
      if (window.getSelection()?.toString().trim()) return;
      if (target.closest('a, button, input, textarea, select, summary, details, table, [role="button"], [contenteditable="true"], .akbi-table-scroll, .course-formula-surface, .course-journal-card, .course-table-card, .reading-outline-sheet')) return;
      revealReadingUtilities(true);
      revealReadingToolbar(true);
    };

    const handlePointerMove = (event: PointerEvent) => {
      if (!isReadingMode() || event.pointerType !== 'mouse' || hasOpenReaderPanel()) return;
      const nearControlEdge = event.clientX <= 72 || event.clientX >= window.innerWidth - 72 || event.clientY >= window.innerHeight - 72;
      if (!nearControlEdge || performance.now() - lastEdgeRevealAt < 500) return;
      lastEdgeRevealAt = performance.now();
      revealReadingUtilities(true);
      revealReadingToolbar(true);
    };

    const handleFocusIn = (event: FocusEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!isReadingMode()) return;
      if (target?.closest('.mobile-utility-launcher, .mobile-utility-panel')) {
        revealReadingUtilities(false);
        revealReadingToolbar(false);
      } else if (target?.closest('.reading-toolbar, .reading-outline-sheet')) {
        revealReadingToolbar(false);
      }
    };

    const handleFocusOut = (event: FocusEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (!isReadingMode() || !target?.closest('.mobile-utility-launcher, .mobile-utility-panel')) return;
      window.requestAnimationFrame(() => {
        const activeElement = document.activeElement instanceof Element ? document.activeElement : null;
        if (!activeElement?.closest('.mobile-utility-launcher, .mobile-utility-panel') && !hasOpenUtilityPanel()) {
          revealReadingUtilities(true);
        }
        if (!activeElement?.closest('.reading-toolbar, .reading-outline-sheet') && !hasOpenReaderPanel()) revealReadingToolbar(true);
      });
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (!isReadingMode()) return;
      if (event.key === 'Tab') {
        revealReadingUtilities(true);
        revealReadingToolbar(true);
        return;
      }

      const target = event.target instanceof HTMLElement ? event.target : null;
      if (target && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))) return;
      if (['ArrowDown', 'PageDown', 'End'].includes(event.key) || (event.key === ' ' && !event.shiftKey)) {
        markUserScrollIntent('down');
      } else if (['ArrowUp', 'PageUp', 'Home'].includes(event.key) || (event.key === ' ' && event.shiftKey)) {
        markUserScrollIntent('up');
      }
    };

    const handleUtilityOpen = () => {
      revealReadingUtilities(false);
      revealReadingToolbar(false);
      window.requestAnimationFrame(syncUtilityPanelState);
    };

    const handleMutations = (mutations: MutationRecord[]) => {
      let panelStateChanged = false;
      for (const mutation of mutations) {
        if (mutation.target === document.body && mutation.attributeName === 'class') {
          const wasReading = mutation.oldValue?.split(/\s+/).includes('reading-mode-active') ?? false;
          const readingNow = isReadingMode();
          if (wasReading !== readingNow) {
            if (readingNow) {
              initialReadingGraceUntil = performance.now() + 900;
              lastScrollY = window.scrollY;
              mobileToolbarScrollState = initialMobileToolbarScrollState;
              revealReadingUtilities(true);
              revealReadingToolbar(true);
            }
            else {
              mobileToolbarScrollState = initialMobileToolbarScrollState;
              clearUtilityIdleTimer();
              clearToolbarIdleTimer();
              document.body.classList.remove('reading-utilities-hidden', 'reading-utility-panel-open', 'reading-toolbar-hidden');
            }
          } else {
            const hadOutlineMenu = mutation.oldValue?.split(/\s+/).includes('reading-outline-menu-open') ?? false;
            const outlineMenuOpen = document.body.classList.contains('reading-outline-menu-open');
            if (hadOutlineMenu !== outlineMenuOpen) {
              if (outlineMenuOpen) revealReadingToolbar(false);
              else revealReadingToolbar(true);
            }
          }
        } else if (
          mutation.attributeName === 'aria-hidden'
          && mutation.target instanceof Element
          && mutation.target.matches('[data-utility-panel]')
        ) {
          panelStateChanged = true;
        }
      }
      if (panelStateChanged) syncUtilityPanelState();
    };

    const utilityObserver = new MutationObserver(handleMutations);
    utilityObserver.observe(document.body, {
      attributes: true,
      attributeOldValue: true,
      attributeFilter: ['class', 'aria-hidden'],
      subtree: true,
    });

    window.addEventListener('scroll', handleScroll, { passive: true });
    window.addEventListener('wheel', handleWheel, { passive: true, capture: true });
    window.addEventListener('touchstart', handleTouchStart, { passive: true, capture: true });
    window.addEventListener('touchmove', handleTouchMove, { passive: true, capture: true });
    window.addEventListener('pointerup', handlePointerUp, { passive: true });
    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('focus', handleFocusIn, true);
    document.addEventListener('blur', handleFocusOut, true);
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('akuntansihub:utility-open', handleUtilityOpen);
    if (isReadingMode()) {
      initialReadingGraceUntil = performance.now() + 900;
      revealReadingUtilities(true);
      revealReadingToolbar(true);
    }

    return () => {
      utilityObserver.disconnect();
      window.removeEventListener('scroll', handleScroll);
      window.removeEventListener('wheel', handleWheel, true);
      window.removeEventListener('touchstart', handleTouchStart, true);
      window.removeEventListener('touchmove', handleTouchMove, true);
      window.removeEventListener('pointerup', handlePointerUp);
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('focus', handleFocusIn, true);
      document.removeEventListener('blur', handleFocusOut, true);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('akuntansihub:utility-open', handleUtilityOpen);
      window.clearTimeout(settleTimer);
      clearUtilityIdleTimer();
      clearToolbarIdleTimer();
      document.body.classList.remove('mobile-utility-scrolling');
      document.body.classList.remove('reading-utilities-hidden', 'reading-utility-panel-open', 'reading-toolbar-hidden');
    };
  }, []);

  useEffect(() => installInPageAnchorHandler(), []);

  useEffect(() => {
    replaceLegacyCourseUrl(); // the page was opened on a legacy URL
    let previousPath = window.location.pathname;
    const handlePopState = (event: PopStateEvent) => {
      const returning = previousPath === '/login' && window.location.pathname !== '/login';
      previousPath = window.location.pathname;
      pageShell.current?.classList.toggle('account-return', returning);
      replaceLegacyCourseUrl(); // Back or Forward reached a legacy URL
      const routeState = getRouteState(window.location.pathname);
      setSelectedCourse(routeState.course);
      setRouteNotFound(routeState.notFound);
      
      if (routeState.isLogin) {
        setActiveView('login');
      } else if (routeState.isGuide) {
        setActiveView('guide');
      } else if (routeState.isOpportunities) {
        setActiveView('opportunities');
      } else if (routeState.semesterId) {
        setActiveView(routeState.semesterId as ViewId);
      } else if (routeState.course && event.state?.fromSemester) {
        setActiveView(event.state.fromSemester as ViewId);
      } else {
        setActiveView('home');
      }
      
      const meeting = routeState.course ? readingMeeting(window.location.search, routeState.course.code) : null;
      setActiveTab((meeting ?? 0) > 7 ? 'tm8-14' : 'tm1-7');
      setReadingTm(meeting);
      setSelectedReportId(null);
      const restoreHomePreview = import.meta.env.DEV && window.location.pathname === '/' &&
        new URLSearchParams(window.location.search).get('arah') === 'corporate';
      const restoreHomeAnchor = window.location.pathname === '/' && Boolean(window.location.hash);
      if (!restoreHomePreview && (!restoreHomeAnchor || returning)) {
        const scroll = returning ? Number(event.state?.accountReturnScroll) || 0 : 0;
        requestAnimationFrame(() => {
          window.scrollTo({ top: scroll, behavior: 'instant' });
          if (routeState.isLogin || returning) {
            const focus = document.querySelector<HTMLElement>(routeState.isLogin ? '#account-title' : '#main-content');
            focus?.focus({ preventScroll: true });
          }
        });
      }
    };

    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const toggleTheme = () => {
    setTheme((prev) => {
      const next = prev === 'dark' ? 'light' : 'dark';
      localStorage.setItem('theme', next);
      return next;
    });
  };

  const openHome = (catalog: boolean) => {
    if (!catalog && window.location.pathname === '/login' && !window.history.state?.accountEntry) {
      window.history.replaceState(null, '', '/');
      pageShell.current?.classList.add('account-return');
    } else {
      pushUrl(catalog ? '/#katalog-semester' : editionRequested ? '/?arah=corporate' : '/');
    }
    setActiveView('home');
    setSelectedCourse(null);
    setRouteNotFound(false);
    setReadingTm(null);
    setSelectedReportId(null);
    window.scrollTo(0, 0);
  };
  const goHome = () => openHome(false);
  const goToCatalog = () => openHome(true);

  const openDirectory = (view: 'guide' | 'opportunities') => {
    if (activeView !== view) {
      pushUrl(view === 'guide' ? '/guide' : '/peluang');
      setActiveView(view);
      setSelectedCourse(null);
      setRouteNotFound(false);
      setReadingTm(null);
      setSelectedReportId(null);
      requestAnimationFrame(() => document.getElementById('main-content')?.focus({ preventScroll: true }));
    }
    window.scrollTo({ top: 0, behavior: 'instant' });
  };
  const openGuide = () => openDirectory('guide');
  const openOpportunities = () => openDirectory('opportunities');

  const openCourse = (course: Course, tab: CourseTabId = 'tm1-7') => {
    const fromSemester = SEMESTERS.some((semester) => semester.id === activeView) ? activeView : null;
    const fromCorporate = isCorporatePreview && new URLSearchParams(window.location.search).has('semester');
    pushUrl(`/course/${course.code}`, fromSemester ? { fromSemester } : fromCorporate ? { fromCorporate } : null);
    if (!fromSemester) setActiveView('home');
    setSelectedCourse(course);
    setRouteNotFound(false);
    setActiveTab(tab);
    setReadingTm(null);
    setSelectedReportId(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const handleOpenCourseDirectly = useCallback((courseCode: string, activityId: string) => {
    const currentCode = canonicalCourseCode(courseCode);
    const courseObj = ALL_COURSES.find(c => c.course.code === currentCode || c.course.newCode === currentCode)?.course;
    if (courseObj) {
      let targetTab: CourseTabId = 'tm1-7';
      let targetTm: number | null = null;
      let targetQuizSetId: string | null = null;

      if (activityId === 'pra-uas') {
        targetTab = 'tm8-14';
      } else if (activityId.startsWith('tm-')) {
        targetTm = readingMeeting(`tm=${encodeURIComponent(activityId.slice(3))}`);
        if (targetTm !== null && targetTm > 7) targetTab = 'tm8-14';
      } else if (activityId.includes('quiz') || activityId.includes('kuis')) {
        targetTab = 'quiz';
        if (activityId.includes('uts')) targetQuizSetId = 'uts';
        else if (activityId.includes('uas')) targetQuizSetId = 'uas';
      } else if (activityId.includes('bank-soal')) {
        targetTab = 'bank-soal';
      } else if (activityId.includes('flashcard')) {
        targetTab = 'flashcard';
      }

      pushUrl(targetTm === null ? `/course/${courseObj.code}` : readingPath(courseObj.code, targetTm));
      if (!SEMESTERS.some(semester => semester.id === activeView)) setActiveView('home');
      setSelectedCourse(courseObj);
      setRouteNotFound(false);
      setActiveTab(targetTab);
      setReadingTm(targetTm);
      setActiveQuizSetId(targetQuizSetId);
      setSelectedReportId(null);
      window.scrollTo(0, 0);
    }
  }, [activeView]);

  const openSemester = (semesterId: string) => {
    pushUrl(`/semester/${semesterId}`);
    setActiveView(semesterId);
    setSelectedCourse(null);
    setRouteNotFound(false);
    setReadingTm(null);
    setSelectedReportId(null);
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  const openReport = (reportId: string) => {
    pushUrl('/');
    setActiveView(reportId.startsWith('financial-') ? 'akm1-financial-report' : 'akbi-management-report');
    setSelectedCourse(null);
    setRouteNotFound(false);
    setReadingTm(null);
    setSelectedReportId(reportId);
    window.scrollTo(0, 0);
  };

  const closeCourse = () => {
    if (isStudioCourseContext(window.location.search)) {
      window.location.assign('/?arah=studio#materi');
      return;
    }
    if (import.meta.env.DEV && window.history.state?.fromCorporate) {
      window.history.back();
      return;
    }
    const currentSemester = Object.values(SEMESTERS).find(s => s.id === activeView);
    if (currentSemester) {
      if (window.history.state?.fromSemester === currentSemester.id) {
        window.history.back();
        return;
      }
      pushUrl(`/semester/${currentSemester.id}`);
    } else {
      pushUrl('/');
      setActiveView('home');
    }
    setSelectedCourse(null);
    setRouteNotFound(false);
    setReadingTm(null);
    setSelectedReportId(null);
    window.scrollTo(0, 0);
  };

  useEffect(() => {
    const handleAiNavigate = (e: Event) => {
      const event = e as CustomEvent;
      if (event.detail && event.detail.courseCode && event.detail.activityId) {
        handleOpenCourseDirectly(event.detail.courseCode, event.detail.activityId);
      }
    };
    window.addEventListener('ai-navigate', handleAiNavigate);
    return () => window.removeEventListener('ai-navigate', handleAiNavigate);
  }, [handleOpenCourseDirectly]);

  const activeSemester = SEMESTERS.find((s) => s.id === activeView);
  const courseSemesterId = selectedCourse && ALL_COURSES.find(entry => entry.course.code === selectedCourse.code)?.semesterId;
  const courseSemester = SEMESTERS.find(semester => semester.id === courseSemesterId);
  const studyRoute = !routeNotFound && (selectedCourse ? 'course' : activeSemester && 'semester');
  const isHomeLanding = activeView === 'home' && selectedCourse === null && !routeNotFound;
  const isCorporatePreview = import.meta.env.DEV && isHomeLanding && new URLSearchParams(window.location.search).get('arah') === 'corporate';
  const isStudioCourse = selectedCourse !== null && isStudioCourseContext(window.location.search);
  const isGuideView = activeView === 'guide';
  const isAccountView = activeView === 'login';
  const isOpportunitiesView = activeView === 'opportunities';
  const showEntrance = entrancePending && isHomeLanding && !isCorporatePreview;

  useHomeAddress(isHomeLanding && !showEntrance && !isCorporatePreview);

  useLayoutEffect(() => {
    if (pageShell.current) pageShell.current.inert = showEntrance;
  }, [showEntrance]);

  const openLegacyReading = (tm: number) => {
    if (!selectedCourse) return;
    pushUrl(keepStudioCourseContext(readingPath(selectedCourse.code, tm)), window.history.state);
    setReadingTm(tm);
  };

  const closeLegacyReading = () => {
    window.history.replaceState(window.history.state, '', keepStudioCourseContext(window.location.pathname));
    setReadingTm(null);
  };

  return (
    <NotificationProvider>
      <UpdateNotifier announce={isHomeLanding || Boolean(activeSemester && !selectedCourse)} />
      <ScheduleNotifier />
      {showEntrance && <HomeEntrance onEnter={enterHome} />}
      <div ref={pageShell} data-account={activeView === 'login' || undefined} data-guide={isGuideView || undefined} data-opportunities={isOpportunitiesView || undefined} data-home={isHomeLanding || undefined} data-corporate={isCorporatePreview || undefined} data-studio-course={isStudioCourse || undefined} className="relative isolate min-h-screen bg-[rgb(var(--color-bg-page))] text-[rgb(var(--color-text-main))] font-sans transition-colors duration-200">
        <OnboardingTour manual />

      {!isAccountView && <>
      <PomodoroTimer />
      <AITutorFloating />
      <LiveChatFloating />
      <FeedbackFloating currentCourse={selectedCourse} currentTm={readingTm} />
      <StudyUtilityDock />
      <UtilityEscapeHandler />
      </>}
      <AICommandHandler />
      <a className="ux-v2-skip-link" href="#main-content">
        Lewati ke konten utama
      </a>
      {isAccountView ? null : isStudioCourse ? <header className="aps-reader-top">
        <div className="aps-reader-top-inner">
          <a className="aps-reader-lockup" href="/?arah=studio">
            <span aria-hidden="true">A/H</span><strong>AkuntansiHub</strong>
          </a>
          <nav className="aps-reader-links" aria-label="Navigasi materi kuliah">
            <a href="/?arah=studio#materi" aria-label="Kembali ke katalog"><ArrowLeft size={17} aria-hidden="true" /> Katalog</a>
            <button type="button" aria-label={theme === 'dark' ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'} onClick={toggleTheme}>
              {theme === 'dark' ? <Sun size={18} aria-hidden="true" /> : <Moon size={18} aria-hidden="true" />}
            </button>
          </nav>
        </div>
      </header> : <Navbar
        isHome={isHomeLanding}
        inCatalog={Boolean(studyRoute)}
        isGuide={isGuideView}
        isOpportunities={isOpportunitiesView}
        corporatePreview={isCorporatePreview}
        onHome={goHome}
        onCatalog={goToCatalog}
        onSelectCourse={openCourse}
        onSelectMaterial={(course, tm) => handleOpenCourseDirectly(course.code, `tm-${tm}`)}
        theme={theme}
        onToggleTheme={toggleTheme}
        onSelectReport={openReport}
        onSelectGuide={openGuide}
        onSelectOpportunities={openOpportunities}
        isQuietThemeControl={true}
      />}

      <main
        id="main-content"
        tabIndex={-1}
        data-study-workspace={studyRoute || undefined}
        data-catalog-arrival={catalogArrival === window.location.pathname || undefined}
        onAnimationEnd={event => {
          if (event.target === event.currentTarget && event.animationName === 'catalog-page-arrival') {
            setCatalogArrival(null);
          }
        }}
        className={`${isHomeLanding || isGuideView || isOpportunitiesView || activeView === 'login' ? 'pt-0' : activeSemester && selectedCourse === null && !routeNotFound ? 'pt-24 md:pt-[var(--page-top)]' : 'pt-[10.25rem] md:pt-[var(--page-top)]'} pb-[calc(6rem+env(safe-area-inset-bottom))] md:pb-20`}
      >
        {studyRoute && !isStudioCourse && (
          <nav className="study-path" aria-label="Lokasi di katalog">
            <button type="button" onClick={goToCatalog}>Katalog</button>
            <ChevronRight size={14} aria-hidden="true" />
            {selectedCourse ? (
              <>
                {courseSemester && <>
                  <button type="button" onClick={() => openSemester(courseSemester.id)}>{courseSemester.title}</button>
                  <ChevronRight size={14} aria-hidden="true" />
                </>}
                <span aria-current="page" title={selectedCourse.name}>{selectedCourse.code}</span>
              </>
            ) : <span aria-current="page">{activeSemester?.title}</span>}
          </nav>
        )}
        <ErrorBoundary onReset={goHome}>
          <Suspense fallback={<ViewLoader />}>
            {activeView === 'login' ? (
              <AccountPage onReturn={() => window.history.state?.accountEntry ? window.history.back() : goHome()} />
            ) : activeView === 'guide' ? (
              <GuideView onHome={goHome} />
            ) : isOpportunitiesView ? (
              <OpportunitiesView />
            ) : activeView === 'akbi-management-report' ? (
              <AkbiManagementReportsView reportId={selectedReportId} onBack={goHome} />
            ) : activeView === 'akm1-financial-report' ? (
              <Akm1FinancialReportsView reportId={selectedReportId} onBack={goHome} />
            ) : routeNotFound ? (
              <NotFoundView onHome={goHome} />
            ) : selectedCourse && UNIVERSAL_COURSES.includes(selectedCourse.code) ? (
              <CourseLayout course={selectedCourse} initialTab={activeTab} initialTm={readingTm} onBack={closeCourse} />
            ) : selectedCourse && readingTm !== null ? (
              <ReadingView
                course={selectedCourse}
                tm={readingTm}
                onBack={closeLegacyReading}
                onSelectTm={openLegacyReading}
              />
            ) : selectedCourse ? (
              <CourseDetailView
                course={selectedCourse}
                onBack={closeCourse}
                activeTab={activeTab}
                setActiveTab={setActiveTab}
                onOpenReading={openLegacyReading}
                activeQuizSetId={activeQuizSetId}
              />
            ) : activeView === 'home' || !activeSemester ? (
              <HomeView
                corporatePreview={isCorporatePreview}
                onCourse={course => {
                  setCatalogArrival(`/course/${course.code}`);
                  openCourse(course);
                }}
                onSelectSemester={semesterId => {
                  setCatalogArrival(`/semester/${semesterId}`);
                  openSemester(semesterId);
                }}
                onOpenCourseDirectly={handleOpenCourseDirectly}
              />
            ) : (
              <SemesterView semester={activeSemester} onCourseClick={openCourse} />
            )}
          </Suspense>
        </ErrorBoundary>
      </main>

      {isCorporatePreview ? <footer className="corporate-footer">
        <div className="archive-footer-inner">
          <div className="corporate-footer-top">
            <p>Arsip belajar pribadi<br />S1 Akuntansi FEB Universitas Airlangga</p>
            <nav aria-label="Tautan footer">
              <a href="#course-catalog">Katalog mata kuliah <ArrowUpRight size={16} aria-hidden="true" /></a>
              <a href="#continue-learning">Lanjutkan belajar <ArrowUpRight size={16} aria-hidden="true" /></a>
              <button type="button" onClick={openGuide}>Panduan belajar <ArrowUpRight size={16} aria-hidden="true" /></button>
              <button type="button" onClick={() => window.dispatchEvent(new Event('open-study-tour'))}>Tur situs <ArrowUpRight size={16} aria-hidden="true" /></button>
            </nav>
          </div>
          <div className="corporate-footer-brand">
            <a className="archive-wordmark" href="#home-top">AkuntansiHub</a>
          </div>
          <div className="corporate-footer-bottom">
            <small>© {new Date().getFullYear()} Muhammad Abyan Hafizh</small>
            <a href="#home-top">Kembali ke atas <ArrowUp size={16} aria-hidden="true" /></a>
          </div>
        </div>
      </footer> : isHomeLanding ? <HomeFooter onOpenGuide={openGuide} /> : (activeView === 'login' || isGuideView || isOpportunitiesView) ?
        <footer className="access-footer">
          <div className="access-footer-inner">
            <div>
              {isAccountView
                ? <p>© {new Date().getFullYear()} AkuntansiHub</p>
                : <><HomeWordmark /><p>Arsip belajar S1 Akuntansi FEB Universitas Airlangga</p></>}
            </div>
            <nav aria-label="Tautan footer">
              <button type="button" onClick={goToCatalog}>Katalog <ArrowUpRight size={16} aria-hidden="true" /></button>
              {isGuideView
                ? <button type="button" onClick={goHome}>Beranda <ArrowUpRight size={16} aria-hidden="true" /></button>
                : <button type="button" onClick={openGuide}>Panduan <ArrowUpRight size={16} aria-hidden="true" /></button>}
            </nav>
          </div>
        </footer> : <footer className="app-footer border-t border-line bg-surface px-4 py-9 text-center text-xs md:text-sm text-muted">
        <p>© {new Date().getFullYear()} E-Learning S1 Akuntansi FEB Universitas Airlangga. Arsip pribadi.</p>
        <p className="mt-1">Developed by <span className="font-semibold text-blue-500 dark:text-blue-400">Muhammad Abyan Hafizh</span></p>
        <p className="mt-3 font-bold tracking-widest text-blue-600/80 dark:text-blue-400/80 uppercase text-[10px] md:text-xs">Excellence with Morality</p>
      </footer>}
      <PWAPrompt />
    </div>
    </NotificationProvider>
  );
}

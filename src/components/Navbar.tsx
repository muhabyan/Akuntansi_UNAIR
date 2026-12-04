// =============================================================
// src/components/Navbar.tsx
// Navbar sticky + mega menu (Materi & Soal, Quiz, Laporan) + Search.
// Stage 9 — navbar interaction and visual redesign fix.
// - keeps mega menus clickable and unclipped;
// - adds responsive mobile access;
// - keeps subtle scroll progress without blocking pointer events.
// =============================================================
import { useCallback, useEffect, useLayoutEffect, useRef, useState, type MouseEventHandler } from 'react';
import { Menu, UserCircle2, X, Download, ArrowDownRight, ArrowLeft, Search, ChevronDown, ArrowUpRight, House, LibraryBig, Compass } from 'lucide-react';

import { HomeWordmark } from './brand/HomeWordmarks';
import { MegaMenu, QuizMegaMenu, LaporanMegaMenu } from './MegaMenu';
import SearchBar from './SearchBar';
import ThemeSwitch from './ThemeSwitch';
import type { Course, CourseTabId } from '../types';
import { useAuth } from '../contexts/AuthContext';
import ProfileModal from './ProfileModal';
import CorporateNotifications from './CorporateNotifications';
import { studyTools } from './StudyUtilityDock';
import '../styles/home-corporate-nav.css';
import '../styles/navbar-search.css';

type NavMenu = 'materi' | 'quiz' | 'laporan' | 'tools' | null;
const menuLabels = { materi: 'Materi & Soal', quiz: 'Kuis', laporan: 'Laporan', tools: 'Alat belajar' };
const studySections = ['materi', 'quiz', 'laporan'] as const;

interface NavbarProps {
  isHome?: boolean;
  isGuide?: boolean;
  isOpportunities?: boolean;
  inCatalog?: boolean;
  corporatePreview?: boolean;
  onHome: () => void;
  onCatalog?: () => void;
  onSelectCourse: (course: Course, tab?: CourseTabId) => void;
  onSelectMaterial?: (course: Course, tm: number) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  onSelectReport: (reportId: string) => void;
  onSelectGuide?: () => void;
  onSelectOpportunities?: () => void;
  isQuietThemeControl?: boolean;
}

function NavBtn({
  label,
  onClick,
  isActive = false,
  compact = false,
  controls,
  id,
  current = 'page',
}: {
  label: string;
  onClick: MouseEventHandler<HTMLButtonElement>;
  isActive?: boolean;
  compact?: boolean;
  controls?: string;
  id?: string;
  current?: 'page' | 'location';
}) {
  const buttonClass = compact
    ? 'ah-nav-compact-link flex min-h-11 w-full items-center rounded-lg px-3 py-2 text-left text-sm font-semibold transition-colors'
    : `global-nav-link ${isActive ? 'is-active' : ''}`;

  return (
    <button
      type="button"
      id={id}
      onClick={onClick}
      aria-expanded={controls ? isActive : undefined}
      aria-current={!controls && isActive ? current : undefined}
      aria-controls={isActive ? controls : undefined}
      className={buttonClass}
    >
      <span className="ah-nav-label">{label}</span>
      {controls && <ChevronDown className="ah-nav-chevron" size={13} aria-hidden="true" />}
    </button>
  );
}

export default function Navbar({ onHome, onCatalog, onSelectCourse, onSelectMaterial, theme, onToggleTheme, onSelectReport, onSelectGuide, onSelectOpportunities, isHome = false, isGuide = false, isOpportunities = false, inCatalog = false, corporatePreview = false, isQuietThemeControl = false }: NavbarProps) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [activeMenu, setActiveMenu] = useState<NavMenu>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSearch, setMobileSearch] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [compactSearchOpen, setCompactSearchOpen] = useState(false);
  const [profileModalOpen, setProfileModalOpen] = useState(false);
  const [deferredPrompt, setDeferredPrompt] = useState<any>(null);
  const { user, loading, signIn } = useAuth();
  const nickname = typeof user?.user_metadata?.nickname === 'string' ? user.user_metadata.nickname.trim() : '';
  const profileName = nickname || user?.email?.split('@')[0] || 'Profil';
  const navRef = useRef<HTMLElement>(null);
  const islandRow = useRef<HTMLDivElement>(null);
  const mobileSearchTrigger = useRef<HTMLButtonElement>(null);
  const mobilePanel = useRef<HTMLElement>(null);
  const mobileTrigger = useRef<HTMLButtonElement>(null);
  const menuTrigger = useRef<HTMLButtonElement | null>(null);
  const megaPanel = useRef<HTMLDivElement>(null);
  const compactSearchTrigger = useRef<HTMLButtonElement>(null);
  const compactSearchPanel = useRef<HTMLDivElement>(null);
  const focusMobileSearch = useRef(false);

  // Publish the header height for anchor offsets and sticky controls.
  useLayoutEffect(() => {
    const nav = navRef.current;
    if (!nav || typeof ResizeObserver === 'undefined') return;
    const publish = () => {
      const measured = corporatePreview && islandRow.current
        ? islandRow.current.getBoundingClientRect().bottom
        : nav.getBoundingClientRect().height;
      document.documentElement.style.setProperty('--site-header-h', `${measured}px`);
    };
    const observer = new ResizeObserver(publish);
    observer.observe(nav, { box: 'border-box' });
    if (corporatePreview && islandRow.current) observer.observe(islandRow.current, { box: 'border-box' });
    publish();
    return () => observer.disconnect();
  }, [corporatePreview]);

  useLayoutEffect(() => {
    if (activeMenu && !megaPanel.current?.contains(document.activeElement)) {
      megaPanel.current?.focus({ preventScroll: true });
    }
  }, [activeMenu]);

  useLayoutEffect(() => {
    if (compactSearchOpen) compactSearchPanel.current?.querySelector('input')?.focus();
  }, [compactSearchOpen]);

  useLayoutEffect(() => {
    if (!mobileOpen) return;
    if (mobileSearch || focusMobileSearch.current) {
      focusMobileSearch.current = false;
      navRef.current?.querySelector<HTMLInputElement>('#tour-search-mobile input')?.focus();
    } else if (!corporatePreview && !activeMenu) {
      mobilePanel.current?.focus({ preventScroll: true });
    }
  }, [mobileOpen, mobileSearch, activeMenu, corporatePreview]);

  useLayoutEffect(() => {
    const viewport = window.visualViewport;
    const nav = navRef.current;
    if (!mobileOpen || !mobileSearch || !viewport || !nav) return;
    const clearKeyboard = () => nav.style.removeProperty('--phone-keyboard');
    const position = () => {
      const inset = viewport.scale === 1 ? Math.max(0, window.innerHeight - viewport.height - viewport.offsetTop) : 0;
      nav.style.setProperty('--phone-keyboard', `${inset}px`);
    };
    position();
    viewport.addEventListener('resize', position);
    viewport.addEventListener('scroll', position);
    return () => {
      clearKeyboard();
      viewport.removeEventListener('resize', position);
      viewport.removeEventListener('scroll', position);
    };
  }, [mobileOpen, mobileSearch]);

  useEffect(() => {
    const desktop = matchMedia('(min-width: 64rem)');
    const wide = matchMedia('(min-width: 80rem)');
    const closeMenusOnResize = () => {
      setMobileOpen(false);
      setActiveMenu(null);
      setCompactSearchOpen(false);
    };
    desktop.addEventListener('change', closeMenusOnResize);
    wide.addEventListener('change', closeMenusOnResize);
    return () => {
      desktop.removeEventListener('change', closeMenusOnResize);
      wide.removeEventListener('change', closeMenusOnResize);
    };
  }, []);

  useEffect(() => {
    const handleBeforeInstallPrompt = (e: Event) => {
      e.preventDefault();
      setDeferredPrompt(e);
    };
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    return () => window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
  }, []);

  const handleInstallClick = async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === 'accepted') {
        setDeferredPrompt(null);
      }
    }
  };

  useEffect(() => {
    if (!corporatePreview) return;
    const onScroll = () => {
      setIsScrolled(window.scrollY > 16);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, [corporatePreview]);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      if (!(e.target as HTMLElement).closest('.nav-menu-container')) {
        setActiveMenu(null);
        setMobileOpen(false);
        setCompactSearchOpen(false);
      } else if (!(e.target as HTMLElement).closest('#tour-search')) {
        setCompactSearchOpen(false);
      }
    };
    document.addEventListener('mousedown', onClick);
    return () => document.removeEventListener('mousedown', onClick);
  }, []);

  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const target = event.target instanceof Element ? event.target : null;
      if (event.key === '/' && !event.defaultPrevented && !event.altKey && !event.ctrlKey && !event.metaKey &&
          !event.shiftKey && !event.repeat && !target?.closest('input, textarea, select, [contenteditable], [role="dialog"]') &&
          !document.body.classList.contains('zen-mode-active') && !navRef.current?.closest('[inert]') &&
          !document.querySelector('[aria-modal="true"]')) {
        const inputs = navRef.current?.querySelectorAll<HTMLInputElement>('input[role="searchbox"]') ?? [];
        const visible = Array.from(inputs).find(input => input.getClientRects().length > 0);
        event.preventDefault();
        if (visible) {
          visible.focus();
        } else if (window.matchMedia('(min-width: 64rem)').matches) {
          setCompactSearchOpen(true);
        } else {
          if (corporatePreview) focusMobileSearch.current = true;
          else setMobileSearch(true);
          setMobileOpen(true);
        }
        setActiveMenu(null);
        setNotificationsOpen(false);
        return;
      }
      if (event.key === 'Escape') {
        focusMobileSearch.current = false;
        setActiveMenu(null);
        setMobileOpen(false);
        setCompactSearchOpen(false);
        if (compactSearchOpen) compactSearchTrigger.current?.focus();
        else if (mobileOpen) (mobileSearch ? mobileSearchTrigger : mobileTrigger).current?.focus();
        else if (activeMenu) menuTrigger.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [activeMenu, compactSearchOpen, corporatePreview, mobileOpen, mobileSearch]);

  const closeMenus = () => {
    setActiveMenu(null);
    setMobileOpen(false);
    setMobileSearch(false);
    setNotificationsOpen(false);
    setCompactSearchOpen(false);
  };

  const showNotifications = useCallback((open: boolean) => {
    setNotificationsOpen(open);
    if (open) {
      setMobileOpen(false);
      setActiveMenu(null);
      setCompactSearchOpen(false);
    }
  }, []);

  const handleHome = () => {
    closeMenus();
    onHome();
  };
  const handleCatalog = () => {
    closeMenus();
    (onCatalog ?? onHome)();
  };

  const handleSelect = (course: Course, tab: CourseTabId = 'tm1-7') => {
    onSelectCourse(course, tab);
    closeMenus();
  };

  const handleSelectMaterial = (course: Course, tm: number) => {
    closeMenus();
    onSelectMaterial?.(course, tm);
  };
  const searchProps = { onSelectCourse: handleSelect, onSelectMaterial: onSelectMaterial ? handleSelectMaterial : undefined };

  const toggleMenu = (menu: Exclude<NavMenu, null>, trigger: HTMLButtonElement) => {
    setNotificationsOpen(false);
    setCompactSearchOpen(false);
    menuTrigger.current = trigger;
    const toggleDesktopGroup = !corporatePreview && !mobileOpen && activeMenu !== null;
    setActiveMenu(activeMenu === menu || toggleDesktopGroup ? null : menu);
  };

  const openMobilePanel = (search: boolean) => {
    if (mobileOpen && mobileSearch === search) {
      closeMenus();
      return;
    }
    setMobileOpen(true);
    setMobileSearch(search);
    setActiveMenu(null);
    setNotificationsOpen(false);
    setCompactSearchOpen(false);
  };

  const backToMobileMenu = () => {
    const previousTrigger = `#navbar-mobile-${activeMenu}`;
    setActiveMenu(null);
    requestAnimationFrame(() => navRef.current?.querySelector<HTMLButtonElement>(previousTrigger)?.focus({ preventScroll: true }));
  };

  const islandPanel = notificationsOpen ? 'notifications' : activeMenu ? 'mega' : mobileOpen ? 'mobile' : compactSearchOpen ? 'search' : undefined;
  const megaPanelId = mobileOpen && corporatePreview ? 'navbar-mobile-panel' : 'navbar-quick-panel';

  return (
    <nav
      ref={navRef}
      data-scrolled={corporatePreview && isScrolled || undefined}
      data-nav-island={corporatePreview || undefined}
      data-island-panel={corporatePreview ? islandPanel : undefined}
      aria-label="Navigasi utama"
      data-study-nav={!corporatePreview || undefined}
      data-study-open={activeMenu || mobileOpen || undefined}
      className={`fixed inset-x-0 top-0 z-[90] w-full border-b ${
        corporatePreview ? 'border-line bg-surface transition-all duration-300' : ''
      }`}
    >
      {!corporatePreview && (activeMenu || mobileOpen) && <div className="ah-menu-shade" aria-hidden="true" onClick={closeMenus} />}
      <div className="nav-menu-container mx-auto w-full max-w-[90rem] px-3 sm:px-5 lg:px-6 xl:px-8">
        <div ref={islandRow} className="corporate-island-row flex items-center justify-between gap-3">
          <div className="ah-nav-identity">
            <button onClick={handleHome} className="corporate-island-brand group flex min-h-11 min-w-0 shrink cursor-pointer items-center gap-1.5 text-left md:shrink-0 md:gap-3" type="button" aria-label="AkuntansiHub, beranda">
              {corporatePreview ? <span className="archive-wordmark">AkuntansiHub</span>
                : isHome ? <img src="/brand/akuntansihub-icon.svg" className="ah-nav-mark" width={32} height={32} alt="" />
                  : <HomeWordmark decorative />}
            </button>
          </div>

          <div className="corporate-island-content flex min-w-0 flex-1 items-center justify-end gap-2 lg:gap-3">
            <div className="corporate-island-links hidden shrink-0 items-center gap-0.5 lg:flex">
              {isHome ? <a href={corporatePreview ? "#course-catalog" : "#katalog-semester"} className="global-nav-link" onClick={closeMenus}>Katalog</a> : <NavBtn label="Katalog" onClick={handleCatalog} isActive={inCatalog} current="location" />}

              <div className="relative" id="tour-materi">
                <NavBtn
                  label={corporatePreview ? 'Materi & Soal' : 'Belajar'}
                  isActive={corporatePreview ? activeMenu === 'materi' : activeMenu !== null && !mobileOpen}
                  controls={megaPanelId}
                  onClick={event => toggleMenu('materi', event.currentTarget)}
                />
              </div>

              {corporatePreview && <div className="relative">
                <NavBtn
                  label="Kuis"
                  isActive={activeMenu === 'quiz'}
                  controls={megaPanelId}
                  onClick={event => toggleMenu('quiz', event.currentTarget)}
                />
              </div>}

              {corporatePreview && <div className="relative">
                <NavBtn
                  label="Laporan"
                  isActive={activeMenu === 'laporan'}
                  controls={megaPanelId}
                  onClick={event => toggleMenu('laporan', event.currentTarget)}
                />
              </div>}



              {onSelectOpportunities && !corporatePreview && (
                <NavBtn label="Peluang" isActive={isOpportunities} onClick={() => { closeMenus(); onSelectOpportunities(); }} />
              )}
              {onSelectGuide && (
                <div className="relative">
                  <NavBtn
                    label="Panduan"
                    onClick={() => { closeMenus(); onSelectGuide(); }}
                    isActive={isGuide}
                  />
                </div>
              )}
            </div>

            <div className={`navbar-search-desktop relative hidden min-w-0 w-auto shrink lg:block ${corporatePreview ? 'xl:w-[clamp(14rem,20vw,19rem)]' : ''}`} id="tour-search">
              {corporatePreview && <div className="hidden xl:block"><SearchBar {...searchProps} /></div>}
              {(!corporatePreview || isHome) && (
                <>
                  <button
                    ref={compactSearchTrigger}
                    type="button"
                    className={`navbar-compact-search-trigger hidden h-11 w-11 items-center justify-center rounded-full hover:bg-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus lg:inline-flex ${corporatePreview ? 'xl:hidden' : 'ah-nav-search-button'}`}
                    aria-label="Cari mata kuliah atau materi"
                    aria-expanded={compactSearchOpen}
                    aria-controls={compactSearchOpen ? 'navbar-compact-search' : undefined}
                    onClick={() => {
                      setActiveMenu(null);
                      setNotificationsOpen(false);
                      setCompactSearchOpen(value => !value);
                    }}
                  >
                    <Search size={18} aria-hidden="true" />
                    {!corporatePreview && <span>Cari materi</span>}
                  </button>
                  {compactSearchOpen && (
                    <div ref={compactSearchPanel} id="navbar-compact-search" className={`navbar-compact-search-panel absolute right-0 top-full z-50 mt-2 w-[22rem] rounded-xl border border-line bg-surface p-2 shadow-md ${corporatePreview ? 'xl:hidden' : ''}`}>
                      <SearchBar {...searchProps} />
                    </div>
                  )}
                </>
              )}
            </div>

            <div className="corporate-island-controls flex shrink-0 items-center gap-1.5 sm:gap-2" id="tour-theme-wrapper">
              <div className="corporate-island-account hidden items-center lg:flex">
                {!loading && (
                  user ? (
                    <button type="button" onClick={() => { closeMenus(); setProfileModalOpen(true); }} className="ah-nav-profile" aria-label={`Buka profil ${profileName}`}>
                      <UserCircle2 size={18} aria-hidden="true" />
                      <span>{profileName}</span>
                    </button>
                  ) : (
                    <button onClick={() => { closeMenus(); signIn(); }} className="ah-nav-account text-sm font-semibold text-white bg-[#182632] hover:bg-[#263b4d] dark:bg-accent dark:text-gray-950 dark:hover:bg-blue-300 px-4 py-1.5 rounded-full transition shadow-sm">
                      Masuk
                    </button>
                  )
                )}
              </div>
              {deferredPrompt && corporatePreview && (
                <button
                  onClick={handleInstallClick}
                  className="hidden items-center gap-1.5 rounded-full border border-accent bg-surface px-3 py-1.5 text-sm font-semibold text-accent transition-colors hover:bg-accent/10 md:flex"
                  title="Install Aplikasi (Offline)"
                >
                  <Download size={14} />
                  <span>Install</span>
                </button>
              )}
              <CorporateNotifications open={notificationsOpen} onOpenChange={showNotifications} />
              <ThemeSwitch theme={theme} onToggleTheme={onToggleTheme} variant={isQuietThemeControl ? 'quiet' : 'legacy'} />
              {corporatePreview && <button
                ref={mobileTrigger}
                type="button"
                className="stage9-mobile-toggle lg:hidden"
                onClick={() => {
                  setMobileOpen((value) => !value);
                  setActiveMenu(null);
                  setNotificationsOpen(false);
                  setCompactSearchOpen(false);
                }}
                aria-label={mobileOpen ? 'Tutup navigasi' : 'Buka navigasi'}
                aria-expanded={mobileOpen}
                aria-controls="navbar-mobile-panel"
              >
                {corporatePreview ? (
                  <span className="corporate-menu-icon" aria-hidden="true"><i /><i /><i /></span>
                ) : mobileOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
              </button>}
            </div>
          </div>
        </div>

        {!corporatePreview && (
          <div className="ah-phone-bar" data-opportunities-link={Boolean(onSelectOpportunities) || undefined} aria-label="Akses cepat">
            <button type="button" onClick={handleHome} aria-current={isHome ? 'page' : undefined}>
              <span className="ah-phone-icon"><House size={21} aria-hidden="true" /></span> Beranda
            </button>
            {isHome
              ? <a href="#katalog-semester" onClick={closeMenus}>
                <span className="ah-phone-icon"><LibraryBig size={21} aria-hidden="true" /></span> Katalog
              </a>
              : <button type="button" onClick={handleCatalog} aria-current={inCatalog ? 'location' : undefined}>
                <span className="ah-phone-icon"><LibraryBig size={21} aria-hidden="true" /></span> Katalog
              </button>}
            {onSelectOpportunities && (
              <button type="button" aria-current={isOpportunities ? 'page' : undefined} onClick={() => { closeMenus(); onSelectOpportunities(); }}>
                <span className="ah-phone-icon"><Compass size={21} aria-hidden="true" /></span> Peluang
              </button>
            )}
            <button ref={mobileSearchTrigger} id="tour-cari-mobile" type="button" onClick={() => openMobilePanel(true)}
              aria-expanded={mobileOpen && mobileSearch} aria-controls={mobileOpen && mobileSearch ? 'navbar-mobile-panel' : undefined}>
              <span className="ah-phone-icon"><Search size={21} aria-hidden="true" /></span> Cari
            </button>
            <button ref={mobileTrigger} id="tour-menu-mobile" type="button" onClick={() => openMobilePanel(false)}
              aria-expanded={mobileOpen && !mobileSearch} aria-controls={mobileOpen && !mobileSearch ? activeMenu ? megaPanelId : 'navbar-mobile-panel' : undefined}>
              <span className="ah-phone-icon">{mobileOpen && !mobileSearch ? <X size={21} aria-hidden="true" /> : <Menu size={21} aria-hidden="true" />}</span> Menu
            </button>
          </div>
        )}

        {mobileOpen && !activeMenu && (
          <section ref={mobilePanel} tabIndex={-1} className="stage9-mobile-panel ah-nav-index lg:hidden" id="navbar-mobile-panel"
            data-mobile-search={mobileSearch || undefined} aria-label={mobileSearch ? 'Cari materi' : 'Menu utama'}>
            {!corporatePreview && <div className="ah-phone-sheet-heading">
              <p>{mobileSearch ? 'Cari materi' : 'Menu belajar'}</p>
              <button type="button" aria-label="Tutup panel" onClick={() => {
                (mobileSearch ? mobileSearchTrigger : mobileTrigger).current?.focus();
                closeMenus();
              }}><X size={20} aria-hidden="true" /></button>
            </div>}
            {(mobileSearch || corporatePreview) && <div id="tour-search-mobile">
              <SearchBar {...searchProps} />
            </div>}
            {!mobileSearch && <>
            {deferredPrompt && (
              <NavBtn label="Pasang aplikasi" onClick={handleInstallClick} compact />
            )}
            {corporatePreview && (isHome ? <a className="archive-mobile-link" href={corporatePreview ? "#course-catalog" : "#katalog-semester"} onClick={closeMenus}>
              Pilih semester {corporatePreview && <ArrowDownRight size={18} aria-hidden="true" />}
            </a> : <NavBtn label="Katalog semester" onClick={handleCatalog} compact />)}
            {isHome && !corporatePreview && <a className="archive-mobile-link" href="#ruang-belajar" onClick={closeMenus}>Ruang belajar <ArrowUpRight size={17} /></a>}
            <NavBtn id="navbar-mobile-materi" label="Materi & Soal" isActive={activeMenu === 'materi'} controls={megaPanelId} onClick={event => toggleMenu('materi', event.currentTarget)} compact />
            <NavBtn id="navbar-mobile-quiz" label="Kuis" isActive={activeMenu === 'quiz'} controls={megaPanelId} onClick={event => toggleMenu('quiz', event.currentTarget)} compact />
            <NavBtn id="navbar-mobile-laporan" label="Laporan" isActive={activeMenu === 'laporan'} controls={megaPanelId} onClick={event => toggleMenu('laporan', event.currentTarget)} compact />
            <NavBtn id="navbar-mobile-tools" label="Alat belajar" controls={megaPanelId} onClick={event => toggleMenu('tools', event.currentTarget)} compact />
            {onSelectGuide && <NavBtn label="Panduan belajar" onClick={() => { closeMenus(); onSelectGuide(); }} compact isActive={isGuide} />}
            
            <div className="corporate-menu-account mt-4 border-t border-gray-200 pt-4 dark:border-gray-700">
              {!loading && (
                user ? (
                  <button type="button" onClick={() => { closeMenus(); setProfileModalOpen(true); }} className="ah-nav-profile" aria-label={`Buka profil ${profileName}`}>
                    <UserCircle2 size={18} aria-hidden="true" />
                    <span>{profileName}</span>
                  </button>
                ) : (
                  <button onClick={() => { signIn(); setMobileOpen(false); }} className="ah-nav-account w-full text-center text-sm font-semibold text-white bg-[#182632] hover:bg-[#263b4d] dark:bg-accent dark:text-gray-950 dark:hover:bg-blue-300 px-4 py-2 rounded-lg transition shadow-sm">
                    Masuk / Daftar
                  </button>
                )
              )}
            </div>
            </>}
          </section>
        )}

        {activeMenu && (
          <div ref={megaPanel} className={corporatePreview ? 'corporate-island-mega' : 'ah-nav-mega'}
            id={megaPanelId}
              data-study-menu={!corporatePreview ? activeMenu : undefined}
            role="region"
            aria-label={corporatePreview || mobileOpen ? menuLabels[activeMenu] : 'Belajar'}
            tabIndex={-1}
          >
            {!corporatePreview && !mobileOpen && (
              <section className="ah-nav-study-sections" aria-label="Bagian belajar">
                {studySections.map(section => (
                  <button
                    key={section}
                    type="button"
                    aria-pressed={activeMenu === section}
                    onClick={() => setActiveMenu(section)}
                  >
                    {menuLabels[section]}
                  </button>
                ))}
                {deferredPrompt && (
                  <button type="button" className="ah-nav-install" onClick={handleInstallClick}>
                    <Download size={16} aria-hidden="true" /> Pasang aplikasi
                  </button>
                )}
              </section>
            )}
            {mobileOpen && (
              <button type="button" className="corporate-island-back flex min-h-11 items-center gap-2 rounded-lg px-3 text-sm font-semibold hover:bg-elevated" onClick={backToMobileMenu}>
                <ArrowLeft size={17} aria-hidden="true" /> Menu utama
              </button>
            )}
            {activeMenu === 'materi' && <MegaMenu onSelect={handleSelect} />}
            {activeMenu === 'quiz' && <QuizMegaMenu onSelect={handleSelect} />}
            {activeMenu === 'tools' && (
              <ul className="grid gap-1 lg:grid-cols-2">
                {studyTools.map(({ event, icon: Icon, label }) => (
                  <li key={event}>
                    <button
                      type="button"
                      className="flex min-h-11 w-full items-center gap-3 rounded-lg px-3 py-2 text-left text-sm font-semibold hover:bg-elevated focus-visible:outline focus-visible:outline-2 focus-visible:outline-focus"
                      onClick={() => {
                        closeMenus();
                        window.dispatchEvent(new Event(event));
                      }}
                    >
                      <Icon size={17} aria-hidden="true" /> {label}
                    </button>
                  </li>
                ))}
              </ul>
            )}
            {activeMenu === 'laporan' && (
              <LaporanMegaMenu onSelectReport={(reportId) => {
                onSelectReport(reportId);
                closeMenus();
              }} />
            )}
          </div>
        )}
      </div>
      
      <ProfileModal isOpen={profileModalOpen} onClose={() => setProfileModalOpen(false)} />
    </nav>
  );
}

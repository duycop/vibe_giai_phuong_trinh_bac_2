import React, { useEffect, useState } from 'react';
import {
  BookOpen,
  Calculator,
  Code2,
  Download,
  Moon,
  Sun,
  UserCircle2,
  X,
} from 'lucide-react';
import { AuthorView } from './components/AuthorView';
import { IntroView } from './components/IntroView';
import { KotlinExplorer } from './components/KotlinExplorer';
import { SolverView } from './components/SolverView';
import { ANDROID_PROJECT_FILES } from './data/androidFiles';
import { AppLocale, TRANSLATIONS, detectDefaultLocale } from './i18n/translations';
import { buildZipBlob } from './utils/zipBuilder';

type ScreenTab = 'intro' | 'solver' | 'author';

export default function App() {
  const [locale, setLocale] = useState<AppLocale>(() => detectDefaultLocale());
  const [activeTab, setActiveTab] = useState<ScreenTab>('intro');
  const [selectedFileId, setSelectedFileId] = useState<string>('intro_screen');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [showMobileCode, setShowMobileCode] = useState<boolean>(false);

  const t = TRANSLATIONS[locale];

  const destinations = [
    {
      id: 'intro' as const,
      title: t.titleIntro,
      navLabel: t.navIntro,
      kotlinFileId: 'intro_screen',
      icon: BookOpen,
    },
    {
      id: 'solver' as const,
      title: t.titleSolver,
      navLabel: t.navSolver,
      kotlinFileId: 'solver_screen',
      icon: Calculator,
    },
    {
      id: 'author' as const,
      title: t.titleAuthor,
      navLabel: t.navAuthor,
      kotlinFileId: 'author_screen',
      icon: UserCircle2,
    },
  ];

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const currentDestination =
    destinations.find((d) => d.id === activeTab) ?? destinations[0];

  const handleSelectTab = (tab: ScreenTab) => {
    setActiveTab(tab);
    const dest = destinations.find((d) => d.id === tab);
    if (dest) {
      setSelectedFileId(dest.kotlinFileId);
    }
  };

  const handleDownloadZip = () => {
    const blob = buildZipBlob(
      ANDROID_PROJECT_FILES.map((file) => ({
        path: `QuadraticSolver/${file.path}`,
        content: file.content,
      }))
    );
    const url = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = url;
    anchor.download = 'QuadraticSolver-Android-Kotlin.zip';
    document.body.appendChild(anchor);
    anchor.click();
    anchor.remove();
    URL.revokeObjectURL(url);
  };

  const toggleLocale = () => {
    setLocale((prev) => (prev === 'en' ? 'vi' : 'en'));
  };

  const renderScreenContent = () => {
    switch (activeTab) {
      case 'intro':
        return <IntroView locale={locale} onStartSolving={() => handleSelectTab('solver')} />;
      case 'solver':
        return <SolverView locale={locale} />;
      case 'author':
        return (
          <AuthorView
            locale={locale}
            onOpenKotlinSource={() => {
              setSelectedFileId('author_screen');
              setShowMobileCode(true);
            }}
          />
        );
    }
  };

  return (
    <div id="top" className="min-h-screen bg-[#F4F6FA] text-[#191C20] dark:bg-[#0D1017] dark:text-[#E2E2E9]">
      {/* Desktop 3-Zone Top Bar */}
      <header className="hidden border-b border-slate-200 bg-white/95 backdrop-blur-md lg:block dark:border-slate-800 dark:bg-[#151821]/95">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-3.5">
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            QuadSolve Android
          </a>

          <nav className="flex items-center gap-6" aria-label="Screen navigation">
            {destinations.map((dest) => {
              const active = activeTab === dest.id;
              return (
                <button
                  key={dest.id}
                  type="button"
                  onClick={() => handleSelectTab(dest.id)}
                  className={`shrink-0 whitespace-nowrap border-b-2 py-1 text-sm font-medium transition-colors ${
                    active
                      ? 'border-[#005AC1] text-[#005AC1] dark:border-[#ADC6FF] dark:text-[#ADC6FF]'
                      : 'border-transparent text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-slate-100'
                  }`}
                >
                  {dest.navLabel}
                </button>
              );
            })}
          </nav>

          <button
            type="button"
            onClick={handleDownloadZip}
            className="flex shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-[#005AC1] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004A9E] dark:bg-[#ADC6FF] dark:text-[#002E69] dark:hover:bg-[#97B5FA]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>{t.downloadZip}</span>
          </button>
        </div>
      </header>

      {/* Mobile Compact Top App Bar (< lg) */}
      <header className="sticky top-0 z-30 flex h-12 items-center justify-between border-b border-slate-200 bg-[#F8FAFD]/95 px-2 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-[#111318]/95">
        <div className="flex items-center">
          <button
            type="button"
            onClick={() => setIsDark((prev) => !prev)}
            aria-label="Toggle theme"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
          </button>
        </div>

        <h1 className="truncate px-2 text-base font-semibold text-slate-900 dark:text-slate-100">
          {currentDestination.title}
        </h1>

        <div className="flex items-center">
          <button
            type="button"
            onClick={toggleLocale}
            aria-label="Switch language"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full font-mono text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            {locale.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setShowMobileCode(true)}
            aria-label="View Kotlin code"
            className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#005AC1] transition-colors hover:bg-[#D8E2FF]/60 dark:text-[#ADC6FF] dark:hover:bg-[#004494]/50"
          >
            <Code2 className="h-5 w-5" />
          </button>
        </div>
      </header>

      {/* Main Content Layout */}
      <main className="mx-auto max-w-7xl lg:px-6 lg:py-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[420px_1fr] lg:items-start">
          {/* Android Material Design 3 App Viewport */}
          <section
            aria-label="Android Material Design 3 App"
            className="pb-16 lg:overflow-hidden lg:rounded-[28px] lg:border lg:border-slate-200 lg:bg-[#F8FAFD] lg:pb-0 lg:shadow-sm dark:lg:border-slate-800 dark:lg:bg-[#111318]"
          >
            {/* Desktop Android CenterAlignedTopAppBar */}
            <div className="hidden h-14 items-center justify-between border-b border-slate-200 bg-[#F8FAFD] px-2 lg:flex dark:border-slate-800 dark:bg-[#111318]">
              <button
                type="button"
                onClick={toggleLocale}
                aria-label="Switch preview language"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full font-mono text-xs font-semibold text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {locale.toUpperCase()}
              </button>
              <h1 className="truncate px-2 text-base font-semibold text-slate-900 dark:text-slate-100">
                {currentDestination.title}
              </h1>
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label="Toggle theme"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800"
              >
                {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
              </button>
            </div>

            {/* Active Screen Content */}
            <div className="lg:h-[620px] lg:overflow-y-auto">
              {renderScreenContent()}
            </div>

            {/* Desktop Material Design 3 NavigationBar */}
            <nav
              aria-label="Android Bottom Navigation"
              className="hidden h-16 grid-cols-3 border-t border-slate-200 bg-[#F3F5FA] lg:grid dark:border-slate-800 dark:bg-[#191D26]"
            >
              {destinations.map((dest) => {
                const Icon = dest.icon;
                const active = activeTab === dest.id;
                return (
                  <button
                    key={dest.id}
                    type="button"
                    onClick={() => handleSelectTab(dest.id)}
                    className="flex flex-col items-center justify-center gap-1 py-1.5 text-xs transition-colors focus-visible:outline-2 focus-visible:outline-offset-[-2px] focus-visible:outline-[#005AC1]"
                  >
                    <span
                      className={`flex h-7 w-14 items-center justify-center rounded-full transition-colors ${
                        active
                          ? 'bg-[#D8E2FF] text-[#001A41] dark:bg-[#004494] dark:text-[#D8E2FF]'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      <Icon className="h-5 w-5" />
                    </span>
                    <span
                      className={`whitespace-nowrap text-[11px] font-medium ${
                        active
                          ? 'text-[#001A41] dark:text-[#D8E2FF]'
                          : 'text-slate-600 dark:text-slate-400'
                      }`}
                    >
                      {dest.navLabel}
                    </span>
                  </button>
                );
              })}
            </nav>
          </section>

          {/* Desktop Kotlin & Material 3 Project Explorer */}
          <section className="hidden min-w-0 lg:block">
            <KotlinExplorer
              selectedFileId={selectedFileId}
              onSelectFile={setSelectedFileId}
              onDownloadZip={handleDownloadZip}
            />
          </section>
        </div>
      </main>

      {/* Mobile Fixed Material Design 3 Bottom NavigationBar */}
      <nav
        aria-label="Mobile Bottom Navigation"
        className="fixed bottom-0 left-0 right-0 z-30 grid h-[60px] grid-cols-3 border-t border-slate-200 bg-[#F3F5FA]/95 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-[#191D26]/95"
      >
        {destinations.map((dest) => {
          const Icon = dest.icon;
          const active = activeTab === dest.id;
          return (
            <button
              key={dest.id}
              type="button"
              onClick={() => handleSelectTab(dest.id)}
              className="flex min-h-[48px] flex-col items-center justify-center gap-0.5 transition-colors"
            >
              <span
                className={`flex h-6 w-12 items-center justify-center rounded-full transition-colors ${
                  active
                    ? 'bg-[#D8E2FF] text-[#001A41] dark:bg-[#004494] dark:text-[#D8E2FF]'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                <Icon className="h-[18px] w-[18px]" />
              </span>
              <span
                className={`whitespace-nowrap text-[11px] font-medium ${
                  active
                    ? 'text-[#001A41] dark:text-[#D8E2FF]'
                    : 'text-slate-600 dark:text-slate-400'
                }`}
              >
                {dest.navLabel}
              </span>
            </button>
          );
        })}
      </nav>

      {/* Mobile Bottom Sheet Modal for Android Kotlin Source Code */}
      {showMobileCode && (
        <div
          className="fixed inset-0 z-50 flex flex-col justify-end bg-black/50 backdrop-blur-xs lg:hidden"
          role="dialog"
          aria-modal="true"
          aria-label={t.mobileCodeTitle}
        >
          <div className="flex max-h-[88vh] flex-col overflow-hidden rounded-t-3xl bg-white dark:bg-[#151821]">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                {t.mobileCodeTitle}
              </span>
              <button
                type="button"
                onClick={() => setShowMobileCode(false)}
                aria-label="Close"
                className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-slate-600 hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                <X className="h-5 w-5" />
              </button>
            </div>
            <div className="min-h-0 flex-1 overflow-y-auto p-3">
              <KotlinExplorer
                selectedFileId={selectedFileId}
                onSelectFile={setSelectedFileId}
                onDownloadZip={handleDownloadZip}
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

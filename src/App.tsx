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
import { buildZipBlob } from './utils/zipBuilder';

type ScreenTab = 'intro' | 'solver' | 'author';

interface NavDestination {
  id: ScreenTab;
  title: string;
  navLabel: string;
  kotlinFileId: string;
  icon: React.ComponentType<{ className?: string }>;
}

const DESTINATIONS: NavDestination[] = [
  {
    id: 'intro',
    title: 'Giới thiệu bài toán',
    navLabel: 'Giới thiệu',
    kotlinFileId: 'intro_screen',
    icon: BookOpen,
  },
  {
    id: 'solver',
    title: 'Giải phương trình bậc hai',
    navLabel: 'Giải toán',
    kotlinFileId: 'solver_screen',
    icon: Calculator,
  },
  {
    id: 'author',
    title: 'Thông tin tác giả',
    navLabel: 'Tác giả',
    kotlinFileId: 'author_screen',
    icon: UserCircle2,
  },
];

export default function App() {
  const [activeTab, setActiveTab] = useState<ScreenTab>('intro');
  const [selectedFileId, setSelectedFileId] = useState<string>('intro_screen');
  const [isDark, setIsDark] = useState<boolean>(false);
  const [showMobileCode, setShowMobileCode] = useState<boolean>(false);

  useEffect(() => {
    const root = document.documentElement;
    if (isDark) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDark]);

  const currentDestination =
    DESTINATIONS.find((d) => d.id === activeTab) ?? DESTINATIONS[0];

  const handleSelectTab = (tab: ScreenTab) => {
    setActiveTab(tab);
    const dest = DESTINATIONS.find((d) => d.id === tab);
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

  const renderScreenContent = () => {
    switch (activeTab) {
      case 'intro':
        return <IntroView onStartSolving={() => handleSelectTab('solver')} />;
      case 'solver':
        return <SolverView />;
      case 'author':
        return (
          <AuthorView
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
          {/* Zone 1: Single-element Brand Wordmark */}
          <a
            href="#top"
            className="shrink-0 whitespace-nowrap text-lg font-bold tracking-tight text-slate-900 dark:text-slate-100"
          >
            QuadSolve Android
          </a>

          {/* Zone 2: Concise Screen Navigation Links */}
          <nav className="flex items-center gap-6" aria-label="Điều hướng màn hình">
            {DESTINATIONS.map((dest) => {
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

          {/* Zone 3: Single Primary CTA */}
          <button
            type="button"
            onClick={handleDownloadZip}
            className="flex shrink-0 whitespace-nowrap items-center gap-2 rounded-lg bg-[#005AC1] px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-[#004A9E] dark:bg-[#ADC6FF] dark:text-[#002E69] dark:hover:bg-[#97B5FA]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Tải Project (.zip)</span>
          </button>
        </div>
      </header>

      {/* Mobile Compact Top App Bar (< lg) */}
      <header className="sticky top-0 z-30 flex h-12 items-center justify-between border-b border-slate-200 bg-[#F8FAFD]/95 px-3 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-[#111318]/95">
        <button
          type="button"
          onClick={() => setIsDark((prev) => !prev)}
          aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-200/70 dark:text-slate-200 dark:hover:bg-slate-800"
        >
          {isDark ? <Sun className="h-5 w-5" /> : <Moon className="h-5 w-5" />}
        </button>

        <h1 className="truncate px-2 text-base font-semibold text-slate-900 dark:text-slate-100">
          {currentDestination.title}
        </h1>

        <button
          type="button"
          onClick={() => setShowMobileCode(true)}
          aria-label="Xem mã nguồn Kotlin"
          className="flex min-h-[44px] min-w-[44px] items-center justify-center rounded-full text-[#005AC1] transition-colors hover:bg-[#D8E2FF]/60 dark:text-[#ADC6FF] dark:hover:bg-[#004494]/50"
        >
          <Code2 className="h-5 w-5" />
        </button>
      </header>

      {/* Main Content Layout */}
      <main className="mx-auto max-w-7xl lg:px-6 lg:py-6">
        <div className="grid grid-cols-1 gap-8 lg:grid-cols-[420px_1fr] lg:items-start">
          {/* Android Material Design 3 App Viewport */}
          <section
            aria-label="Giao diện ứng dụng Android Material Design 3"
            className="pb-16 lg:overflow-hidden lg:rounded-[28px] lg:border lg:border-slate-200 lg:bg-[#F8FAFD] lg:pb-0 lg:shadow-sm dark:lg:border-slate-800 dark:lg:bg-[#111318]"
          >
            {/* Desktop Android CenterAlignedTopAppBar */}
            <div className="hidden h-14 items-center justify-between border-b border-slate-200 bg-[#F8FAFD] px-3 lg:flex dark:border-slate-800 dark:bg-[#111318]">
              <span className="w-11" aria-hidden="true" />
              <h1 className="truncate text-base font-semibold text-slate-900 dark:text-slate-100">
                {currentDestination.title}
              </h1>
              <button
                type="button"
                onClick={() => setIsDark((prev) => !prev)}
                aria-label={isDark ? 'Chuyển sang giao diện sáng' : 'Chuyển sang giao diện tối'}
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
              aria-label="Thanh điều hướng Android"
              className="hidden h-16 grid-cols-3 border-t border-slate-200 bg-[#F3F5FA] lg:grid dark:border-slate-800 dark:bg-[#191D26]"
            >
              {DESTINATIONS.map((dest) => {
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
        aria-label="Điều hướng chính trên di động"
        className="fixed bottom-0 left-0 right-0 z-30 grid h-[60px] grid-cols-3 border-t border-slate-200 bg-[#F3F5FA]/95 backdrop-blur-md lg:hidden dark:border-slate-800 dark:bg-[#191D26]/95"
      >
        {DESTINATIONS.map((dest) => {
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
          aria-label="Mã nguồn Android Kotlin"
        >
          <div className="flex max-h-[88vh] flex-col overflow-hidden rounded-t-3xl bg-white dark:bg-[#151821]">
            <div className="flex items-center justify-between border-b border-slate-200 px-4 py-3 dark:border-slate-800">
              <span className="text-sm font-semibold text-slate-900 dark:text-slate-100">
                Dự án Android Kotlin
              </span>
              <button
                type="button"
                onClick={() => setShowMobileCode(false)}
                aria-label="Đóng cửa sổ mã nguồn"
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

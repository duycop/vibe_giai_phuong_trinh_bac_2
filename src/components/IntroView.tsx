import React, { useState } from 'react';
import { ArrowRight, BookOpen, Compass } from 'lucide-react';
import { AppLocale, TRANSLATIONS } from '../i18n/translations';

interface IntroViewProps {
  locale: AppLocale;
  onStartSolving: () => void;
}

export const IntroView: React.FC<IntroViewProps> = ({ locale, onStartSolving }) => {
  const [imgError, setImgError] = useState(false);
  const t = TRANSLATIONS[locale];

  return (
    <div className="space-y-5 p-4 pb-6">
      {/* Hero Visual Card */}
      <div className="overflow-hidden rounded-3xl bg-[#D8E2FF]/70 dark:bg-[#004494]/40">
        <div className="relative h-40 w-full overflow-hidden bg-slate-100 dark:bg-slate-800">
          {!imgError ? (
            <img
              src="/src/assets/images/parabola_geometry_hero_1797467906955.jpg"
              alt={t.introHeroTitle}
              referrerPolicy="no-referrer"
              onError={() => setImgError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#D8E2FF] to-[#EEF2FF] dark:from-[#002E69] dark:to-[#111318]">
              <Compass className="h-10 w-10 text-[#005AC1] dark:text-[#ADC6FF]" />
            </div>
          )}
          <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/25 to-transparent" />
          <div className="absolute bottom-3 left-4 right-4 text-white">
            <p className="text-xs font-medium text-white/85">{t.introKicker}</p>
            <h2 className="mt-0.5 text-lg font-semibold leading-snug">{t.introHeroTitle}</h2>
          </div>
        </div>

        <div className="space-y-3 p-4">
          <div className="rounded-2xl bg-white px-4 py-3 text-center shadow-xs dark:bg-[#191D26]">
            <div className="font-mono text-lg font-semibold tracking-tight text-[#005AC1] dark:text-[#ADC6FF]">
              ax² + bx + c = 0 (a ≠ 0)
            </div>
          </div>
          <p className="text-sm leading-relaxed text-[#001A41] dark:text-[#D8E2FF]">
            {t.introSummary}
          </p>
        </div>
      </div>

      {/* Discriminant Rules Section */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#191D26]">
        <div className="mb-3 flex items-center gap-2">
          <BookOpen className="h-4 w-4 text-[#005AC1] dark:text-[#ADC6FF]" />
          <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
            {t.introCasesHeading}
          </h3>
        </div>

        <div className="divide-y divide-slate-100 dark:divide-slate-800">
          {t.cases.map((item) => (
            <div key={item.condition} className="flex items-start gap-3 py-3 first:pt-1 last:pb-1">
              <span className="w-14 shrink-0 font-mono text-sm font-semibold text-[#005AC1] tabular-nums dark:text-[#ADC6FF]">
                {item.condition}
              </span>
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium text-slate-900 dark:text-slate-100">
                  {item.title}
                </p>
                <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
                  {item.detail}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Viète & Parabola Geometry */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#191D26]">
        <h3 className="text-sm font-semibold text-slate-900 dark:text-slate-100">
          {t.introGeometryHeading}
        </h3>
        <div className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
          <p>
            <strong className="font-medium text-slate-800 dark:text-slate-200">
              {t.introVertexLabel}
            </strong>{' '}
            {t.introVertexBody}
          </p>
          <p>
            <strong className="font-medium text-slate-800 dark:text-slate-200">
              {t.introVieteLabel}
            </strong>{' '}
            {t.introVieteBody}
          </p>
        </div>
      </section>

      {/* Primary Material 3 CTA */}
      <button
        type="button"
        onClick={onStartSolving}
        className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-[#005AC1] px-6 py-3 text-sm font-semibold text-white shadow-sm transition-transform active:scale-[0.98] hover:bg-[#004A9E] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005AC1] dark:bg-[#ADC6FF] dark:text-[#002E69] dark:hover:bg-[#97B5FA]"
      >
        <span>{t.introCta}</span>
        <ArrowRight className="h-4 w-4" />
      </button>
    </div>
  );
};

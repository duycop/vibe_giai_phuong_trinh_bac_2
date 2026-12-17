import React, { useMemo, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, RotateCcw } from 'lucide-react';
import { fmtNum, solveQuadratic } from '../utils/quadraticMath';
import { ParabolaGraph } from './ParabolaGraph';

interface Preset {
  id: string;
  label: string;
  a: string;
  b: string;
  c: string;
}

const PRESETS: Preset[] = [
  { id: 'two', label: 'Δ > 0 (2 nghiệm)', a: '1', b: '-3', c: '-4' },
  { id: 'double', label: 'Δ = 0 (Nghiệm kép)', a: '1', b: '-4', c: '4' },
  { id: 'complex', label: 'Δ < 0 (Nghiệm phức)', a: '1', b: '2', c: '5' },
  { id: 'linear', label: 'a = 0 (Bậc nhất)', a: '0', b: '2', c: '-6' },
];

export const SolverView: React.FC = () => {
  const [aStr, setAStr] = useState('1');
  const [bStr, setBStr] = useState('-3');
  const [cStr, setCStr] = useState('-4');

  const parseCoeff = (raw: string) => {
    const parsed = Number(raw);
    return Number.isFinite(parsed) ? parsed : 0;
  };

  const a = parseCoeff(aStr);
  const b = parseCoeff(bStr);
  const c = parseCoeff(cStr);

  const solution = useMemo(() => solveQuadratic(a, b, c), [a, b, c]);

  const handleNumericInput = (setter: (v: string) => void) => (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    if (val === '' || val === '-' || /^-?\d*\.?\d*$/.test(val)) {
      setter(val);
    }
  };

  const applyPreset = (p: Preset) => {
    setAStr(p.a);
    setBStr(p.b);
    setCStr(p.c);
  };

  const resetDefault = () => {
    setAStr('1');
    setBStr('-3');
    setCStr('-4');
  };

  const resultVisuals = {
    two_real: {
      container: 'bg-emerald-50 text-emerald-950 border-emerald-200 dark:bg-emerald-950/40 dark:text-emerald-100 dark:border-emerald-800/70',
      icon: <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-700 dark:text-emerald-400" />,
      heading: 'Hai nghiệm thực phân biệt (Δ > 0)',
    },
    double_real: {
      container: 'bg-amber-50 text-amber-950 border-amber-200 dark:bg-amber-950/40 dark:text-amber-100 dark:border-amber-800/70',
      icon: <Info className="h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />,
      heading: 'Nghiệm kép duy nhất (Δ = 0)',
    },
    complex: {
      container: 'bg-rose-50 text-rose-950 border-rose-200 dark:bg-rose-950/40 dark:text-rose-100 dark:border-rose-800/70',
      icon: <AlertCircle className="h-5 w-5 shrink-0 text-rose-700 dark:text-rose-400" />,
      heading: 'Vô nghiệm thực · 2 nghiệm phức (Δ < 0)',
    },
    linear: {
      container: 'bg-[#D8E2FF]/70 text-[#001A41] border-[#ADC6FF] dark:bg-[#004494]/40 dark:text-[#D8E2FF] dark:border-[#005AC1]/60',
      icon: <Info className="h-5 w-5 shrink-0 text-[#005AC1] dark:text-[#ADC6FF]" />,
      heading: 'Phương trình suy biến bậc nhất (a = 0)',
    },
  }[solution.kind];

  return (
    <div className="space-y-4 p-4 pb-6">
      {/* Interactive Preset Filter Chips */}
      <div className="flex items-center gap-2 overflow-x-auto pb-1">
        {PRESETS.map((preset) => {
          const isActive = aStr === preset.a && bStr === preset.b && cStr === preset.c;
          return (
            <button
              key={preset.id}
              type="button"
              onClick={() => applyPreset(preset)}
              className={`min-h-[38px] shrink-0 whitespace-nowrap rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#005AC1] ${
                isActive
                  ? 'border-[#005AC1] bg-[#D8E2FF] text-[#001A41] dark:border-[#ADC6FF] dark:bg-[#004494] dark:text-[#D8E2FF]'
                  : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50 dark:border-slate-700 dark:bg-[#191D26] dark:text-slate-300 dark:hover:bg-slate-800'
              }`}
            >
              {preset.label}
            </button>
          );
        })}
      </div>

      {/* Coefficient Inputs & Sliders */}
      <section className="space-y-3 rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#191D26]">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <p className="text-xs text-slate-500 dark:text-slate-400">Phương trình hiện tại</p>
            <p className="truncate font-mono text-base font-semibold text-[#005AC1] tabular-nums dark:text-[#ADC6FF]">
              {solution.equation}
            </p>
          </div>
          <button
            type="button"
            onClick={resetDefault}
            aria-label="Đặt lại hệ số mặc định"
            className="flex min-h-[44px] min-w-[44px] shrink-0 items-center justify-center rounded-full text-slate-600 transition-colors hover:bg-slate-100 dark:text-slate-300 dark:hover:bg-slate-800"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>

        <div className="grid grid-cols-3 gap-2.5">
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Hệ số a
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={aStr}
              onChange={handleNumericInput(setAStr)}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 font-mono text-sm font-medium text-slate-900 tabular-nums focus:border-[#005AC1] focus:outline-none dark:border-slate-700 dark:text-slate-100 dark:focus:border-[#ADC6FF]"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Hệ số b
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={bStr}
              onChange={handleNumericInput(setBStr)}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 font-mono text-sm font-medium text-slate-900 tabular-nums focus:border-[#005AC1] focus:outline-none dark:border-slate-700 dark:text-slate-100 dark:focus:border-[#ADC6FF]"
            />
          </label>
          <label className="block">
            <span className="mb-1 block text-xs font-medium text-slate-700 dark:text-slate-300">
              Hệ số c
            </span>
            <input
              type="text"
              inputMode="decimal"
              value={cStr}
              onChange={handleNumericInput(setCStr)}
              className="min-h-[44px] w-full rounded-xl border border-slate-300 bg-transparent px-3 py-2 font-mono text-sm font-medium text-slate-900 tabular-nums focus:border-[#005AC1] focus:outline-none dark:border-slate-700 dark:text-slate-100 dark:focus:border-[#ADC6FF]"
            />
          </label>
        </div>

        <div className="space-y-2 pt-1">
          <div>
            <div className="mb-1 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>Trượt hệ số a (độ mở Parabol)</span>
              <span className="font-mono font-medium tabular-nums">a = {fmtNum(a)}</span>
            </div>
            <input
              type="range"
              min={-5}
              max={5}
              step={0.5}
              value={Math.max(-5, Math.min(5, a))}
              onChange={(e) => setAStr(e.target.value)}
              aria-label="Thanh trượt hệ số a"
              className="h-2 w-full cursor-pointer accent-[#005AC1] dark:accent-[#ADC6FF]"
            />
          </div>
          <div>
            <div className="mb-1 flex items-center justify-between text-xs text-slate-600 dark:text-slate-400">
              <span>Trượt hệ số c (giao điểm Oy)</span>
              <span className="font-mono font-medium tabular-nums">c = {fmtNum(c)}</span>
            </div>
            <input
              type="range"
              min={-8}
              max={8}
              step={0.5}
              value={Math.max(-8, Math.min(8, c))}
              onChange={(e) => setCStr(e.target.value)}
              aria-label="Thanh trượt hệ số c"
              className="h-2 w-full cursor-pointer accent-[#005AC1] dark:accent-[#ADC6FF]"
            />
          </div>
        </div>
      </section>

      {/* Visual Parabola Graph */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#191D26]">
        <h3 className="mb-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
          Đồ thị trực quan y = ax² + bx + c
        </h3>
        <ParabolaGraph a={a} b={b} c={c} solution={solution} />
      </section>

      {/* Semantic Solution Summary */}
      <section className={`rounded-2xl border p-4 ${resultVisuals.container}`}>
        <div className="flex items-start gap-2.5">
          {resultVisuals.icon}
          <div className="min-w-0 flex-1 space-y-2">
            <h3 className="text-sm font-semibold">{resultVisuals.heading}</h3>

            {solution.kind === 'two_real' && solution.x1 !== null && solution.x2 !== null && (
              <div className="grid grid-cols-2 gap-2 pt-1 font-mono tabular-nums">
                <div className="rounded-xl bg-white/75 px-3 py-2 dark:bg-black/25">
                  <span className="block text-[11px] opacity-75">Nghiệm x₁</span>
                  <span className="text-base font-bold">{fmtNum(solution.x1)}</span>
                </div>
                <div className="rounded-xl bg-white/75 px-3 py-2 dark:bg-black/25">
                  <span className="block text-[11px] opacity-75">Nghiệm x₂</span>
                  <span className="text-base font-bold">{fmtNum(solution.x2)}</span>
                </div>
              </div>
            )}

            {solution.kind === 'double_real' && solution.x1 !== null && (
              <div className="rounded-xl bg-white/75 px-3 py-2 font-mono tabular-nums dark:bg-black/25">
                <span className="block text-[11px] opacity-75">Nghiệm kép x₁ = x₂</span>
                <span className="text-base font-bold">{fmtNum(solution.x1)}</span>
              </div>
            )}

            {solution.kind === 'complex' &&
              solution.realPart !== null &&
              solution.imagPart !== null && (
                <div className="rounded-xl bg-white/75 px-3 py-2 font-mono tabular-nums dark:bg-black/25">
                  <span className="block text-[11px] opacity-75">Nghiệm phức liên hợp</span>
                  <span className="text-sm font-bold">
                    x₁,₂ = {fmtNum(solution.realPart)} ± {fmtNum(solution.imagPart)}i
                  </span>
                </div>
              )}

            {solution.kind === 'linear' && (
              <div className="rounded-xl bg-white/75 px-3 py-2 font-mono tabular-nums dark:bg-black/25">
                <span className="text-sm font-bold">
                  {solution.infiniteSolutions
                    ? 'Vô số nghiệm (x ∈ ℝ)'
                    : solution.x1 !== null
                      ? `Nghiệm duy nhất x = ${fmtNum(solution.x1)}`
                      : 'Phương trình vô nghiệm'}
                </span>
              </div>
            )}

            {solution.delta !== null && (
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs font-mono tabular-nums opacity-90">
                <span>Δ = {fmtNum(solution.delta)}</span>
                {solution.vieteSum !== null && solution.vieteProduct !== null && (
                  <>
                    <span aria-hidden="true">·</span>
                    <span>S = {fmtNum(solution.vieteSum)}</span>
                    <span aria-hidden="true">·</span>
                    <span>P = {fmtNum(solution.vieteProduct)}</span>
                  </>
                )}
              </div>
            )}
          </div>
        </div>
      </section>

      {/* Step-by-step Derivation */}
      <section className="rounded-2xl border border-slate-200 bg-white p-4 dark:border-slate-800 dark:bg-[#191D26]">
        <h3 className="mb-2.5 text-sm font-semibold text-slate-900 dark:text-slate-100">
          Các bước giải chi tiết
        </h3>
        <ol className="space-y-2 border-t border-slate-100 pt-2.5 dark:border-slate-800">
          {solution.steps.map((step, index) => (
            <li
              key={`${index}-${step.slice(0, 16)}`}
              className="flex items-start gap-2.5 text-xs leading-relaxed text-slate-700 dark:text-slate-300"
            >
              <span className="mt-0.5 w-4 shrink-0 font-mono font-semibold text-[#005AC1] tabular-nums dark:text-[#ADC6FF]">
                {index + 1}.
              </span>
              <span>{step}</span>
            </li>
          ))}
        </ol>
      </section>
    </div>
  );
};

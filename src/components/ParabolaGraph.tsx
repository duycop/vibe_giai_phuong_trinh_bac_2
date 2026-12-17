import React, { useMemo, useRef, useState } from 'react';
import { QuadraticSolution, fmtNum } from '../utils/quadraticMath';

interface ParabolaGraphProps {
  a: number;
  b: number;
  c: number;
  solution: QuadraticSolution;
}

export const ParabolaGraph: React.FC<ParabolaGraphProps> = ({ a, b, c, solution }) => {
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [hoverX, setHoverX] = useState<number | null>(null);

  const width = 400;
  const height = 250;

  const bounds = useMemo(() => {
    let centerX = 0;
    let centerY = 0;
    let halfSpanX = 5;

    if (solution.vertexX !== null && solution.vertexY !== null) {
      centerX = solution.vertexX;
      centerY = solution.kind === 'double_real' ? 0 : solution.vertexY * 0.45;
    } else if (solution.x1 !== null) {
      centerX = solution.x1;
    }

    if (solution.kind === 'two_real' && solution.x1 !== null && solution.x2 !== null) {
      halfSpanX = Math.max(4.5, Math.ceil(Math.abs(solution.x2 - solution.x1) * 0.8));
    }

    halfSpanX = Math.min(18, Math.max(4.5, halfSpanX));
    const halfSpanY = halfSpanX * (height / width);

    return {
      xMin: centerX - halfSpanX,
      xMax: centerX + halfSpanX,
      yMin: centerY - halfSpanY,
      yMax: centerY + halfSpanY,
      step: halfSpanX > 10 ? 2 : 1,
    };
  }, [solution]);

  const toSvgX = (x: number) =>
    ((x - bounds.xMin) / (bounds.xMax - bounds.xMin)) * width;

  const toSvgY = (y: number) =>
    height - ((y - bounds.yMin) / (bounds.yMax - bounds.yMin)) * height;

  const fromSvgX = (sx: number) =>
    bounds.xMin + (sx / width) * (bounds.xMax - bounds.xMin);

  const curvePath = useMemo(() => {
    const samples = 160;
    let d = '';
    let drawing = false;
    for (let i = 0; i <= samples; i++) {
      const x = bounds.xMin + ((bounds.xMax - bounds.xMin) * i) / samples;
      const y = a * x * x + b * x + c;
      const sx = toSvgX(x);
      const sy = toSvgY(y);
      if (sy >= -height && sy <= height * 2) {
        d += `${drawing ? 'L' : 'M'} ${sx.toFixed(2)} ${sy.toFixed(2)} `;
        drawing = true;
      } else {
        drawing = false;
      }
    }
    return d.trim();
  }, [a, b, c, bounds]);

  const gridLines = useMemo(() => {
    const xs: number[] = [];
    const ys: number[] = [];
    const startX = Math.ceil(bounds.xMin / bounds.step) * bounds.step;
    for (let gx = startX; gx <= bounds.xMax; gx += bounds.step) {
      xs.push(gx);
    }
    const startY = Math.ceil(bounds.yMin / bounds.step) * bounds.step;
    for (let gy = startY; gy <= bounds.yMax; gy += bounds.step) {
      ys.push(gy);
    }
    return { xs, ys };
  }, [bounds]);

  const originX = toSvgX(0);
  const originY = toSvgY(0);

  const handlePointerMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (!svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const relX = ((e.clientX - rect.left) / rect.width) * width;
    const clampedX = Math.max(0, Math.min(width, relX));
    setHoverX(fromSvgX(clampedX));
  };

  const hoverY = hoverX !== null ? a * hoverX * hoverX + b * hoverX + c : null;
  const hoverSvgX = hoverX !== null ? toSvgX(hoverX) : null;
  const hoverSvgY = hoverY !== null ? toSvgY(hoverY) : null;

  const rootPoints =
    solution.kind === 'two_real' && solution.x1 !== null && solution.x2 !== null
      ? [
          { label: 'x₁', x: solution.x1 },
          { label: 'x₂', x: solution.x2 },
        ]
      : solution.kind === 'double_real' && solution.x1 !== null
        ? [{ label: 'x₁=x₂', x: solution.x1 }]
        : solution.kind === 'linear' && solution.x1 !== null
          ? [{ label: 'x', x: solution.x1 }]
          : [];

  return (
    <div className="space-y-2">
      <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 dark:border-slate-800 dark:bg-[#161922]">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${width} ${height}`}
          className="block h-56 w-full cursor-crosshair select-none touch-none"
          onPointerMove={handlePointerMove}
          onPointerLeave={() => setHoverX(null)}
          role="img"
          aria-label={`Đồ thị hàm số ${solution.equation}`}
        >
          {/* Coordinate Grid */}
          {gridLines.xs.map((gx) => {
            const sx = toSvgX(gx);
            return (
              <g key={`gx-${gx}`}>
                <line
                  x1={sx}
                  y1={0}
                  x2={sx}
                  y2={height}
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth={1}
                />
                {gx !== 0 && originY >= 10 && originY <= height - 14 && (
                  <text
                    x={sx}
                    y={originY + 12}
                    textAnchor="middle"
                    className="fill-slate-400 text-[9px] font-mono dark:fill-slate-500"
                  >
                    {gx}
                  </text>
                )}
              </g>
            );
          })}

          {gridLines.ys.map((gy) => {
            const sy = toSvgY(gy);
            return (
              <g key={`gy-${gy}`}>
                <line
                  x1={0}
                  y1={sy}
                  x2={width}
                  y2={sy}
                  className="stroke-slate-200 dark:stroke-slate-800"
                  strokeWidth={1}
                />
                {gy !== 0 && originX >= 14 && originX <= width - 10 && (
                  <text
                    x={originX - 6}
                    y={sy + 3}
                    textAnchor="end"
                    className="fill-slate-400 text-[9px] font-mono dark:fill-slate-500"
                  >
                    {gy}
                  </text>
                )}
              </g>
            );
          })}

          {/* Axes Ox and Oy */}
          {originY >= 0 && originY <= height && (
            <line
              x1={0}
              y1={originY}
              x2={width}
              y2={originY}
              className="stroke-slate-500 dark:stroke-slate-400"
              strokeWidth={1.5}
            />
          )}
          {originX >= 0 && originX <= width && (
            <line
              x1={originX}
              y1={0}
              x2={originX}
              y2={height}
              className="stroke-slate-500 dark:stroke-slate-400"
              strokeWidth={1.5}
            />
          )}

          {/* Axis of symmetry */}
          {solution.vertexX !== null && (
            <line
              x1={toSvgX(solution.vertexX)}
              y1={0}
              x2={toSvgX(solution.vertexX)}
              y2={height}
              stroke="#0D9488"
              strokeWidth={1.5}
              strokeDasharray="5 5"
              opacity={0.75}
            />
          )}

          {/* Parabola / Line Path */}
          {curvePath && (
            <path
              d={curvePath}
              fill="none"
              className="stroke-[#005AC1] dark:stroke-[#ADC6FF]"
              strokeWidth={3}
              strokeLinecap="round"
            />
          )}

          {/* Vertex Marker */}
          {solution.vertexX !== null && solution.vertexY !== null && (
            <g>
              {(() => {
                const vx = toSvgX(solution.vertexX);
                const vy = toSvgY(solution.vertexY);
                if (vx < -10 || vx > width + 10 || vy < -10 || vy > height + 10) return null;
                return (
                  <>
                    <circle cx={vx} cy={vy} r={5.5} fill="#D97706" />
                    <circle cx={vx} cy={vy} r={2.5} fill="#FFFFFF" />
                    <text
                      x={Math.min(width - 80, Math.max(8, vx + 8))}
                      y={Math.max(14, vy - 8)}
                      className="fill-amber-700 text-[10px] font-mono font-semibold dark:fill-amber-300"
                    >
                      {`I(${fmtNum(solution.vertexX)}, ${fmtNum(solution.vertexY)})`}
                    </text>
                  </>
                );
              })()}
            </g>
          )}

          {/* Real Root Markers */}
          {rootPoints.map((pt) => {
            const rx = toSvgX(pt.x);
            const ry = toSvgY(0);
            if (rx < -10 || rx > width + 10 || ry < -10 || ry > height + 10) return null;
            return (
              <g key={`${pt.label}-${pt.x}`}>
                <circle cx={rx} cy={ry} r={6} fill="#059669" />
                <circle cx={rx} cy={ry} r={2.5} fill="#FFFFFF" />
                <text
                  x={Math.min(width - 54, Math.max(12, rx))}
                  y={Math.min(height - 8, ry + 16)}
                  textAnchor="middle"
                  className="fill-emerald-700 text-[10px] font-mono font-semibold dark:fill-emerald-300"
                >
                  {`${pt.label}=${fmtNum(pt.x)}`}
                </text>
              </g>
            );
          })}

          {/* Hover Inspection Marker */}
          {hoverSvgX !== null && hoverSvgY !== null && hoverSvgY >= 0 && hoverSvgY <= height && (
            <g>
              <line
                x1={hoverSvgX}
                y1={0}
                x2={hoverSvgX}
                y2={height}
                className="stroke-slate-400/60"
                strokeWidth={1}
                strokeDasharray="3 3"
              />
              <circle
                cx={hoverSvgX}
                cy={hoverSvgY}
                r={4.5}
                className="fill-[#005AC1] dark:fill-[#ADC6FF]"
              />
            </g>
          )}
        </svg>

        <div className="flex items-center justify-between border-t border-slate-200 px-3 py-1.5 text-xs text-slate-600 dark:border-slate-800 dark:text-slate-300">
          <span className="truncate font-mono tabular-nums">
            {hoverX !== null && hoverY !== null
              ? `f(${fmtNum(hoverX)}) = ${fmtNum(hoverY)}`
              : 'Di chuột lên đồ thị để xem tọa độ f(x)'}
          </span>
          <span className="shrink-0 font-mono text-[11px] text-slate-500 dark:text-slate-400">
            Ox / Oy
          </span>
        </div>
      </div>

      <p className="text-xs leading-relaxed text-slate-500 dark:text-slate-400">
        Xanh lá: nghiệm cắt Ox · Cam: đỉnh Parabol I · Nét đứt: trục đối xứng
      </p>
    </div>
  );
};

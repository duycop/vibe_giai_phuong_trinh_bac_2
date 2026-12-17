import { AppLocale } from '../i18n/translations';

export type SolutionKind = 'two_real' | 'double_real' | 'complex' | 'linear';

export interface QuadraticSolution {
  kind: SolutionKind;
  equation: string;
  delta: number | null;
  x1: number | null;
  x2: number | null;
  realPart: number | null;
  imagPart: number | null;
  vertexX: number | null;
  vertexY: number | null;
  vieteSum: number | null;
  vieteProduct: number | null;
  infiniteSolutions: boolean;
  steps: string[];
}

const EPSILON = 1e-9;

export function fmtNum(value: number): string {
  const cleaned = Math.abs(value) < EPSILON ? 0 : value;
  const rounded = Math.round(cleaned * 1000) / 1000;
  if (Math.abs(rounded - Math.round(rounded)) < 1e-6) {
    return String(Math.round(rounded));
  }
  return rounded.toFixed(3).replace(/0+$/, '').replace(/\.$/, '');
}

function fmtCoeff(value: number, isFirst: boolean): string {
  const sign = value < 0 ? (isFirst ? '-' : '- ') : isFirst ? '' : '+ ';
  const mag = Math.abs(value);
  const num = Math.abs(mag - 1) < EPSILON ? '' : fmtNum(mag);
  return `${sign}${num}`;
}

function fmtConst(value: number, isFirst: boolean): string {
  const sign = value < 0 ? (isFirst ? '-' : '- ') : isFirst ? '' : '+ ';
  return `${sign}${fmtNum(Math.abs(value))}`;
}

export function formatEquation(a: number, b: number, c: number): string {
  const parts: string[] = [];
  if (Math.abs(a) >= EPSILON) {
    parts.push(`${fmtCoeff(a, true)}x²`);
  }
  if (Math.abs(b) >= EPSILON) {
    parts.push(`${fmtCoeff(b, parts.length === 0)}x`);
  }
  if (Math.abs(c) >= EPSILON || parts.length === 0) {
    parts.push(fmtConst(c, parts.length === 0));
  }
  return `${parts.join(' ')} = 0`;
}

export function solveQuadratic(
  a: number,
  b: number,
  c: number,
  locale: AppLocale = 'en'
): QuadraticSolution {
  const equation = formatEquation(a, b, c);
  const isVi = locale === 'vi';

  if (Math.abs(a) < EPSILON) {
    if (Math.abs(b) < EPSILON && Math.abs(c) < EPSILON) {
      return {
        kind: 'linear',
        equation,
        delta: null,
        x1: null,
        x2: null,
        realPart: null,
        imagPart: null,
        vertexX: null,
        vertexY: null,
        vieteSum: null,
        vieteProduct: null,
        infiniteSolutions: true,
        steps: isVi
          ? [
              'Vì a = 0, b = 0, c = 0 nên phương trình có dạng 0x = 0.',
              'Phương trình có vô số nghiệm với mọi x ∈ ℝ.',
            ]
          : [
              'Since a = 0, b = 0, and c = 0, the equation becomes 0x = 0.',
              'The equation has infinitely many solutions for all x ∈ ℝ.',
            ],
      };
    }

    if (Math.abs(b) < EPSILON) {
      return {
        kind: 'linear',
        equation,
        delta: null,
        x1: null,
        x2: null,
        realPart: null,
        imagPart: null,
        vertexX: null,
        vertexY: null,
        vieteSum: null,
        vieteProduct: null,
        infiniteSolutions: false,
        steps: isVi
          ? [
              `Vì a = 0, b = 0 và c = ${fmtNum(c)} ≠ 0 nên phương trình vô lý (${fmtNum(c)} = 0).`,
              'Phương trình vô nghiệm.',
            ]
          : [
              `Since a = 0, b = 0, and c = ${fmtNum(c)} ≠ 0, the statement ${fmtNum(c)} = 0 is inconsistent.`,
              'The equation has no solution.',
            ],
      };
    }

    const root = -c / b;
    return {
      kind: 'linear',
      equation,
      delta: null,
      x1: root,
      x2: null,
      realPart: null,
      imagPart: null,
      vertexX: null,
      vertexY: null,
      vieteSum: null,
      vieteProduct: null,
      infiniteSolutions: false,
      steps: isVi
        ? [
            `Vì a = 0, phương trình suy biến thành bậc nhất: ${fmtNum(b)}x + ${fmtNum(c)} = 0.`,
            `Nghiệm duy nhất: x = -c / b = ${fmtNum(root)}.`,
          ]
        : [
            `Since a = 0, the equation reduces to a linear equation: ${fmtNum(b)}x + ${fmtNum(c)} = 0.`,
            `Unique root: x = -c / b = ${fmtNum(root)}.`,
          ],
    };
  }

  const delta = b * b - 4 * a * c;
  const vertexX = -b / (2 * a);
  const vertexY = a * vertexX * vertexX + b * vertexX + c;

  const baseSteps = isVi
    ? [
        `Phương trình đã nhập: ${equation}`,
        `Xác định hệ số: a = ${fmtNum(a)}, b = ${fmtNum(b)}, c = ${fmtNum(c)}`,
        `Tính biệt thức Δ = b² - 4ac = (${fmtNum(b)})² - 4·(${fmtNum(a)})·(${fmtNum(c)}) = ${fmtNum(delta)}`,
        `Tọa độ đỉnh Parabol I(${fmtNum(vertexX)}, ${fmtNum(vertexY)}) · Trục đối xứng x = ${fmtNum(vertexX)}`,
      ]
    : [
        `Equation: ${equation}`,
        `Coefficients: a = ${fmtNum(a)}, b = ${fmtNum(b)}, c = ${fmtNum(c)}`,
        `Discriminant Δ = b² - 4ac = (${fmtNum(b)})² - 4·(${fmtNum(a)})·(${fmtNum(c)}) = ${fmtNum(delta)}`,
        `Vertex V(${fmtNum(vertexX)}, ${fmtNum(vertexY)}) · Axis of symmetry x = ${fmtNum(vertexX)}`,
      ];

  if (delta > EPSILON) {
    const sqrtDelta = Math.sqrt(delta);
    const r1 = (-b - sqrtDelta) / (2 * a);
    const r2 = (-b + sqrtDelta) / (2 * a);
    const [x1, x2] = [r1, r2].sort((m, n) => m - n);
    return {
      kind: 'two_real',
      equation,
      delta,
      x1,
      x2,
      realPart: null,
      imagPart: null,
      vertexX,
      vertexY,
      vieteSum: -b / a,
      vieteProduct: c / a,
      infiniteSolutions: false,
      steps: [
        ...baseSteps,
        isVi
          ? `Vì Δ = ${fmtNum(delta)} > 0, phương trình có 2 nghiệm thực phân biệt:`
          : `Since Δ = ${fmtNum(delta)} > 0, there are two distinct real roots:`,
        `x₁ = (-b - √Δ) / (2a) = ${fmtNum(x1)}`,
        `x₂ = (-b + √Δ) / (2a) = ${fmtNum(x2)}`,
      ],
    };
  }

  if (Math.abs(delta) <= EPSILON) {
    const x = -b / (2 * a);
    return {
      kind: 'double_real',
      equation,
      delta: 0,
      x1: x,
      x2: x,
      realPart: null,
      imagPart: null,
      vertexX,
      vertexY,
      vieteSum: -b / a,
      vieteProduct: c / a,
      infiniteSolutions: false,
      steps: [
        ...baseSteps,
        isVi
          ? 'Vì Δ = 0, phương trình có nghiệm kép (Parabol tiếp xúc trục Ox):'
          : 'Since Δ = 0, there is one repeated root (parabola touches the x-axis):',
        `x₁ = x₂ = -b / (2a) = ${fmtNum(x)}`,
      ],
    };
  }

  const realPart = -b / (2 * a);
  const imagPart = Math.sqrt(-delta) / Math.abs(2 * a);
  return {
    kind: 'complex',
    equation,
    delta,
    x1: null,
    x2: null,
    realPart,
    imagPart,
    vertexX,
    vertexY,
    vieteSum: null,
    vieteProduct: null,
    infiniteSolutions: false,
    steps: [
      ...baseSteps,
      isVi
        ? `Vì Δ = ${fmtNum(delta)} < 0, phương trình vô nghiệm thực (có 2 nghiệm phức liên hợp):`
        : `Since Δ = ${fmtNum(delta)} < 0, there are no real roots (two complex conjugate roots):`,
      `x₁ = ${fmtNum(realPart)} - ${fmtNum(imagPart)}i`,
      `x₂ = ${fmtNum(realPart)} + ${fmtNum(imagPart)}i`,
    ],
  };
}

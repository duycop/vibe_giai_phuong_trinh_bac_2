export type AppLocale = 'en' | 'vi';

export function detectDefaultLocale(): AppLocale {
  if (typeof navigator !== 'undefined') {
    const langs = navigator.languages && navigator.languages.length > 0
      ? navigator.languages
      : [navigator.language];
    if (langs.some((lang) => lang?.toLowerCase().startsWith('vi'))) {
      return 'vi';
    }
  }
  return 'en';
}

export const TRANSLATIONS = {
  en: {
    navIntro: 'Intro',
    navSolver: 'Solver',
    navAuthor: 'Author',
    titleIntro: 'Problem Introduction',
    titleSolver: 'Quadratic Equation Solver',
    titleAuthor: 'Author Information',
    downloadZip: 'Download Project (.zip)',
    mobileCodeTitle: 'Android Kotlin Project',

    // Intro screen
    introKicker: 'Algebra & Analytic Geometry · Kotlin Material 3',
    introHeroTitle: 'Quadratic Equation in One Variable',
    introSummary:
      'Analyze equations using the discriminant Delta (Δ = b² - 4ac), compute real or complex conjugate roots, and visualize the parabola interactively.',
    introCasesHeading: 'Discriminant Cases (Δ = b² - 4ac)',
    cases: [
      {
        condition: 'Δ > 0',
        title: 'Two distinct real roots',
        detail: 'x₁,₂ = (-b ± √Δ) / (2a). The parabola intersects the x-axis (Ox) at two points.',
      },
      {
        condition: 'Δ = 0',
        title: 'One repeated real root',
        detail: 'x₁ = x₂ = -b / (2a). The parabola vertex touches the x-axis cleanly.',
      },
      {
        condition: 'Δ < 0',
        title: 'No real roots (2 complex roots)',
        detail: 'x₁,₂ = -b/(2a) ± (√|Δ| / 2|a|)i. The parabola stays completely above or below Ox.',
      },
      {
        condition: 'a = 0',
        title: 'Linear equation',
        detail: 'Reduces to bx + c = 0 whose graph is a straight line.',
      },
    ],
    introGeometryHeading: 'Vertex & Viète’s Formulas',
    introVertexLabel: 'Vertex V(-b/2a, -Δ/4a):',
    introVertexBody:
      'When a > 0, the parabola opens upward (minimum); when a < 0, it opens downward (maximum).',
    introVieteLabel: 'Viète’s Theorem (when Δ ≥ 0):',
    introVieteBody: 'Sum of roots S = x₁ + x₂ = -b/a and product P = x₁ · x₂ = c/a.',
    introCta: 'Start Solving',

    // Solver screen
    presets: [
      { id: 'two', label: 'Δ > 0 (2 roots)', a: '1', b: '-3', c: '-4' },
      { id: 'double', label: 'Δ = 0 (Double)', a: '1', b: '-4', c: '4' },
      { id: 'complex', label: 'Δ < 0 (Complex)', a: '1', b: '2', c: '5' },
      { id: 'linear', label: 'a = 0 (Linear)', a: '0', b: '2', c: '-6' },
    ],
    currentEquation: 'Current equation',
    resetAria: 'Reset default coefficients',
    coeffA: 'Coeff a',
    coeffB: 'Coeff b',
    coeffC: 'Coeff c',
    sliderA: 'Adjust a (parabola width)',
    sliderC: 'Adjust c (y-intercept)',
    graphHeading: 'Visual Graph y = ax² + bx + c',
    hoverPrompt: 'Hover or drag on the graph to inspect f(x)',
    graphLegend: 'Green: x-intercepts (roots) · Orange: vertex V · Dashed: axis of symmetry',
    vertexSymbol: 'V',

    resultTwoReal: 'Two Distinct Real Roots (Δ > 0)',
    resultDouble: 'Repeated Real Root (Δ = 0)',
    resultComplex: 'No Real Roots · 2 Complex Roots (Δ < 0)',
    resultLinear: 'Linear Equation (a = 0)',
    rootX1: 'Root x₁',
    rootX2: 'Root x₂',
    rootDouble: 'Double root x₁ = x₂',
    rootComplex: 'Complex conjugate roots',
    infiniteSolutions: 'Infinitely many solutions (x ∈ ℝ)',
    uniqueRoot: 'Unique root x =',
    noSolution: 'No solution',
    stepsHeading: 'Step-by-Step Solution',

    // Author screen
    authorRole: 'Android Developer · Faculty of Information Technology',
    authorBio:
      'Designing and building visual math learning apps for Android using Kotlin and Material Design 3.',
    authorStackTitle: 'Language & Architecture',
    authorStackBody: 'Kotlin · Jetpack Compose · Material Design 3 (Material You) · Compose Canvas',
    authorAppTitle: 'Android App Structure',
    authorAppBody:
      '3 screens navigated via NavigationBar: Problem Introduction, Equation Solver & Graph, Author Information.',
    authorGoalTitle: 'Project Goal',
    authorGoalBody:
      'Help students quickly verify real/complex roots and observe how coefficients a, b, c shape a parabola.',
    sendEmail: 'Send Email',
    viewKotlin: 'View Kotlin Source',
    emailSubject: 'Feedback: Quadratic Solver Android App',
  },
  vi: {
    navIntro: 'Giới thiệu',
    navSolver: 'Giải toán',
    navAuthor: 'Tác giả',
    titleIntro: 'Giới thiệu bài toán',
    titleSolver: 'Giải phương trình bậc hai',
    titleAuthor: 'Thông tin tác giả',
    downloadZip: 'Tải Project (.zip)',
    mobileCodeTitle: 'Dự án Android Kotlin',

    // Intro screen
    introKicker: 'Đại số & Hình học giải tích · Kotlin Material 3',
    introHeroTitle: 'Phương trình bậc hai một ẩn',
    introSummary:
      'Phân tích phương trình theo biệt thức Delta (Δ = b² - 4ac), tính nghiệm trên tập số thực và số phức, đồng thời biểu diễn trực quan đồ thị Parabol.',
    introCasesHeading: 'Biện luận theo biệt thức Δ = b² - 4ac',
    cases: [
      {
        condition: 'Δ > 0',
        title: 'Hai nghiệm thực phân biệt',
        detail: 'x₁,₂ = (-b ± √Δ) / (2a). Đồ thị Parabol cắt trục hoành Ox tại hai điểm.',
      },
      {
        condition: 'Δ = 0',
        title: 'Nghiệm kép duy nhất',
        detail: 'x₁ = x₂ = -b / (2a). Đỉnh Parabol I tiếp xúc vừa khít với trục hoành Ox.',
      },
      {
        condition: 'Δ < 0',
        title: 'Vô nghiệm thực (2 nghiệm phức)',
        detail: 'x₁,₂ = -b/(2a) ± (√|Δ| / 2|a|)i. Parabol nằm hoàn toàn phía trên hoặc dưới Ox.',
      },
      {
        condition: 'a = 0',
        title: 'Phương trình bậc nhất',
        detail: 'Suy biến thành bx + c = 0 với đồ thị là một đường thẳng.',
      },
    ],
    introGeometryHeading: 'Đỉnh Parabol & Hệ thức Vi-ét',
    introVertexLabel: 'Tọa độ đỉnh I(-b/2a, -Δ/4a):',
    introVertexBody:
      'Khi a > 0, bề lõm Parabol hướng lên (cực tiểu); khi a < 0, bề lõm hướng xuống (cực đại).',
    introVieteLabel: 'Định lý Vi-ét (khi Δ ≥ 0):',
    introVieteBody: 'Tổng hai nghiệm S = x₁ + x₂ = -b/a và tích hai nghiệm P = x₁ · x₂ = c/a.',
    introCta: 'Bắt đầu giải bài toán',

    // Solver screen
    presets: [
      { id: 'two', label: 'Δ > 0 (2 nghiệm)', a: '1', b: '-3', c: '-4' },
      { id: 'double', label: 'Δ = 0 (Nghiệm kép)', a: '1', b: '-4', c: '4' },
      { id: 'complex', label: 'Δ < 0 (Nghiệm phức)', a: '1', b: '2', c: '5' },
      { id: 'linear', label: 'a = 0 (Bậc nhất)', a: '0', b: '2', c: '-6' },
    ],
    currentEquation: 'Phương trình hiện tại',
    resetAria: 'Đặt lại hệ số mặc định',
    coeffA: 'Hệ số a',
    coeffB: 'Hệ số b',
    coeffC: 'Hệ số c',
    sliderA: 'Trượt hệ số a (độ mở Parabol)',
    sliderC: 'Trượt hệ số c (giao điểm Oy)',
    graphHeading: 'Đồ thị trực quan y = ax² + bx + c',
    hoverPrompt: 'Di chuột lên đồ thị để xem tọa độ f(x)',
    graphLegend: 'Xanh lá: nghiệm cắt Ox · Cam: đỉnh Parabol I · Nét đứt: trục đối xứng',
    vertexSymbol: 'I',

    resultTwoReal: 'Hai nghiệm thực phân biệt (Δ > 0)',
    resultDouble: 'Nghiệm kép duy nhất (Δ = 0)',
    resultComplex: 'Vô nghiệm thực · 2 nghiệm phức (Δ < 0)',
    resultLinear: 'Phương trình suy biến bậc nhất (a = 0)',
    rootX1: 'Nghiệm x₁',
    rootX2: 'Nghiệm x₂',
    rootDouble: 'Nghiệm kép x₁ = x₂',
    rootComplex: 'Nghiệm phức liên hợp',
    infiniteSolutions: 'Vô số nghiệm (x ∈ ℝ)',
    uniqueRoot: 'Nghiệm duy nhất x =',
    noSolution: 'Phương trình vô nghiệm',
    stepsHeading: 'Các bước giải chi tiết',

    // Author screen
    authorRole: 'Lập trình viên Android · Khoa Công nghệ Thông tin',
    authorBio:
      'Thiết kế và phát triển ứng dụng học tập trực quan trên nền tảng di động Android, kết hợp ngôn ngữ Kotlin hiện đại với hệ thống giao diện Material Design 3.',
    authorStackTitle: 'Ngôn ngữ & Kiến trúc',
    authorStackBody: 'Kotlin · Jetpack Compose · Material Design 3 (Material You) · Compose Canvas',
    authorAppTitle: 'Cấu trúc ứng dụng Android',
    authorAppBody:
      '3 màn hình điều hướng qua NavigationBar: Giới thiệu bài toán, Giải toán & Đồ thị, Thông tin tác giả.',
    authorGoalTitle: 'Mục tiêu đề tài',
    authorGoalBody:
      'Hỗ trợ học sinh, sinh viên kiểm tra nhanh nghiệm thực/phức và quan sát sự thay đổi của Parabol theo các hệ số a, b, c.',
    sendEmail: 'Gửi Email',
    viewKotlin: 'Xem mã nguồn Kotlin',
    emailSubject: 'Phan hoi ung dung Giai Phuong Trinh Bac Hai',
  },
} as const;

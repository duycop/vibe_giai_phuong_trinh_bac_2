import settingsGradle from '../../android-project/settings.gradle.kts?raw';
import rootBuildGradle from '../../android-project/build.gradle.kts?raw';
import gradleProperties from '../../android-project/gradle.properties?raw';
import appBuildGradle from '../../android-project/app/build.gradle.kts?raw';
import androidManifest from '../../android-project/app/src/main/AndroidManifest.xml?raw';
import stringsXml from '../../android-project/app/src/main/res/values/strings.xml?raw';
import stringsViXml from '../../android-project/app/src/main/res/values-vi/strings.xml?raw';
import themesXml from '../../android-project/app/src/main/res/values/themes.xml?raw';
import mainActivityKt from '../../android-project/app/src/main/java/com/example/quadraticsolver/MainActivity.kt?raw';
import quadraticSolverKt from '../../android-project/app/src/main/java/com/example/quadraticsolver/model/QuadraticSolver.kt?raw';
import themeKt from '../../android-project/app/src/main/java/com/example/quadraticsolver/ui/theme/Theme.kt?raw';
import parabolaCanvasKt from '../../android-project/app/src/main/java/com/example/quadraticsolver/ui/components/ParabolaCanvas.kt?raw';
import introScreenKt from '../../android-project/app/src/main/java/com/example/quadraticsolver/ui/screens/IntroScreen.kt?raw';
import solverScreenKt from '../../android-project/app/src/main/java/com/example/quadraticsolver/ui/screens/SolverScreen.kt?raw';
import authorScreenKt from '../../android-project/app/src/main/java/com/example/quadraticsolver/ui/screens/AuthorScreen.kt?raw';
import gradleWrapperProps from '../../android-project/gradle/wrapper/gradle-wrapper.properties?raw';
import androidReadmeMd from '../../android-project/README.md?raw';

export interface AndroidProjectFile {
  id: string;
  name: string;
  path: string;
  group: 'Kotlin UI & Logic' | 'Gradle & Config' | 'Android Resources';
  summary: string;
  content: string;
}

export const ANDROID_PROJECT_FILES: AndroidProjectFile[] = [
  {
    id: 'main_activity',
    name: 'MainActivity.kt',
    path: 'app/src/main/java/com/example/quadraticsolver/MainActivity.kt',
    group: 'Kotlin UI & Logic',
    summary: 'Khung Scaffold Material Design 3 với TopAppBar và NavigationBar 3 màn hình.',
    content: mainActivityKt,
  },
  {
    id: 'intro_screen',
    name: 'IntroScreen.kt',
    path: 'app/src/main/java/com/example/quadraticsolver/ui/screens/IntroScreen.kt',
    group: 'Kotlin UI & Logic',
    summary: 'Màn hình 1: Giới thiệu bài toán, công thức tổng quát, biện luận Δ và định lý Vi-ét.',
    content: introScreenKt,
  },
  {
    id: 'solver_screen',
    name: 'SolverScreen.kt',
    path: 'app/src/main/java/com/example/quadraticsolver/ui/screens/SolverScreen.kt',
    group: 'Kotlin UI & Logic',
    summary: 'Màn hình 2: Nhập hệ số a, b, c, vẽ đồ thị Parabol trực quan và hiển thị từng bước giải.',
    content: solverScreenKt,
  },
  {
    id: 'author_screen',
    name: 'AuthorScreen.kt',
    path: 'app/src/main/java/com/example/quadraticsolver/ui/screens/AuthorScreen.kt',
    group: 'Kotlin UI & Logic',
    summary: 'Màn hình 3: Thông tin tác giả, công nghệ sử dụng và liên hệ qua Email Intent.',
    content: authorScreenKt,
  },
  {
    id: 'parabola_canvas',
    name: 'ParabolaCanvas.kt',
    path: 'app/src/main/java/com/example/quadraticsolver/ui/components/ParabolaCanvas.kt',
    group: 'Kotlin UI & Logic',
    summary: 'Compose Canvas vẽ hệ trục tọa độ, đường cong Parabol, đỉnh I và các điểm nghiệm.',
    content: parabolaCanvasKt,
  },
  {
    id: 'quadratic_solver',
    name: 'QuadraticSolver.kt',
    path: 'app/src/main/java/com/example/quadraticsolver/model/QuadraticSolver.kt',
    group: 'Kotlin UI & Logic',
    summary: 'Thuật toán giải phương trình bậc hai (Δ > 0, Δ = 0, Δ < 0, a = 0) và sinh lời giải.',
    content: quadraticSolverKt,
  },
  {
    id: 'theme_kt',
    name: 'Theme.kt',
    path: 'app/src/main/java/com/example/quadraticsolver/ui/theme/Theme.kt',
    group: 'Kotlin UI & Logic',
    summary: 'Bảng màu Material Design 3 Light/Dark, Dynamic Color (Android 12+) và Typography.',
    content: themeKt,
  },
  {
    id: 'app_gradle',
    name: 'app/build.gradle.kts',
    path: 'app/build.gradle.kts',
    group: 'Gradle & Config',
    summary: 'Cấu hình module :app với Jetpack Compose BOM và Material 3.',
    content: appBuildGradle,
  },
  {
    id: 'root_gradle',
    name: 'build.gradle.kts',
    path: 'build.gradle.kts',
    group: 'Gradle & Config',
    summary: 'Cấu hình plugin AGP 9.0.1 (tích hợp Kotlin) và Compose 2.2.10 toàn dự án.',
    content: rootBuildGradle,
  },
  {
    id: 'gradle_wrapper',
    name: 'gradle-wrapper.properties',
    path: 'gradle/wrapper/gradle-wrapper.properties',
    group: 'Gradle & Config',
    summary: 'Cấu hình Gradle Wrapper 9.6.0 tương thích với AGP 9.0.1.',
    content: gradleWrapperProps,
  },
  {
    id: 'settings_gradle',
    name: 'settings.gradle.kts',
    path: 'settings.gradle.kts',
    group: 'Gradle & Config',
    summary: 'Khai báo kho Maven của Google và module :app.',
    content: settingsGradle,
  },
  {
    id: 'gradle_props',
    name: 'gradle.properties',
    path: 'gradle.properties',
    group: 'Gradle & Config',
    summary: 'Tham số JVM và AndroidX cho trình biên dịch Gradle.',
    content: gradleProperties,
  },
  {
    id: 'manifest',
    name: 'AndroidManifest.xml',
    path: 'app/src/main/AndroidManifest.xml',
    group: 'Android Resources',
    summary: 'Khai báo Activity khởi chạy chính và cấu hình bàn phím mềm.',
    content: androidManifest,
  },
  {
    id: 'strings_xml',
    name: 'values/strings.xml',
    path: 'app/src/main/res/values/strings.xml',
    group: 'Android Resources',
    summary: 'Tài nguyên chuỗi mặc định bằng tiếng Anh (fallback cho mọi ngôn ngữ).',
    content: stringsXml,
  },
  {
    id: 'strings_vi_xml',
    name: 'values-vi/strings.xml',
    path: 'app/src/main/res/values-vi/strings.xml',
    group: 'Android Resources',
    summary: 'Tài nguyên chuỗi tiếng Việt, tự động kích hoạt khi ngôn ngữ máy là tiếng Việt.',
    content: stringsViXml,
  },
  {
    id: 'themes_xml',
    name: 'themes.xml',
    path: 'app/src/main/res/values/themes.xml',
    group: 'Android Resources',
    summary: 'Theme nền khởi động không ActionBar mặc định của Android.',
    content: themesXml,
  },
  {
    id: 'android_readme',
    name: 'README.md',
    path: 'README.md',
    group: 'Gradle & Config',
    summary: 'Tài liệu hướng dẫn cấu trúc và cách chạy dự án trong Android Studio.',
    content: androidReadmeMd,
  },
];

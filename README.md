# QuadSolve Android — Ứng dụng Giải Phương Trình Bậc Hai (Kotlin & Material Design 3)

Ứng dụng di động chạy trên hệ điều hành **Android**, được xây dựng bằng ngôn ngữ **Kotlin** và giao diện **Material Design 3 (Jetpack Compose)** nhằm giải phương trình bậc hai một ẩn $ax^2 + bx + c = 0$, phân tích từng bước theo biệt thức $\Delta$ và vẽ đồ thị Parabol trực quan.

Dự án bao gồm **2 phần đồng bộ** trong cùng repository:
1. **`android-project/`**: Mã nguồn Android Studio hoàn chỉnh (Kotlin + Jetpack Compose + Material 3 + Gradle Kotlin DSL).
2. **`src/`**: Ứng dụng Web xem trước tương tác (React + TypeScript + Tailwind CSS) mô phỏng đầy đủ 3 màn hình di động Material Design 3, kèm trình duyệt mã nguồn Kotlin và tính năng tải về toàn bộ project `.zip`.

---

## 1. Tính năng chính & Cấu trúc 3 màn hình

Ứng dụng sử dụng thanh điều hướng đáy (**Material 3 `NavigationBar`**) kết hợp **`CenterAlignedTopAppBar`** để chuyển đổi mượt mà giữa 3 màn hình:

### Màn hình 1: Giới thiệu bài toán (`IntroScreen.kt`)
- Trình bày dạng tổng quát $ax^2 + bx + c = 0 \; (a \neq 0)$ trong thẻ nổi (`ElevatedCard`).
- Tóm tắt đầy đủ 4 trường hợp biện luận theo biệt thức $\Delta = b^2 - 4ac$:
  - $\Delta > 0$: Hai nghiệm thực phân biệt (Parabol cắt trục hoành $Ox$ tại 2 điểm).
  - $\Delta = 0$: Nghiệm kép duy nhất $x = -b/(2a)$ (đỉnh Parabol tiếp xúc trục $Ox$).
  - $\Delta < 0$: Vô nghiệm thực — hai nghiệm phức liên hợp (Parabol không cắt trục $Ox$).
  - $a = 0$: Suy biến thành phương trình bậc nhất $bx + c = 0$.
- Giải thích ý nghĩa hình học của đỉnh Parabol $I(-b/2a, -\Delta/4a)$, hướng bề lõm theo dấu hệ số $a$ và hệ thức Vi-ét ($S = x_1 + x_2 = -b/a$, $P = x_1 \cdot x_2 = c/a$).
- Nút hành động chính **"Bắt đầu giải bài toán"** điều hướng trực tiếp sang màn hình Giải toán.

### Màn hình 2: Giải bài toán (`SolverScreen.kt`)
- **Chọn nhanh bài toán mẫu (`FilterChip`)**: Hỗ trợ kiểm thử nhanh 4 kịch bản ($\Delta > 0$, $\Delta = 0$, $\Delta < 0$, $a = 0$).
- **Nhập hệ số linh hoạt**: Ô nhập liệu `OutlinedTextField` cho 3 hệ số $a, b, c$ (hỗ trợ số âm, số thập phân) kết hợp thanh trượt `Slider` để quan sát sự biến thiên của đồ thị theo thời gian thực.
- **Đồ thị Parabol trực quan (`ParabolaCanvas.kt`)**:
  - Vẽ lưới tọa độ và hai trục $Ox, Oy$ với các mốc giá trị tự động căn chỉnh quanh đỉnh và nghiệm.
  - Vẽ đường cong $y = ax^2 + bx + c$ mượt mà, trục đối xứng nét đứt $x = -b/(2a)$.
  - Đánh dấu trực tiếp tọa độ **đỉnh Parabol $I$** (màu cam) và **các nghiệm thực $x_1, x_2$** trên trục $Ox$ (màu xanh lá).
  - Trên bản web preview, hỗ trợ di chuột/chạm trực tiếp lên đồ thị để xem tọa độ $f(x)$ tại từng điểm.
- **Kết quả & Lời giải chi tiết**: Hiển thị thẻ kết quả theo ngữ nghĩa trạng thái nghiệm kèm danh sách từng bước tính $\Delta$ và công thức nghiệm.

### Màn hình 3: Thông tin tác giả (`AuthorScreen.kt`)
- Trình bày thông tin tác giả, đề tài đồ án, công nghệ sử dụng (`Kotlin 2.0`, `Jetpack Compose`, `Material Design 3`, `Compose Canvas`).
- Tích hợp nút **Gửi Email** mở ứng dụng email trên thiết bị thông qua `Intent.ACTION_SENDTO`.

---

## 2. Ý tưởng về Giao diện (Material Design 3)

- **Hệ thống màu sắc Material You (`Theme.kt`)**:
  - Bảng màu chủ đạo **Sapphire / Cerulean (`#005AC1`)** kết hợp nền trung tính sáng (`#F8FAFD`) và tối (`#111318`) đạt độ tương phản cao theo chuẩn WCAG.
  - Hỗ trợ tự động **Light / Dark Theme** và **Dynamic Color** (lấy màu từ hình nền hệ thống trên Android 12 trở lên).
- **Mã hóa trạng thái bằng màu sắc + biểu tượng + chữ (không phụ thuộc màu đơn thuần)**:
  - Nghiệm thực phân biệt: Xanh ngọc (`#059669`) + biểu tượng xác nhận.
  - Nghiệm kép: Hổ phách (`#D97706`) + biểu tượng thông tin.
  - Nghiệm phức ($\Delta < 0$): Đỏ hoa hồng (`#DC2626` / `#BA1A1A`) + biểu tượng cảnh báo.
- **Công thái học cho thiết bị di động (Thumb-Zone Ergonomics)**:
  - Vùng điều hướng chính (`NavigationBar`) và nút thao tác quan trọng đặt ở cạnh dưới màn hình, đảm bảo kích thước chạm tối thiểu `44dp–48dp`.
  - Bố cục phân tách bằng khoảng trắng và đường kẻ mảnh (`HorizontalDivider`) thay vì lạm dụng khung viền lồng nhau.

---

## 3. Ý tưởng về Code & Kiến trúc phần mềm

### Mô hình hóa trạng thái nghiệm bằng `sealed interface`
Trong `QuadraticSolver.kt`, kết quả giải toán được mô hình hóa bằng `sealed interface SolutionState` với 4 nhánh kiểu dữ liệu chặt chẽ:
- `TwoRealRoots(delta, x1, x2, vertexX, vertexY, steps)`
- `DoubleRoot(delta, x, vertexX, vertexY, steps)`
- `ComplexRoots(delta, realPart, imagPart, vertexX, vertexY, steps)`
- `LinearEquation(root, infiniteSolutions, steps)`

Cách thiết kế này giúp tầng UI (`SolverScreen.kt`) dùng câu lệnh `when (solution)` kiểm tra toàn bộ trường hợp ngay tại thời điểm biên dịch (compile-time exhaustiveness), tránh sót nhánh logic khi $a = 0$ hoặc $\Delta < 0$.

### Xử lý sai số dấu phẩy động & định dạng phương trình
- Sử dụng hằng số `EPSILON = 1e-9` để kiểm tra $a \approx 0$ và $\Delta \approx 0$, tránh lỗi hiển thị `-0` hoặc nghiệm kép bị lệch thành hai nghiệm do sai số số thực `Double`.
- Hàm `formatEquation(a, b, c)` tự động chuẩn hóa dấu (`+`, `-`), lược bỏ hệ số `1` trước $x^2, x$ và ẩn các hạng tử có hệ số bằng `0`.

### Thuật toán dựng đồ thị tự động co giãn (`ParabolaCanvas.kt`)
- Cửa sổ tọa độ $(x_{\min}, x_{\max})$ luôn tự động lấy trung tâm quanh hoành độ đỉnh $x_v = -b/(2a)$ và mở rộng theo khoảng cách $|x_2 - x_1|$ để đảm bảo cả đỉnh Parabol lẫn hai nghiệm cắt trục $Ox$ luôn nằm gọn trong khung nhìn.
- Đường cong được lấy mẫu đều (`180` điểm) và vẽ bằng `Path` với `StrokeCap.Round` trên Jetpack Compose `Canvas`.

---

## 4. Cấu trúc thư mục dự án

```text
.
├── android-project/                     # Dự án Android Studio hoàn chỉnh (Kotlin + Material 3)
│   ├── build.gradle.kts                 # Cấu hình AGP 9.0.1 (tích hợp Kotlin) & Compose 2.2.10
│   ├── settings.gradle.kts              # Khai báo module :app
│   ├── gradle.properties
│   ├── gradle/wrapper/
│   │   └── gradle-wrapper.properties    # Gradle 9.6.0
│   └── app/
│       ├── build.gradle.kts             # Compose BOM 2024.10.01, Material 3, Navigation
│       └── src/main/
│           ├── AndroidManifest.xml
│           ├── res/
│           │   ├── values/
│           │   │   ├── strings.xml      # Ngôn ngữ mặc định: Tiếng Anh (fallback)
│           │   │   └── themes.xml
│           │   └── values-vi/
│           │       └── strings.xml      # Ngôn ngữ Tiếng Việt (tự động kích hoạt theo máy)
│           └── java/com/example/quadraticsolver/
│               ├── MainActivity.kt              # Scaffold + TopAppBar + Bottom NavigationBar
│               ├── model/
│               │   └── QuadraticSolver.kt       # Thuật toán giải PT bậc 2 & sinh từng bước
│               └── ui/
│                   ├── theme/Theme.kt           # Bảng màu Material 3 Light/Dark & Dynamic Color
│                   ├── components/
│                   │   └── ParabolaCanvas.kt    # Compose Canvas vẽ đồ thị Parabol
│                   └── screens/
│                       ├── IntroScreen.kt       # Màn hình 1: Giới thiệu bài toán
│                       ├── SolverScreen.kt      # Màn hình 2: Giải toán & kết quả trực quan
│                       └── AuthorScreen.kt      # Màn hình 3: Thông tin tác giả
│
└── src/                                 # Bản Web Preview tương tác & Code Explorer
    ├── App.tsx                          # Giao diện mô phỏng Android M3 + trình xem mã Kotlin
    ├── components/
    │   ├── IntroView.tsx
    │   ├── SolverView.tsx
    │   ├── AuthorView.tsx
    │   ├── ParabolaGraph.tsx
    │   └── KotlinExplorer.tsx
    ├── data/androidFiles.ts
    └── utils/
        ├── quadraticMath.ts
        └── zipBuilder.ts                # Xuất file QuadraticSolver-Android-Kotlin.zip
```

---

## 5. Hướng dẫn cài đặt và chạy thử

### Cách 1: Chạy ứng dụng Android trên Android Studio / Thiết bị thật
1. Mở **Android Studio** (khuyến nghị phiên bản Otter 2025.2.3+ hỗ trợ AGP 9.x và Gradle 9.6.0).
2. Chọn **File → Open** và trỏ tới thư mục `android-project/` (hoặc bấm **Tải Project (.zip)** trên giao diện web rồi giải nén).
3. Chờ Gradle đồng bộ các thư viện Jetpack Compose & Material 3.
4. Chọn thiết bị ảo (**Android Emulator**, API 24+) hoặc điện thoại Android thật đã bật USB Debugging, sau đó nhấn **Run** (`Shift + F10`).

### Cách 2: Chạy bản Web Preview & Trình xem mã nguồn
```bash
npm install
npm run dev
```
Truy cập địa chỉ `http://localhost:3000` trên trình duyệt để trải nghiệm trực tiếp 3 màn hình giao diện, thử nghiệm đồ thị Parabol và tải xuống mã nguồn Android `.zip`.

---

## 6. Tác giả

- **Họ và tên:** Nguyễn Minh Anh
- **Định hướng:** Lập trình di động Android (Kotlin · Jetpack Compose · Material Design 3)
- **Liên hệ:** `minhanh.dev@example.edu.vn`

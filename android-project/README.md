# QuadSolve Android — Giải Phương Trình Bậc Hai (Kotlin & Material Design 3)

Ứng dụng Android viết bằng **Kotlin** và **Jetpack Compose (Material Design 3)** giải phương trình bậc hai $ax^2 + bx + c = 0$, hiển thị lời giải từng bước và vẽ đồ thị Parabol trực quan qua `Compose Canvas`.

## Cấu trúc 3 màn hình
1. **`IntroScreen.kt` (Giới thiệu bài toán):** Công thức tổng quát, biện luận $\Delta = b^2 - 4ac$, tọa độ đỉnh Parabol và định lý Vi-ét.
2. **`SolverScreen.kt` (Giải bài toán):** Nhập liệu $a, b, c$ + thanh trượt `Slider`, các bài toán mẫu `FilterChip`, đồ thị `ParabolaCanvas` và phân tích từng bước giải.
3. **`AuthorScreen.kt` (Thông tin tác giả):** Thông tin tác giả, công nghệ áp dụng và nút gửi email qua `Intent.ACTION_SENDTO`.

## Yêu cầu môi trường
- Android Studio Otter (2025.2.3) trở lên
- JDK 17+
- Android Gradle Plugin `9.0.1` · Gradle `9.6.0`
- Android SDK 35 (`minSdk = 24`, `targetSdk = 35`)
- Jetpack Compose BOM `2024.10.01`

## Cách chạy
1. Mở thư mục này bằng **Android Studio**.
2. Chờ Gradle Sync hoàn tất.
3. Nhấn **Run** để chạy trên Android Emulator hoặc thiết bị thật.

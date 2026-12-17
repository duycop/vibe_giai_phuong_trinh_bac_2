import React, { useState } from 'react';
import { Code2, GraduationCap, Mail, Smartphone, User } from 'lucide-react';

interface AuthorViewProps {
  onOpenKotlinSource?: () => void;
}

export const AuthorView: React.FC<AuthorViewProps> = ({ onOpenKotlinSource }) => {
  const [avatarError, setAvatarError] = useState(false);

  return (
    <div className="space-y-4 p-4 pb-6">
      {/* Author Profile Card */}
      <section className="rounded-3xl border border-slate-200 bg-white p-5 text-center dark:border-slate-800 dark:bg-[#191D26]">
        <div className="mx-auto h-20 w-20 overflow-hidden rounded-full border border-slate-200 bg-[#D8E2FF] dark:border-slate-700 dark:bg-[#004494]">
          {!avatarError ? (
            <img
              src="/src/assets/images/author_developer_avatar_1797467907033.jpg"
              alt="Chân dung tác giả Nguyễn Minh Anh"
              referrerPolicy="no-referrer"
              onError={() => setAvatarError(true)}
              className="h-full w-full object-cover"
            />
          ) : (
            <div className="flex h-full w-full items-center justify-center">
              <User className="h-9 w-9 text-[#005AC1] dark:text-[#ADC6FF]" />
            </div>
          )}
        </div>

        <h2 className="mt-3 text-lg font-semibold text-slate-900 dark:text-slate-100">
          Nguyễn Minh Anh
        </h2>
        <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
          Lập trình viên Android · Khoa Công nghệ Thông tin
        </p>
        <p className="mt-3 text-sm leading-relaxed text-slate-600 dark:text-slate-300">
          Thiết kế và phát triển ứng dụng học tập trực quan trên nền tảng di động Android, kết hợp ngôn ngữ Kotlin hiện đại với hệ thống giao diện Material Design 3.
        </p>
      </section>

      {/* Project & Technical Details */}
      <section className="divide-y divide-slate-100 rounded-2xl border border-slate-200 bg-white dark:divide-slate-800 dark:border-slate-800 dark:bg-[#191D26]">
        <div className="flex items-start gap-3 p-4">
          <Code2 className="mt-0.5 h-5 w-5 shrink-0 text-[#005AC1] dark:text-[#ADC6FF]" />
          <div className="min-w-0">
            <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100">
              Ngôn ngữ &amp; Kiến trúc
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Kotlin 2.0 · Jetpack Compose · Material Design 3 (Material You) · Compose Canvas
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4">
          <Smartphone className="mt-0.5 h-5 w-5 shrink-0 text-[#005AC1] dark:text-[#ADC6FF]" />
          <div className="min-w-0">
            <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100">
              Cấu trúc ứng dụng Android
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              3 màn hình điều hướng qua NavigationBar: Giới thiệu bài toán, Giải toán &amp; Đồ thị, Thông tin tác giả.
            </p>
          </div>
        </div>

        <div className="flex items-start gap-3 p-4">
          <GraduationCap className="mt-0.5 h-5 w-5 shrink-0 text-[#005AC1] dark:text-[#ADC6FF]" />
          <div className="min-w-0">
            <h3 className="text-sm font-medium text-slate-900 dark:text-slate-100">
              Mục tiêu đề tài
            </h3>
            <p className="mt-0.5 text-xs leading-relaxed text-slate-600 dark:text-slate-400">
              Hỗ trợ học sinh, sinh viên kiểm tra nhanh nghiệm thực/phức và quan sát sự thay đổi của Parabol theo các hệ số a, b, c.
            </p>
          </div>
        </div>
      </section>

      {/* Contact & Source Actions */}
      <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
        <a
          href="mailto:minhanh.dev@example.edu.vn?subject=Phan%20hoi%20ung%20dung%20Giai%20Phuong%20Trinh%20Bac%20Hai"
          className="flex min-h-[46px] items-center justify-center gap-2 rounded-full bg-[#D8E2FF] px-4 py-2.5 text-sm font-semibold text-[#001A41] transition-colors hover:bg-[#C6D5FF] dark:bg-[#004494] dark:text-[#D8E2FF] dark:hover:bg-[#0053B3]"
        >
          <Mail className="h-4 w-4" />
          <span>Gửi Email</span>
        </a>

        {onOpenKotlinSource && (
          <button
            type="button"
            onClick={onOpenKotlinSource}
            className="flex min-h-[46px] items-center justify-center gap-2 rounded-full border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-slate-800 transition-colors hover:bg-slate-50 dark:border-slate-700 dark:bg-[#191D26] dark:text-slate-200 dark:hover:bg-slate-800"
          >
            <Code2 className="h-4 w-4" />
            <span>Xem mã nguồn Kotlin</span>
          </button>
        )}
      </div>
    </div>
  );
};

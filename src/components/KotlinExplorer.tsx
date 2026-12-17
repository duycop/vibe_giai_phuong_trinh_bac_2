import React, { useState } from 'react';
import { Check, Copy, Download, FileCode2, FolderOpen } from 'lucide-react';
import { ANDROID_PROJECT_FILES, AndroidProjectFile } from '../data/androidFiles';

interface KotlinExplorerProps {
  selectedFileId: string;
  onSelectFile: (id: string) => void;
  onDownloadZip: () => void;
}

const GROUPS: AndroidProjectFile['group'][] = [
  'Kotlin UI & Logic',
  'Gradle & Config',
  'Android Resources',
];

export const KotlinExplorer: React.FC<KotlinExplorerProps> = ({
  selectedFileId,
  onSelectFile,
  onDownloadZip,
}) => {
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const activeFile =
    ANDROID_PROJECT_FILES.find((f) => f.id === selectedFileId) ?? ANDROID_PROJECT_FILES[0];

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(activeFile.content);
      setCopiedId(activeFile.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {
      // Clipboard fallback ignored if blocked by iframe policy
    }
  };

  const lines = activeFile.content.split('\n');

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white dark:border-slate-800 dark:bg-[#151821]">
      {/* Explorer Header */}
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-slate-200 px-4 py-3 dark:border-slate-800">
        <div className="flex items-center gap-2.5 min-w-0">
          <FolderOpen className="h-5 w-5 shrink-0 text-[#005AC1] dark:text-[#ADC6FF]" />
          <div className="min-w-0">
            <h2 className="truncate text-sm font-semibold text-slate-900 dark:text-slate-100">
              Mã nguồn Android Studio (Kotlin + Material Design 3)
            </h2>
            <p className="truncate text-xs text-slate-500 dark:text-slate-400">
              {ANDROID_PROJECT_FILES.length} tệp dự án hoàn chỉnh · SDK 35 · Jetpack Compose
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 shrink-0">
          <button
            type="button"
            onClick={handleCopy}
            className="flex min-h-[40px] items-center gap-1.5 rounded-lg border border-slate-200 bg-slate-50 px-3 py-1.5 text-xs font-medium text-slate-700 transition-colors hover:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200 dark:hover:bg-slate-700"
          >
            {copiedId === activeFile.id ? (
              <>
                <Check className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Đã sao chép</span>
              </>
            ) : (
              <>
                <Copy className="h-3.5 w-3.5" />
                <span>Sao chép tệp</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={onDownloadZip}
            className="flex min-h-[40px] items-center gap-1.5 rounded-lg bg-[#005AC1] px-3.5 py-1.5 text-xs font-semibold text-white transition-colors hover:bg-[#004A9E] dark:bg-[#ADC6FF] dark:text-[#002E69] dark:hover:bg-[#97B5FA]"
          >
            <Download className="h-3.5 w-3.5" />
            <span>Tải .zip</span>
          </button>
        </div>
      </div>

      {/* Body Split: File Tree + Code Viewer */}
      <div className="grid min-h-0 flex-1 grid-cols-1 md:grid-cols-[240px_1fr]">
        {/* File Tree */}
        <aside className="max-h-56 overflow-y-auto border-b border-slate-200 bg-slate-50/70 p-3 md:max-h-[640px] md:border-r md:border-b-0 dark:border-slate-800 dark:bg-[#111318]">
          {GROUPS.map((group) => {
            const groupFiles = ANDROID_PROJECT_FILES.filter((f) => f.group === group);
            return (
              <div key={group} className="mb-4 last:mb-0">
                <p className="mb-1.5 px-2 text-xs font-semibold text-slate-500 dark:text-slate-400">
                  {group}
                </p>
                <div className="space-y-0.5">
                  {groupFiles.map((file) => {
                    const selected = file.id === activeFile.id;
                    return (
                      <button
                        key={file.id}
                        type="button"
                        onClick={() => onSelectFile(file.id)}
                        className={`flex min-h-[40px] w-full items-center gap-2 rounded-lg px-2.5 py-1.5 text-left text-xs transition-colors ${
                          selected
                            ? 'bg-[#D8E2FF] font-semibold text-[#001A41] dark:bg-[#004494] dark:text-[#D8E2FF]'
                            : 'text-slate-700 hover:bg-slate-200/60 dark:text-slate-300 dark:hover:bg-slate-800'
                        }`}
                      >
                        <FileCode2 className="h-3.5 w-3.5 shrink-0 opacity-75" />
                        <span className="truncate font-mono">{file.name}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </aside>

        {/* Code Viewer */}
        <div className="flex min-w-0 flex-col">
          <div className="border-b border-slate-200 bg-slate-50 px-4 py-2.5 dark:border-slate-800 dark:bg-[#191D26]">
            <p className="truncate font-mono text-xs font-medium text-slate-800 dark:text-slate-200">
              {activeFile.path}
            </p>
            <p className="mt-0.5 text-xs text-slate-500 dark:text-slate-400">
              {activeFile.summary}
            </p>
          </div>

          <div className="max-h-[480px] flex-1 overflow-auto bg-[#F8FAFC] p-3 font-mono text-xs leading-5 md:max-h-[580px] dark:bg-[#0E1117]">
            <table className="w-full border-collapse">
              <tbody>
                {lines.map((line, i) => (
                  <tr key={i} className="hover:bg-slate-200/40 dark:hover:bg-slate-800/40">
                    <td className="w-10 select-none pr-3 text-right text-slate-400 tabular-nums dark:text-slate-600">
                      {i + 1}
                    </td>
                    <td className="whitespace-pre text-slate-800 dark:text-slate-200">
                      {line || ' '}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
};

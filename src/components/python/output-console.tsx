"use client";

import { CheckCircle2, XCircle, Clock, Cpu, Terminal } from "lucide-react";

export type RunResult = {
  status: { id: number; description: string };
  stdout: string;
  stderr: string;
  compileOutput: string;
  message: string;
  time?: string | null;
  memory?: number | null;
  passed?: boolean | null;
  error?: string;
  hint?: string;
};

type Props = {
  result: RunResult | null;
  loading: boolean;
};

const STATUS_VI: Record<number, string> = {
  1: "Đang chờ...",
  2: "Đang chạy...",
  3: "Chạy thành công",
  4: "Sai kết quả",
  5: "Quá thời gian",
  6: "Lỗi biên dịch",
  7: "Lỗi runtime",
  8: "Lỗi runtime",
  9: "Lỗi runtime",
  10: "Lỗi runtime",
  11: "Lỗi runtime",
  12: "Lỗi runtime",
  13: "Lỗi runtime",
};

export default function OutputConsole({ result, loading }: Props) {
  let content: React.ReactNode = null;

  if (loading) {
    content = (
      <div className="flex items-center gap-3 text-zinc-400 py-4">
        <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-zinc-500 border-t-emerald-400" />
        <span>Đang gửi code đến Judge0...</span>
      </div>
    );
  } else if (result?.error) {
    content = (
      <div className="space-y-2">
        <div className="flex items-start gap-2 text-red-400">
          <XCircle className="h-4 w-4 mt-0.5 shrink-0" />
          <div>
            <p className="font-semibold">Lỗi kết nối Judge0</p>
            <p className="text-sm text-red-300/80 mt-1">{result.error}</p>
            {result.hint && (
              <p className="text-xs text-amber-400/90 mt-2">💡 {result.hint}</p>
            )}
          </div>
        </div>
      </div>
    );
  } else if (result) {
    const statusText = STATUS_VI[result.status.id] ?? result.status.description;
    const isError = result.status.id !== 3 && result.status.id !== 4;
    const hasStdout = result.stdout && result.stdout.length > 0;
    const hasStderr = result.stderr && result.stderr.length > 0;
    const hasCompileErr =
      result.compileOutput && result.compileOutput.length > 0;

    content = (
      <div className="space-y-3">
        {/* Status banner */}
        <div
          className={`flex items-center gap-2 px-3 py-2 rounded-md text-sm font-medium ${
            result.status.id === 3
              ? "bg-emerald-500/15 text-emerald-300"
              : result.status.id === 4
                ? "bg-amber-500/15 text-amber-300"
                : "bg-red-500/15 text-red-300"
          }`}
        >
          {result.status.id === 3 ? (
            <CheckCircle2 className="h-4 w-4" />
          ) : (
            <XCircle className="h-4 w-4" />
          )}
          <span>{statusText}</span>
          {result.time && (
            <span className="ml-auto flex items-center gap-1 text-xs opacity-80">
              <Clock className="h-3 w-3" /> {result.time}s
            </span>
          )}
          {result.memory != null && (
            <span className="flex items-center gap-1 text-xs opacity-80">
              <Cpu className="h-3 w-3" /> {result.memory} KB
            </span>
          )}
        </div>

        {/* Pass/Fail indicator (chỉ khi có expectedOutput) */}
        {result.passed !== null && (
          <div
            className={`rounded-md px-3 py-2 text-sm font-semibold ${
              result.passed
                ? "bg-emerald-500/10 text-emerald-300 border border-emerald-500/30"
                : "bg-rose-500/10 text-rose-300 border border-rose-500/30"
            }`}
          >
            {result.passed
              ? "🎉 Chính xác! Bài làm đúng kết quả mong đợi."
              : "❌ Chưa đúng. Hãy xem kết quả và thử lại."}
          </div>
        )}

        {/* Output text */}
        {hasStdout && (
          <div>
            <p className="text-xs uppercase tracking-wider text-zinc-400 mb-1">
              Kết quả (stdout)
            </p>
            <pre className="bg-black/40 rounded-md p-3 text-sm text-emerald-200 whitespace-pre-wrap break-words font-mono">
              {result.stdout}
            </pre>
          </div>
        )}

        {hasCompileErr && (
          <div>
            <p className="text-xs uppercase tracking-wider text-red-400 mb-1">
              Lỗi biên dịch
            </p>
            <pre className="bg-black/40 rounded-md p-3 text-sm text-red-300 whitespace-pre-wrap break-words font-mono">
              {result.compileOutput}
            </pre>
          </div>
        )}

        {hasStderr && (
          <div>
            <p className="text-xs uppercase tracking-wider text-red-400 mb-1">
              Lỗi runtime (stderr)
            </p>
            <pre className="bg-black/40 rounded-md p-3 text-sm text-red-300 whitespace-pre-wrap break-words font-mono">
              {result.stderr}
            </pre>
          </div>
        )}

        {!hasStdout && !hasStderr && !hasCompileErr && !isError && (
          <p className="text-zinc-500 text-sm italic">
            Chương trình chạy xong nhưng không in ra gì. Có thể bạn quên dùng{" "}
            <code className="text-emerald-300">print()</code>?
          </p>
        )}
      </div>
    );
  } else {
    content = (
      <div className="flex flex-col items-center justify-center py-10 text-zinc-500">
        <Terminal className="h-8 w-8 mb-2 opacity-50" />
        <p className="text-sm">
          Nhấn <span className="text-emerald-400 font-semibold">Chạy code</span>{" "}
          để xem kết quả.
        </p>
        <p className="text-xs mt-1 opacity-70">
          Code sẽ được gửi đến Judge0 và chạy trong sandbox an toàn.
        </p>
      </div>
    );
  }

  return (
    <div className="bg-[#0d1117] rounded-lg border border-zinc-800 p-4 min-h-[260px]">
      <div className="flex items-center gap-2 mb-3 text-zinc-400">
        <Terminal className="h-4 w-4" />
        <span className="text-xs font-semibold uppercase tracking-wider">
          Console
        </span>
      </div>
      {content}
    </div>
  );
}

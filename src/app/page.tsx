"use client";

import { useEffect, useMemo, useState } from "react";
import {
  Play,
  RotateCcw,
  CheckCircle2,
  BookOpen,
  Code2,
  Lightbulb,
  ChevronRight,
  GraduationCap,
  Terminal,
  Sparkles,
  ListChecks,
} from "lucide-react";
import { lessons, getLesson, type Lesson } from "@/data/lessons";
import CodeEditor from "@/components/python/code-editor";
import OutputConsole, { type RunResult } from "@/components/python/output-console";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent } from "@/components/ui/card";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { Textarea } from "@/components/ui/textarea";
import { toast } from "sonner";
import { Toaster } from "@/components/ui/sonner";

const LEVEL_COLOR: Record<Lesson["level"], string> = {
  "Cơ bản": "bg-emerald-500/15 text-emerald-300 border-emerald-500/30",
  "Trung bình": "bg-amber-500/15 text-amber-300 border-amber-500/30",
  "Nâng cao": "bg-rose-500/15 text-rose-300 border-rose-500/30",
};

const STORAGE_KEY = "python-learning-progress-v1";
const CODE_KEY = "python-learning-code-v1";

export default function Page() {
  const [activeId, setActiveId] = useState<string>(lessons[0].id);
  const [code, setCode] = useState<string>(lessons[0].exercise.starterCode);
  const [stdin, setStdin] = useState<string>(lessons[0].exercise.stdin ?? "");
  const [result, setResult] = useState<RunResult | null>(null);
  const [loading, setLoading] = useState(false);
  const [completed, setCompleted] = useState<Record<string, boolean>>({});
  const [showHint, setShowHint] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);

  const activeLesson = useMemo(() => getLesson(activeId)!, [activeId]);
  const progress = useMemo(() => {
    const done = Object.values(completed).filter(Boolean).length;
    return { done, total: lessons.length };
  }, [completed]);

  // Load progress + saved code (chạy 1 lần khi mount)
  useEffect(() => {
    try {
      const p = localStorage.getItem(STORAGE_KEY);
      if (p) setCompleted(JSON.parse(p));
    } catch {
      /* noop */
    }
  }, []);

  // Khi đổi bài học -> nạp code đã lưu / starter code
  useEffect(() => {
    try {
      const c = localStorage.getItem(CODE_KEY);
      if (c) {
        const map = JSON.parse(c) as Record<string, string>;
        if (map[activeId]) {
          setCode(map[activeId]);
        } else {
          setCode(activeLesson.exercise.starterCode);
        }
      } else {
        setCode(activeLesson.exercise.starterCode);
      }
    } catch {
      setCode(activeLesson.exercise.starterCode);
    }
    setStdin(activeLesson.exercise.stdin ?? "");
    setResult(null);
    setShowHint(false);
  }, [activeId, activeLesson.exercise.starterCode, activeLesson.exercise.stdin]);

  // Lưu code vào localStorage khi gõ
  useEffect(() => {
    const t = setTimeout(() => {
      try {
        const c = localStorage.getItem(CODE_KEY);
        const map = c ? (JSON.parse(c) as Record<string, string>) : {};
        map[activeId] = code;
        localStorage.setItem(CODE_KEY, JSON.stringify(map));
      } catch {
        /* noop */
      }
    }, 400);
    return () => clearTimeout(t);
  }, [code, activeId]);

  function loadExample() {
    setCode(activeLesson.example);
    toast.success("Đã nạp code mẫu. Nhấn “Chạy code” để xem kết quả.");
  }

  function resetCode() {
    setCode(activeLesson.exercise.starterCode);
    toast.info("Đã đặt lại code về bài tập.");
  }

  async function runCode() {
    if (!code.trim()) {
      toast.error("Vui lòng viết code trước khi chạy.");
      return;
    }
    setLoading(true);
    setResult(null);
    try {
      const res = await fetch("/api/run-code", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          code,
          stdin,
          expectedOutput: activeLesson.exercise.expectedOutput,
        }),
      });
      const data = (await res.json()) as RunResult;
      if (!res.ok) {
        setResult(data);
        toast.error("Chạy code thất bại. Xem console để biết chi tiết.");
      } else {
        setResult(data);
        if (data.passed === true) {
          toast.success("🎉 Chính xác! Bạn đã hoàn thành bài tập.");
          const next = { ...completed, [activeId]: true };
          setCompleted(next);
          try {
            localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
          } catch {
            /* noop */
          }
        } else if (data.passed === false) {
          toast.warning("Chưa đúng kết quả. Hãy xem console và thử lại.");
        } else if (data.status?.id === 3) {
          toast.success("Chạy thành công!");
        } else {
          toast.error("Code có lỗi. Xem console để biết chi tiết.");
        }
      }
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Lỗi không xác định";
      setResult({
        status: { id: 0, description: "Network Error" },
        stdout: "",
        stderr: "",
        compileOutput: "",
        message: "",
        error: msg,
      });
      toast.error("Không thể kết nối tới server.");
    } finally {
      setLoading(false);
    }
  }

  function goToNextLesson() {
    const idx = lessons.findIndex((l) => l.id === activeId);
    if (idx < lessons.length - 1) {
      setActiveId(lessons[idx + 1].id);
    } else {
      toast.success("🏁 Bạn đã hoàn thành tất cả bài học!");
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-zinc-950 via-zinc-900 to-zinc-950 text-zinc-100">
      <Toaster richColors position="top-right" />

      {/* HEADER */}
      <header className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur sticky top-0 z-30">
        <div className="px-4 md:px-6 py-3 flex items-center gap-3">
          <button
            className="md:hidden p-2 rounded-md hover:bg-zinc-800"
            onClick={() => setSidebarOpen((v) => !v)}
            aria-label="Mở menu bài học"
          >
            <ListChecks className="h-5 w-5" />
          </button>

          <div className="flex items-center gap-2">
            <div className="h-9 w-9 rounded-lg bg-gradient-to-br from-emerald-400 to-cyan-500 flex items-center justify-center shadow-lg shadow-emerald-500/20">
              <GraduationCap className="h-5 w-5 text-zinc-900" />
            </div>
            <div>
              <h1 className="text-base md:text-lg font-bold leading-tight">
                PythonKids
              </h1>
              <p className="text-[10px] md:text-xs text-zinc-400 leading-tight">
                Học lập trình Python cùng Judge0
              </p>
            </div>
          </div>

          <div className="ml-auto flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2 text-xs">
              <div className="h-2 w-32 bg-zinc-800 rounded-full overflow-hidden">
                <div
                  className="h-full bg-gradient-to-r from-emerald-400 to-cyan-400 transition-all"
                  style={{
                    width: `${progress.total ? (progress.done / progress.total) * 100 : 0}%`,
                  }}
                />
              </div>
              <span className="text-zinc-400 tabular-nums">
                {progress.done}/{progress.total} bài
              </span>
            </div>
            <Badge
              variant="outline"
              className="bg-emerald-500/10 text-emerald-300 border-emerald-500/30"
            >
              <Sparkles className="h-3 w-3 mr-1" />
              Python 3
            </Badge>
          </div>
        </div>
      </header>

      {/* MAIN */}
      <div className="flex-1 grid grid-cols-1 md:grid-cols-[280px_1fr]">
        {/* SIDEBAR */}
        <aside
          className={`${
            sidebarOpen ? "block" : "hidden"
          } md:block border-r border-zinc-800 bg-zinc-950/60 overflow-y-auto max-h-[40vh] md:max-h-[calc(100vh-57px)] sticky top-[57px]`}
        >
          <div className="p-3">
            <div className="flex items-center gap-2 px-2 py-2 text-xs uppercase tracking-wider text-zinc-500 font-semibold">
              <BookOpen className="h-3.5 w-3.5" />
              Lộ trình học
            </div>
            <ul className="space-y-1 mt-1">
              {lessons.map((l, i) => {
                const isActive = l.id === activeId;
                const isDone = completed[l.id];
                return (
                  <li key={l.id}>
                    <button
                      onClick={() => {
                        setActiveId(l.id);
                        setSidebarOpen(false);
                      }}
                      className={`w-full text-left px-3 py-2.5 rounded-lg flex items-start gap-2 transition-colors ${
                        isActive
                          ? "bg-emerald-500/15 text-emerald-200 border border-emerald-500/30"
                          : "hover:bg-zinc-800/60 text-zinc-300 border border-transparent"
                      }`}
                    >
                      <span className="text-lg leading-none mt-0.5">
                        {l.icon}
                      </span>
                      <span className="flex-1 min-w-0">
                        <span className="block text-xs font-medium truncate">
                          {l.title}
                        </span>
                        <span className="flex items-center gap-1.5 mt-0.5">
                          <span
                            className={`text-[10px] px-1.5 py-0.5 rounded border ${LEVEL_COLOR[l.level]}`}
                          >
                            {l.level}
                          </span>
                          <span className="text-[10px] text-zinc-500">
                            {l.duration}
                          </span>
                        </span>
                      </span>
                      {isDone && (
                        <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
                      )}
                      {isActive && !isDone && (
                        <ChevronRight className="h-4 w-4 text-emerald-400 shrink-0" />
                      )}
                    </button>
                  </li>
                );
              })}
            </ul>
          </div>
        </aside>

        {/* CONTENT */}
        <main className="overflow-y-auto max-h-[calc(100vh-57px)]">
          <div className="p-4 md:p-6 space-y-5">
            {/* Lesson header */}
            <div>
              <div className="flex items-center gap-2 text-sm text-zinc-400 mb-1">
                <span className="text-2xl">{activeLesson.icon}</span>
                <span>{activeLesson.level}</span>
                <span>·</span>
                <span>{activeLesson.duration}</span>
              </div>
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight">
                {activeLesson.title}
              </h2>
              <p className="text-zinc-400 mt-1">{activeLesson.summary}</p>
            </div>

            <Tabs defaultValue="learn" className="w-full">
              <TabsList className="bg-zinc-900 border border-zinc-800">
                <TabsTrigger value="learn" className="gap-1.5">
                  <BookOpen className="h-3.5 w-3.5" />
                  Lý thuyết
                </TabsTrigger>
                <TabsTrigger value="example" className="gap-1.5">
                  <Code2 className="h-3.5 w-3.5" />
                  Code mẫu
                </TabsTrigger>
                <TabsTrigger value="exercise" className="gap-1.5">
                  <Lightbulb className="h-3.5 w-3.5" />
                  Bài tập
                </TabsTrigger>
              </TabsList>

              {/* LEARN TAB */}
              <TabsContent value="learn" className="mt-4">
                <Card className="bg-zinc-900/60 border-zinc-800">
                  <CardContent className="p-5 md:p-6 space-y-4">
                    {activeLesson.theory.map((t, i) => (
                      <p
                        key={i}
                        className="text-sm md:text-base leading-relaxed text-zinc-200"
                      >
                        {t}
                      </p>
                    ))}
                    <div className="flex flex-wrap gap-1.5 pt-2 border-t border-zinc-800">
                      {activeLesson.keywords.map((k) => (
                        <Badge
                          key={k}
                          variant="secondary"
                          className="bg-zinc-800 text-zinc-300 font-mono text-xs"
                        >
                          #{k}
                        </Badge>
                      ))}
                    </div>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* EXAMPLE TAB */}
              <TabsContent value="example" className="mt-4">
                <Card className="bg-zinc-900/60 border-zinc-800">
                  <CardContent className="p-5 md:p-6 space-y-4">
                    <p className="text-sm text-zinc-400">
                      Đoạn code mẫu minh hoạ cho bài học. Bạn có thể bấm{" "}
                      <span className="text-emerald-300 font-semibold">
                        Nạp code mẫu
                      </span>{" "}
                      để đưa vào editor và chạy thử.
                    </p>
                    <pre className="bg-[#1e1e2e] rounded-lg p-4 text-sm font-mono text-zinc-100 overflow-x-auto border border-zinc-800">
                      {activeLesson.example}
                    </pre>
                    <Button
                      onClick={loadExample}
                      variant="outline"
                      className="bg-zinc-800/60 border-zinc-700 hover:bg-zinc-800 hover:text-emerald-300"
                    >
                      <Code2 className="h-4 w-4 mr-2" />
                      Nạp code mẫu vào editor
                    </Button>
                  </CardContent>
                </Card>
              </TabsContent>

              {/* EXERCISE TAB */}
              <TabsContent value="exercise" className="mt-4">
                <Card className="bg-zinc-900/60 border-zinc-800">
                  <CardContent className="p-5 md:p-6 space-y-4">
                    <div className="flex items-start gap-2">
                      <Lightbulb className="h-5 w-5 text-amber-400 shrink-0 mt-0.5" />
                      <div>
                        <h3 className="font-semibold text-amber-300 mb-1">
                          Đề bài
                        </h3>
                        <p className="text-sm text-zinc-300 whitespace-pre-wrap leading-relaxed">
                          {activeLesson.exercise.description}
                        </p>
                      </div>
                    </div>
                    {activeLesson.exercise.hint && (
                      <div>
                        <Button
                          variant="ghost"
                          size="sm"
                          onClick={() => setShowHint((v) => !v)}
                          className="text-zinc-400 hover:text-amber-300"
                        >
                          <Lightbulb className="h-3.5 w-3.5 mr-1" />
                          {showHint ? "Ẩn gợi ý" : "Hiện gợi ý"}
                        </Button>
                        {showHint && (
                          <p className="mt-2 text-sm text-amber-200/80 bg-amber-500/10 border border-amber-500/20 rounded-md p-3">
                            💡 {activeLesson.exercise.hint}
                          </p>
                        )}
                      </div>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>

            {/* CODE EDITOR + OUTPUT */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
              <div className="space-y-3">
                <div className="flex items-center justify-between">
                  <h3 className="text-sm font-semibold flex items-center gap-2 text-zinc-300">
                    <Code2 className="h-4 w-4 text-emerald-400" />
                    Trình soạn thảo
                  </h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={resetCode}
                    className="text-zinc-400 hover:text-zinc-200"
                  >
                    <RotateCcw className="h-3.5 w-3.5 mr-1" />
                    Đặt lại
                  </Button>
                </div>
                <CodeEditor
                  value={code}
                  onChange={setCode}
                  minHeight={360}
                />
                {activeLesson.exercise.stdin !== undefined && (
                  <div>
                    <label className="text-xs text-zinc-400 mb-1 block">
                      <Terminal className="h-3 w-3 inline mr-1" />
                      Đầu vào STDIN (dùng cho hàm input())
                    </label>
                    <Textarea
                      value={stdin}
                      onChange={(e) => setStdin(e.target.value)}
                      className="bg-zinc-900 border-zinc-700 font-mono text-sm"
                      rows={3}
                      placeholder="Nhập dữ liệu cho input() ở đây..."
                    />
                  </div>
                )}
                <div className="flex gap-2">
                  <Button
                    onClick={runCode}
                    disabled={loading}
                    className="flex-1 bg-gradient-to-r from-emerald-500 to-cyan-500 hover:from-emerald-400 hover:to-cyan-400 text-zinc-900 font-semibold"
                  >
                    {loading ? (
                      <>
                        <span className="h-4 w-4 mr-2 inline-block animate-spin rounded-full border-2 border-zinc-900 border-t-transparent" />
                        Đang chạy...
                      </>
                    ) : (
                      <>
                        <Play className="h-4 w-4 mr-2 fill-current" />
                        Chạy code
                      </>
                    )}
                  </Button>
                </div>
              </div>

              <div className="space-y-3">
                <h3 className="text-sm font-semibold flex items-center gap-2 text-zinc-300">
                  <Terminal className="h-4 w-4 text-emerald-400" />
                  Kết quả
                </h3>
                <OutputConsole result={result} loading={loading} />

                {result?.passed === true && (
                  <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
                    <p className="text-sm text-emerald-200 font-semibold mb-2 flex items-center gap-2">
                      <CheckCircle2 className="h-4 w-4" />
                      Hoàn thành bài tập!
                    </p>
                    <Button
                      onClick={goToNextLesson}
                      size="sm"
                      className="bg-emerald-500 hover:bg-emerald-400 text-zinc-900 font-semibold"
                    >
                      Bài tiếp theo
                      <ChevronRight className="h-4 w-4 ml-1" />
                    </Button>
                  </div>
                )}
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  );
}

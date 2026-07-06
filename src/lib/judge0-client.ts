/**
 * Client-side runner cho Judge0 — dùng khi deploy static (GitHub Pages).
 *
 * Judge0 public tại https://ce.judge0.com hỗ trợ CORS nên có thể fetch trực tiếp
 * từ trình duyệt, không cần server proxy.
 *
 * Nếu user tự host Judge0 (Docker), override base URL bằng localStorage key:
 *   localStorage.setItem("judge0_base_url", "http://localhost:2358")
 * (chỉ dùng cho dev local — trình duyệt sẽ chặn mixed content nếu HTTPS page gọi HTTP).
 */

const DEFAULT_JUDGE0_BASE_URL = "https://ce.judge0.com";
const PYTHON_LANG_ID = 71; // Python 3 trong Judge0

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

function getJudge0BaseUrl(): string {
  if (typeof window === "undefined") return DEFAULT_JUDGE0_BASE_URL;
  try {
    const v = localStorage.getItem("judge0_base_url");
    if (v && v.trim()) return v.trim().replace(/\/$/, "");
  } catch {
    /* noop */
  }
  return DEFAULT_JUDGE0_BASE_URL;
}

export async function runPythonCode(params: {
  code: string;
  stdin?: string;
  expectedOutput?: string;
}): Promise<RunResult> {
  const { code, stdin = "", expectedOutput } = params;

  if (!code.trim()) {
    throw new Error("Vui lòng nhập code trước khi chạy.");
  }

  const baseUrl = getJudge0BaseUrl();
  const body: Record<string, unknown> = {
    language_id: PYTHON_LANG_ID,
    source_code: code,
    stdin,
  };
  if (expectedOutput !== undefined && expectedOutput !== "") {
    body.expected_output = expectedOutput;
  }

  // Mode đồng bộ (wait=true): Judge0 sẽ chờ code chạy xong rồi trả kết quả
  const url = `${baseUrl}/submissions?base64_encoded=false&wait=true&fields=stdout,stderr,compile_output,message,status,time,memory,token`;

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), 25000);
  let res: Response;
  try {
    res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(body),
      signal: controller.signal,
    });
  } catch (e) {
    clearTimeout(timeout);
    const msg = e instanceof Error ? e.message : "Network error";
    return {
      status: { id: 0, description: "Network Error" },
      stdout: "",
      stderr: "",
      compileOutput: "",
      message: "",
      error: `Không thể kết nối Judge0 tại ${baseUrl}. (${msg})`,
      hint:
        "Trang này đang chạy tĩnh trên GitHub Pages. Judge0 public có thể bị giới hạn rate-limit. Bạn có thể tự host Judge0 (Docker) rồi mở DevTools và chạy: localStorage.setItem('judge0_base_url', 'http://localhost:2358')",
    };
  } finally {
    clearTimeout(timeout);
  }

  if (!res.ok) {
    const txt = await res.text().catch(() => "");
    return {
      status: { id: 0, description: "HTTP Error" },
      stdout: "",
      stderr: "",
      compileOutput: "",
      message: "",
      error: `Judge0 trả về HTTP ${res.status} ${res.statusText}. ${txt.slice(0, 200)}`,
    };
  }

  const result = (await res.json()) as {
    stdout?: string | null;
    stderr?: string | null;
    compile_output?: string | null;
    message?: string | null;
    status: { id: number; description: string };
    time?: string | null;
    memory?: number | null;
  };

  return {
    status: result.status,
    stdout: result.stdout ?? "",
    stderr: result.stderr ?? "",
    compileOutput: result.compile_output ?? "",
    message: result.message ?? "",
    time: result.time,
    memory: result.memory,
    passed:
      expectedOutput !== undefined && expectedOutput !== ""
        ? result.status.id === 3 &&
          (result.stdout ?? "").trim() === expectedOutput.trim()
        : null,
  };
}

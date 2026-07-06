import { NextRequest, NextResponse } from "next/server";

/**
 * API route chạy code Python thông qua Judge0.
 *
 * - Mặc định dùng public Judge0 instance tại https://ce.judge0.com
 *   (KHÔNG cần API key, hỗ trợ mode đồng bộ wait=true).
 * - Nếu user tự host Judge0 (docker-compose từ https://github.com/judge0/judge0),
 *   set env JUDGE0_BASE_URL=http://localhost:2358 (và JUDGE0_API_KEY nếu có).
 *
 * Tham khảo Judge0: https://github.com/judge0/judge0
 * Language ID Python 3: 71
 */

const JUDGE0_BASE_URL =
  process.env.JUDGE0_BASE_URL?.replace(/\/$/, "") ||
  "https://ce.judge0.com";

const JUDGE0_API_KEY = process.env.JUDGE0_API_KEY || "";
const JUDGE0_HOST_HEADER = process.env.JUDGE0_HOST_HEADER || "";

const PYTHON_LANG_ID = 71; // Python 3 trong Judge0

type Judge0SubmissionResult = {
  token?: string;
  stdout?: string | null;
  stderr?: string | null;
  compile_output?: string | null;
  message?: string | null;
  status: {
    id: number;
    description: string;
  };
  time?: string | null;
  memory?: number | null;
  exit_code?: number;
};

// Status codes Judge0:
// 1 -> In Queue, 2 -> Processing
// 3 -> Accepted, 4 -> Wrong Answer, 5 -> Time Limit Exceeded
// 6 -> Compilation Error, 7-13 -> Runtime Errors

export async function POST(req: NextRequest) {
  try {
    const payload = (await req.json()) as {
      code?: string;
      stdin?: string;
      expectedOutput?: string;
    };

    const code = payload.code ?? "";
    const stdin = payload.stdin ?? "";
    const expectedOutput = payload.expectedOutput;

    if (!code.trim()) {
      return NextResponse.json(
        { error: "Vui lòng nhập code trước khi chạy." },
        { status: 400 },
      );
    }

    const body: Record<string, unknown> = {
      language_id: PYTHON_LANG_ID,
      source_code: code,
      stdin,
    };
    if (expectedOutput !== undefined && expectedOutput !== "") {
      body.expected_output = expectedOutput;
    }

    const headers: Record<string, string> = {
      "Content-Type": "application/json",
    };
    if (JUDGE0_API_KEY) headers["X-RapidAPI-Key"] = JUDGE0_API_KEY;
    if (JUDGE0_HOST_HEADER) headers["X-RapidAPI-Host"] = JUDGE0_HOST_HEADER;

    // Mode đồng bộ (wait=true): Judge0 sẽ chờ code chạy xong rồi trả kết quả ngay
    const url = `${JUDGE0_BASE_URL}/submissions?base64_encoded=false&wait=true&fields=stdout,stderr,compile_output,message,status,time,memory,token`;

    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000); // 25s timeout
    let res: Response;
    try {
      res = await fetch(url, {
        method: "POST",
        headers,
        body: JSON.stringify(body),
        signal: controller.signal,
      });
    } finally {
      clearTimeout(timeout);
    }

    if (!res.ok) {
      const txt = await res.text();
      throw new Error(
        `Judge0 trả về HTTP ${res.status} ${res.statusText}. ${txt.slice(0, 200)}`,
      );
    }

    const result = (await res.json()) as Judge0SubmissionResult;

    return NextResponse.json({
      status: result.status,
      stdout: result.stdout ?? "",
      stderr: result.stderr ?? "",
      compileOutput: result.compile_output ?? "",
      message: result.message ?? "",
      time: result.time,
      memory: result.memory,
      // Đúng/sai so với kết quả mong đợi
      passed:
        expectedOutput !== undefined && expectedOutput !== ""
          ? result.status.id === 3 &&
            (result.stdout ?? "").trim() === expectedOutput.trim()
          : null,
    });
  } catch (err) {
    const message = err instanceof Error ? err.message : "Unknown error";
    return NextResponse.json(
      {
        error: message,
        hint: "Nếu Judge0 không khả dụng, hãy tự host Judge0 bằng docker-compose từ https://github.com/judge0/judge0 và set env JUDGE0_BASE_URL=http://localhost:2358.",
      },
      { status: 500 },
    );
  }
}

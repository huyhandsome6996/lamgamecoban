# 🐍 PythonKids — Học lập trình Python cùng Judge0

Trang web học lập trình Python cho học sinh, có tích hợp **chạy code thử trực tiếp trên trình duyệt** nhờ [Judge0](https://github.com/judge0/judge0).

## ✨ Tính năng

- **11 bài học** tiến độ từ cơ bản đến nâng cao: Hello World → Biến → Toán tử → If/else → Vòng lặp → Hàm → List → String → Input → Dictionary → Bài tập tổng hợp
- **Trình soạn thảo code** có syntax highlighting (Prism.js + Python)
- **Chạy code Python thật** qua Judge0 (sandbox an toàn, có giới hạn thời gian & bộ nhớ)
- **Tự chấm bài**: so sánh output của học sinh với kết quả mong đợi
- **Bảng tiến độ** lưu trong `localStorage` — học sinh thấy mình đã hoàn thành bao nhiêu bài
- **Gợi ý (hint)** cho mỗi bài tập
- **Hỗ trợ STDIN** cho các bài cần `input()`
- **Giao diện tối, responsive** — dùng tốt trên cả máy tính và điện thoại

## 🛠️ Công nghệ

| Thành phần | Công nghệ |
|---|---|
| Frontend | Next.js 16 (App Router), React 19, TypeScript |
| Styling | Tailwind CSS 4, shadcn/ui |
| Code editor | `react-simple-code-editor` + Prism.js |
| Backend chạy code | Judge0 (Python 3, language_id = 71) |
| Icons | `lucide-react` |

## 🚀 Chạy local

```bash
# 1. Cài đặt dependencies
bun install   # hoặc npm install / pnpm install

# 2. Chạy dev server
bun run dev   # mở http://localhost:3000
```

## 🌐 Deploy lên GitHub Pages

Repo này đã có sẵn GitHub Actions workflow tự động build & deploy lên GitHub Pages.

### Cách kích hoạt (chỉ làm 1 lần):

1. Push code lên branch `main` (đã làm rồi)
2. Vào repo trên GitHub → **Settings** → **Pages**
3. Mục **Build and deployment** → **Source**: chọn **GitHub Actions**
4. Workflow `.github/workflows/deploy.yml` sẽ tự chạy mỗi khi push.
   Xem tiến trình tại tab **Actions** trên GitHub.
5. Sau ~1-2 phút, trang sẽ live tại:
   **https://huyhandsome6996.github.io/lamgamecoban/**

### Build local (kiểm tra trước khi push)

```bash
bun run build:gh   # tạo thư mục out/ chứa static site
```

### Lưu ý khi dùng trên GitHub Pages

- Trang gọi **Judge0 public** (`https://ce.judge0.com`) trực tiếp từ trình duyệt
  (Judge0 có CORS). Nếu Judge0 public bị rate-limit, bạn có thể tự host Judge0
  rồi mở DevTools Console và chạy:
  ```js
  localStorage.setItem("judge0_base_url", "http://localhost:2358");
  ```
  (Lưu ý: trình duyệt chặn HTTPS page gọi HTTP — chỉ dùng cho dev local.)
- `basePath` được set tự động thành `/lamgamecoban` khi build.
- File `.nojekyll` trong `public/` đảm bảo GitHub Pages không bỏ qua các file `_next/`.

## ⚙️ Cấu hình Judge0

Mặc định app dùng **public Judge0** tại `https://ce.judge0.com` (không cần API key).

Nếu muốn tự host Judge0 (khuyên dùng cho production để tránh rate-limit):

1. Clone và chạy Judge0 bằng Docker:
   ```bash
   git clone https://github.com/judge0/judge0.git --depth=1
   cd judge0
   docker-compose up -d
   ```
2. Tạo file `.env.local` ở root project:
   ```
   JUDGE0_BASE_URL=http://localhost:2358
   ```
3. Restart dev server.

Nếu dùng Judge0 via RapidAPI:
```
JUDGE0_BASE_URL=https://judge0-ce.p.rapidapi.com
JUDGE0_API_KEY=your_rapidapi_key
JUDGE0_HOST_HEADER=judge0-ce.p.rapidapi.com
```

## 📚 Cấu trúc bài học

Mỗi bài học (xem `src/data/lessons.ts`) gồm:

- `theory` — các đoạn lý thuyết ngắn gọn, dễ hiểu cho học sinh
- `keywords` — các từ khoá Python liên quan (hiển thị như hashtag)
- `example` — code mẫu để học sinh chạy thử
- `exercise` — bài tập với `starterCode`, `expectedOutput`, `hint` (và `stdin` nếu cần)

Để thêm bài học mới, chỉ cần thêm 1 object vào mảng `lessons` trong `src/data/lessons.ts`.

## 🔒 Bảo mật

- Code học sinh chạy trong **sandbox của Judge0**, cách ly khỏi server
- Mỗi submission có timeout (~5s) và giới hạn bộ nhớ (~256MB)
- Không có authentication — phù hợp cho môi trường học tập demo

## 📝 License

MIT — tự do sử dụng cho mục đích giáo dục.

/**
 * Curriculum học Python cho học sinh.
 * Mỗi bài học gồm:
 *  - id, title, level, icon, duration
 *  - theory: lý thuyết dạng markdown đơn giản
 *  - example: code mẫu
 *  - exercise: bài tập với starterCode + expectedOutput (dùng để kiểm tra)
 */

export type Lesson = {
  id: string;
  title: string;
  level: "Cơ bản" | "Trung bình" | "Nâng cao";
  icon: string; // emoji
  duration: string;
  summary: string;
  theory: string[];
  keywords: string[];
  example: string;
  exercise: {
    description: string;
    starterCode: string;
    stdin?: string;
    expectedOutput: string;
    hint?: string;
  };
};

export const lessons: Lesson[] = [
  {
    id: "hello-world",
    title: "Bài 1 — Hello, Python!",
    level: "Cơ bản",
    icon: "👋",
    duration: "10 phút",
    summary: "Viết chương trình Python đầu tiên: in chữ ra màn hình.",
    theory: [
      "Hàm `print()` dùng để in một thông điệp ra màn hình (console). Đây là cách phổ biến nhất để chương trình giao tiếp với người dùng.",
      "Trong Python, chuỗi văn bản (string) được đặt trong ngoặc kép đơn `'...'` hoặc ngoặc kép kép `\"...\"`. Cả hai cách đều hợp lệ và tương đương nhau.",
      "Python là ngôn ngữ không cần dấu chấm phẩy `;` ở cuối câu lệnh. Mỗi câu lệnh nằm trên một dòng riêng biệt.",
      "Ví dụ: `print('Xin chào')` sẽ in ra dòng chữ `Xin chào`.",
    ],
    keywords: ["print", "string", "console"],
    example: `# In lời chào ra màn hình
print("Hello, World!")
print("Xin chào, Python!")`,
    exercise: {
      description:
        "Hãy sửa đoạn code bên dưới để in ra đúng hai dòng:\n`Toi ten la Python`\n`Toi dang hoc lap trinh`",
      starterCode: `# Viet code cua ban vao day
print("Hello")`,
      expectedOutput: "Toi ten la Python\nToi dang hoc lap trinh",
      hint: "Bạn cần 2 lệnh print(), mỗi lệnh in một dòng. Nhớ không cần dấu chấm phẩy.",
    },
  },
  {
    id: "variables",
    title: "Bài 2 — Biến và kiểu dữ liệu",
    level: "Cơ bản",
    icon: "📦",
    duration: "15 phút",
    summary: "Lưu trữ thông tin bằng biến, làm quen với số và chuỗi.",
    theory: [
      "Biến (variable) là một cái tên dùng để lưu trữ giá trị. Bạn gán giá trị cho biến bằng dấu `=`. Ví dụ: `tuoi = 12` tạo một biến tên `tuoi` chứa giá trị 12.",
      "Python tự động nhận biết kiểu dữ liệu: số nguyên (`int`), số thập phân (`float`), chuỗi (`str`), đúng/sai (`bool`). Bạn không cần khai báo kiểu trước.",
      "Dùng hàm `type(x)` để biết kiểu của một biến. Dùng `f\"...\"` (f-string) để chèn giá trị biến vào chuỗi dễ dàng.",
      "Quy tắc đặt tên biến: bắt đầu bằng chữ hoặc dấu `_`, không chứa khoảng trắng, không trùng từ khoá của Python (như `if`, `for`).",
    ],
    keywords: ["variable", "int", "float", "str", "f-string"],
    example: `ten = "An"
tuoi = 14
chieu_cao = 1.6
la_hoc_sinh = True

print(f"Toi ten la {ten}")
print(f"Toi {tuoi} tuoi, cao {chieu_cao} met")
print(type(tuoi))`,
    exercise: {
      description:
        "Tạo 2 biến: `ten` chứa chuỗi `Mai`, `tuoi` chứa số `15`. In ra đúng định dạng:\n`Mai nam nay 15 tuoi`",
      starterCode: `# Tao bien ten va tuoi
# In ra ket qua`,
      expectedOutput: "Mai nam nay 15 tuoi",
      hint: "Dùng f-string: print(f\"{ten} nam nay {tuoi} tuoi\")",
    },
  },
  {
    id: "operators",
    title: "Bài 3 — Toán tử và biểu thức",
    level: "Cơ bản",
    icon: "➕",
    duration: "15 phút",
    summary: "Cộng, trừ, nhân, chia, chia lấy dư và lũy thừa trong Python.",
    theory: [
      "Python hỗ trợ các toán tử số học: `+` (cộng), `-` (trừ), `*` (nhân), `/` (chia). Kết quả của phép chia luôn là số thập phân (float).",
      "Phép chia lấy phần nguyên `//`, phép chia lấy phần dư `%`, và phép lũy thừa `**`. Ví dụ: `7 // 2 = 3`, `7 % 2 = 1`, `2 ** 3 = 8`.",
      "Thứ tự thực hiện giống toán học: nhân/chia trước, cộng/trừ sau. Dùng ngoặc `()` để nhóm lại.",
      "Có thể kết hợp toán tử với biến: `diem = diem + 1` hoặc viết tắt `diem += 1`.",
    ],
    keywords: ["arithmetic", "modulo", "power", "operator"],
    example: `a = 10
b = 3

print("Tong:", a + b)
print("Hieu:", a - b)
print("Tich:", a * b)
print("Chia:", a / b)
print("Chia nguyen:", a // b)
print("Chia du:", a % b)
print("Luy thua:", a ** b)`,
    exercise: {
      description:
        "Tính tổng và tích của 2 số 8 và 5. In ra 2 dòng:\n`Tong = 13`\n`Tich = 40`",
      starterCode: `a = 8
b = 5
# Tinh tong va tich, in ra man hinh`,
      expectedOutput: "Tong = 13\nTich = 40",
      hint: 'Dùng print(f"Tong = {a+b}") và print(f"Tich = {a*b}")',
    },
  },
  {
    id: "if-else",
    title: "Bài 4 — Cấu trúc điều kiện",
    level: "Cơ bản",
    icon: "🔀",
    duration: "20 phút",
    summary: "Ra quyết định trong code bằng if / elif / else.",
    theory: [
      "Lệnh `if` cho phép chương trình chạy một khối code chỉ khi điều kiện đúng. Cú pháp: `if dieu_kien:` rồi xuống dòng và thụt lề (indent) cho khối lệnh bên trong.",
      "Thụt lề (indentation) trong Python RẤT QUAN TRỌNG — nó xác định khối lệnh. Mặc định dùng 4 dấu cách.",
      "Dùng `elif` (viết tắt else if) để kiểm tra nhiều điều kiện khác nhau. Dùng `else` cho trường hợp còn lại (không cần điều kiện).",
      "Các toán tử so sánh: `==` (bằng), `!=` (khác), `>`, `<`, `>=`, `<=`. Các toán tử logic: `and`, `or`, `not`.",
    ],
    keywords: ["if", "elif", "else", "comparison", "indentation"],
    example: `diem = 8

if diem >= 9:
    print("Xuat sac")
elif diem >= 7:
    print("Kha")
elif diem >= 5:
    print("Trung binh")
else:
    print("Can co gang")`,
    exercise: {
      description:
        "Cho biến `so = 7`. Nếu `so` chia hết cho 2, in `So chan`. Ngược lại in `So le`.",
      starterCode: `so = 7
# Viet cau lenh if/else o day`,
      expectedOutput: "So le",
      hint: "Dùng `so % 2 == 0` để kiểm tra số chẵn.",
    },
  },
  {
    id: "loops",
    title: "Bài 5 — Vòng lặp for & while",
    level: "Trung bình",
    icon: "🔁",
    duration: "20 phút",
    summary: "Lặp lại một khối lệnh nhiều lần.",
    theory: [
      "Vòng lặp `for` dùng để duyệt qua một tập hợp (như range, list, string). Cú pháp: `for i in range(5):` sẽ lặp 5 lần với i = 0,1,2,3,4.",
      "`range(n)` tạo dãy số từ 0 đến n-1. `range(a, b)` từ a đến b-1. `range(a, b, step)` có bước nhảy `step`.",
      "Vòng lặp `while` lặp khi điều kiện còn đúng. Cẩn thận vòng lặp vô hạn nếu quên tăng biến đếm!",
      "Dùng `break` để thoát vòng lặp ngay lập tức, `continue` để bỏ qua vòng lặp hiện tại và chuyển sang vòng tiếp theo.",
    ],
    keywords: ["for", "while", "range", "break", "continue"],
    example: `# In cac so tu 1 den 5
for i in range(1, 6):
    print(i)

# Tinh tong 1 + 2 + ... + 10
tong = 0
for i in range(1, 11):
    tong += i
print("Tong:", tong)`,
    exercise: {
      description:
        "Dùng vòng lặp for để in ra các số từ 1 đến 5, mỗi số trên một dòng.",
      starterCode: `# Dung for va range de in 1 2 3 4 5`,
      expectedOutput: "1\n2\n3\n4\n5",
      hint: "for i in range(1, 6): print(i)",
    },
  },
  {
    id: "functions",
    title: "Bài 6 — Hàm (function)",
    level: "Trung bình",
    icon: "🧩",
    duration: "25 phút",
    summary: "Đóng gói code thành khối tái sử dụng được.",
    theory: [
      "Hàm là một khối code có tên, có thể gọi lại nhiều lần. Định nghĩa bằng từ khoá `def`. Ví dụ: `def chao(ten):` tạo hàm `chao` nhận 1 tham số.",
      "Hàm có thể trả về kết quả bằng từ khoá `return`. Khi gặp `return`, hàm kết thúc và trả giá trị về nơi gọi.",
      "Tham số (parameter) là biến nhận giá trị khi hàm được gọi. Đối số (argument) là giá trị thực truyền vào.",
      "Hàm giúp code gọn gàng, dễ đọc và tái sử dụng. Nguyên tắc DRY: Don't Repeat Yourself (đừng lặp lại chính mình).",
    ],
    keywords: ["def", "return", "parameter", "argument"],
    example: `def chao(ten):
    return f"Xin chao, {ten}!"

def tong(a, b):
    return a + b

print(chao("An"))
print(chao("Mai"))
print("Tong:", tong(3, 5))`,
    exercise: {
      description:
        "Viết hàm `binh_phuong(x)` trả về bình phương của x. Gọi `binh_phuong(6)` và in kết quả.\nKết quả mong đợi: `36`",
      starterCode: `def binh_phuong(x):
    # Viet code tra ve x * x
    pass

# Goi ham va in ket qua`,
      expectedOutput: "36",
      hint: "Trong hàm dùng `return x * x`. Sau đó gọi `print(binh_phuong(6))`.",
    },
  },
  {
    id: "lists",
    title: "Bài 7 — Danh sách (list)",
    level: "Trung bình",
    icon: "📋",
    duration: "25 phút",
    summary: "Lưu nhiều giá trị trong một biến.",
    theory: [
      "List (danh sách) lưu nhiều giá trị theo thứ tự, đặt trong ngoặc vuông `[]`. Ví dụ: `diem = [8, 9, 7, 10]`.",
      "Truy cập phần tử theo chỉ số (index), bắt đầu từ 0: `diem[0]` là phần tử đầu tiên. Dùng chỉ số âm để đếm từ cuối: `diem[-1]` là phần tử cuối.",
      "Các phương thức hay dùng: `append(x)` (thêm vào cuối), `pop()` (lấy ra cuối), `len(list)` (số phần tử), `sort()` (sắp xếp).",
      "Duyệt list bằng `for x in danh_sach:`. Dùng `enumerate` nếu cần cả chỉ số và giá trị.",
    ],
    keywords: ["list", "index", "append", "len", "sort"],
    example: `diem = [8, 9, 7, 10, 6]

print("So phan tu:", len(diem))
print("Diem dau:", diem[0])
print("Diem cuoi:", diem[-1])

diem.append(9)
print("Sau khi them:", diem)

tong = sum(diem)
print("Tong diem:", tong)
print("Diem trung binh:", tong / len(diem))`,
    exercise: {
      description:
        "Tạo list `so = [3, 1, 4, 1, 5]`. Tính tổng các phần tử và in ra: `Tong = 14`",
      starterCode: `so = [3, 1, 4, 1, 5]
# Tinh tong va in ra "Tong = 14"`,
      expectedOutput: "Tong = 14",
      hint: "Dùng `sum(so)` để tính tổng. Dùng f-string để in ra.",
    },
  },
  {
    id: "strings",
    title: "Bài 8 — Xử lý chuỗi (string)",
    level: "Trung bình",
    icon: "✏️",
    duration: "25 phút",
    summary: "Các thao tác phổ biến với chuỗi ký tự.",
    theory: [
      "Chuỗi (string) là một dãy ký tự, đặt trong ngoặc đơn hoặc kép. Có thể duyệt từng ký tự bằng vòng lặp for.",
      "Dùng `+` để nối chuỗi, `*` để lặp chuỗi. Dùng `len(s)` để lấy độ dài. Dùng `s.upper()`, `s.lower()` để chuyển hoa/thường.",
      "Cắt chuỗi (slicing): `s[a:b]` lấy từ vị trí a đến b-1. `s[:3]` lấy 3 ký tự đầu. `s[-3:]` lấy 3 ký tự cuối.",
      "Hàm `s.split(sep)` tách chuỗi thành list. `'sep'.join(list)` ngược lại, ghép list thành chuỗi.",
    ],
    keywords: ["string", "slice", "split", "join", "upper", "lower"],
    example: `ho = "Nguyen"
ten = "An"
ho_ten = ho + " " + ten
print(ho_ten)
print("In hoa:", ho_ten.upper())
print("Do dai:", len(ho_ten))
print("3 ky tu dau:", ho_ten[:3])
print("3 ky tu cuoi:", ho_ten[-3:])

# Tach chuoi
cac_tu = "mot hai ba".split(" ")
print(cac_tu)`,
    exercise: {
      description:
        "Cho `s = \"hello\"`. In ra 2 dòng:\n`HELLO`\n`5`\n(dòng đầu là chuỗi in hoa, dòng sau là độ dài).",
      starterCode: `s = "hello"
# In chuoi in hoa va do dai cua no`,
      expectedOutput: "HELLO\n5",
      hint: "Dùng s.upper() và len(s).",
    },
  },
  {
    id: "input",
    title: "Bài 9 — Nhập dữ liệu từ bàn phím",
    level: "Trung bình",
    icon: "⌨️",
    duration: "20 phút",
    summary: "Dùng hàm input() để nhận dữ liệu người dùng nhập vào.",
    theory: [
      "Hàm `input(\"Thông báo: \")` hiển thị thông báo rồi chờ người dùng gõ và Enter. Kết quả trả về LUÔN LÀ CHUỖI (str).",
      "Để nhập số, cần ép kiểu: `n = int(input(\"Nhap so: \"))` chuyển sang số nguyên, hoặc `float(input(...))` sang số thập phân.",
      "Trong môi trường web này, bạn nhập dữ liệu vào ô STDIN (đầu vào). Code Python sẽ đọc dữ liệu đó bằng `input()`.",
      "Có thể đọc nhiều dòng bằng cách gọi `input()` nhiều lần hoặc dùng `sys.stdin.read()`.",
    ],
    keywords: ["input", "int", "float", "stdin"],
    example: `ten = input("Nhap ten: ")
tuoi = int(input("Nhap tuoi: "))

print(f"Xin chao {ten}")
print(f"5 nua ban se {tuoi + 5} tuoi")`,
    exercise: {
      description:
        "Đọc một số nguyên từ STDIN và in ra bình phương của nó.\nVí dụ nhập `4` thì in `16`.\n(Dùng ô STDIN bên dưới để nhập số.)",
      starterCode: `# Doc so nguyen tu input, in ra binh phuong
n = int(input())
# In ra n * n`,
      stdin: "4",
      expectedOutput: "16",
      hint: "Dùng int(input()) để đọc số nguyên. Sau đó print(n * n).",
    },
  },
  {
    id: "dict",
    title: "Bài 10 — Từ điển (dictionary)",
    level: "Nâng cao",
    icon: "🗂️",
    duration: "30 phút",
    summary: "Lưu dữ liệu dạng key-value (khoá - giá trị).",
    theory: [
      "Dictionary (dict) lưu các cặp `key: value`, đặt trong ngoặc nhọn `{}`. Ví dụ: `hs = {\"ten\": \"An\", \"tuoi\": 14}`.",
      "Truy cập giá trị qua key: `hs[\"ten\"]`. Thêm/sửa: `hs[\"diem\"] = 8`. Xoá: `del hs[\"tuoi\"]`.",
      "Duyệt dict: `for key in hs:` sẽ duyệt qua các key. `for k, v in hs.items():` duyệt cả key và value.",
      "Dict rất hữu ích khi cần ánh xạ (mapping): tên → thông tin, mã sản phẩm → giá, v.v.",
    ],
    keywords: ["dict", "key", "value", "items"],
    example: `hoc_sinh = {
    "ten": "An",
    "tuoi": 14,
    "lop": "8A"
}

print("Ten:", hoc_sinh["ten"])
print("Tuoi:", hoc_sinh["tuoi"])

hoc_sinh["diem"] = 9
print("Sau khi them diem:", hoc_sinh)

for key, value in hoc_sinh.items():
    print(f"{key}: {value}")`,
    exercise: {
      description:
        'Tạo dict `sp = {"ten": "But", "gia": 5000}`. In ra dòng:\n`But: 5000 VND`',
      starterCode: `sp = {"ten": "But", "gia": 5000}
# In ra "But: 5000 VND"`,
      expectedOutput: "But: 5000 VND",
      hint: 'Dùng f-string: print(f"{sp[\'ten\']}: {sp[\'gia\']} VND")',
    },
  },
  {
    id: "final",
    title: "Bài 11 — Bài tập tổng hợp",
    level: "Nâng cao",
    icon: "🏆",
    duration: "30 phút",
    summary: "Kết hợp vòng lặp, điều kiện và hàm để giải bài toán thực tế.",
    theory: [
      "Đây là bài tập tổng hợp yêu cầu kết hợp nhiều kiến thức đã học: biến, vòng lặp, điều kiện, hàm, list.",
      "Quy trình giải bài: (1) Hiểu đề → (2) Chia nhỏ bài toán → (3) Viết code từng phần → (4) Chạy thử → (5) Sửa lỗi.",
      "Luôn test với nhiều đầu vào khác nhau để đảm bảo code chạy đúng với mọi trường hợp.",
      "Đặt tên biến có ý nghĩa, comment rõ ràng — giúp code dễ đọc và dễ bảo trì.",
    ],
    keywords: ["practice", "loop", "function", "list"],
    example: `def la_so_chan(n):
    return n % 2 == 0

def tong_chan(danh_sach):
    tong = 0
    for so in danh_sach:
        if la_so_chan(so):
            tong += so
    return tong

cac_so = [1, 2, 3, 4, 5, 6, 7, 8]
print("Tong cac so chan:", tong_chan(cac_so))`,
    exercise: {
      description:
        "Cho list `nums = [5, 2, 8, 1, 9, 4]`. Tìm và in ra số LỚN NHẤT trong list.\nKết quả: `9`",
      starterCode: `nums = [5, 2, 8, 1, 9, 4]
# Tim so lon nhat va in ra`,
      expectedOutput: "9",
      hint: "Dùng max(nums) hoặc duyệt list với vòng lặp for.",
    },
  },
];

export function getLesson(id: string): Lesson | undefined {
  return lessons.find((l) => l.id === id);
}

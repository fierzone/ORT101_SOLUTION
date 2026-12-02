# Lab 01 Notes - Từ Prompt đến Ứng dụng Chạy được

## Kiểm tra môi trường (Pre-flight check)
- `git --version`: `git version 2.55.0.windows.3`
- `node -v`: `v24.19.0`
- `npm -v`: `11.17.0`

---

## Phần A - Ứng dụng đầu tiên với prompt mơ hồ (`team-board-vague`)

- **Prompt đã dùng:** `make me a team task board app`
- **Công nghệ agent đã chọn:** HTML, CSS, JavaScript thuần (không có framework, không lưu dữ liệu bền vững). Người dùng không yêu cầu cụ thể nên agent tự chọn giải pháp đơn giản nhất.
- **Số file đã tạo:** 3 file (`index.html`, `style.css`, `app.js`).
- **Phần hoạt động tốt:**
  - Mở trực tiếp `index.html` trên trình duyệt là chạy ngay.
  - Có thể thêm công việc, chuyển giữa 3 cột (`To Do`, `In Progress`, `Done`) và xóa công việc.
- **Phần chưa hoạt động / thiếu sót:**
  - Không có `localStorage`: tải lại trang (F5) là mất toàn bộ dữ liệu vừa thêm.
  - Cho phép thêm công việc có tiêu đề rỗng hoặc chỉ chứa khoảng trắng.
  - Không giới hạn độ dài tiêu đề (80 ký tự).
  - Thiếu trường `assignee` (người phụ trách) và ngày tạo (`createdAt`).
  - Tên cột là `In Progress` thay vì `Doing`.
  - Dùng `innerHTML` trực tiếp với `task.title` nên có nguy cơ XSS nếu nhập thẻ HTML.
- **Lệnh bất ngờ:** Không có lệnh cài đặt gói nào vì dùng HTML/JS thuần.

---

## Phần B - Ứng dụng với prompt có cấu trúc (`team-board-structured`)

- **Stack đúng yêu cầu:** React 19 + Vite 6 + TypeScript 5 + CSS thuần (không dùng thư viện UI).
- **Cấu trúc đúng 5 file mã nguồn trong `src/`:**
  1. `src/types.ts`: Định nghĩa kiểu `Task`, `TaskStatus`, hằng số 3 cột (`To do`, `Doing`, `Done`) và `MAX_TITLE_LENGTH = 80`.
  2. `src/storage.ts`: Đọc/ghi `localStorage` an toàn, có kiểm tra dữ liệu hợp lệ và fallback khi JSON lỗi.
  3. `src/App.tsx`: Giao diện chính, form thêm công việc kèm kiểm tra hợp lệ, chuyển cột và xóa công việc.
  4. `src/App.css`: CSS thuần, responsive 3 cột.
  5. `src/main.tsx`: Điểm khởi chạy React (`createRoot`).
- **Lệnh chạy ứng dụng:**
  ```bash
  cd team-board-structured
  npm install
  npm run dev
  ```
- **3 trường hợp biên (edge cases) đã xử lý:**
  1. **Tiêu đề rỗng hoặc chỉ chứa khoảng trắng:** Dùng `.trim()`, chặn submit và hiển thị thông báo lỗi rõ ràng.
  2. **Tiêu đề vượt quá 80 ký tự (ví dụ 81 ký tự):** Hiển thị bộ đếm ký tự trực tiếp (`x/80`), chặn submit và báo lỗi cụ thể số ký tự hiện tại.
  3. **Tải lại trang (reload) hoặc dữ liệu `localStorage` bị hỏng:** Tự động lưu mỗi khi danh sách thay đổi; khi tải lại trang sẽ khôi phục đúng trạng thái, và nếu JSON trong `localStorage` bị sửa sai định dạng thì tự động fallback về dữ liệu mặc định thay vì crash ứng dụng.

---

## Phần C - So sánh và phát hiện ảo giác (Hallucination)

### Bảng so sánh

| Câu hỏi | Prompt mơ hồ (`team-board-vague`) | Prompt có cấu trúc (`team-board-structured`) |
|---|---|---|
| Bộ công nghệ (stack) được chọn | HTML + CSS + JS thuần (tự chọn) | React 19 + Vite 6 + TypeScript + CSS thuần (đúng yêu cầu) |
| Số file đã tạo | 3 file nguồn (`index.html`, `style.css`, `app.js`) | 5 file nguồn trong `src/` (+ 4 file cấu hình dự án) |
| Số yêu cầu đạt được (trên 5) | 1 / 5 (chỉ có 3 cột cơ bản) | 5 / 5 (đủ stack, localStorage, 3 cột, đủ trường + validate 80 ký tự, tối đa 5 file nguồn CSS thuần) |
| Các lỗi (bug) bạn tìm thấy | Mất dữ liệu khi reload; cho phép tiêu đề rỗng; không giới hạn 80 ký tự; thiếu assignee & ngày tạo; lỗi XSS qua `innerHTML` | Không phát hiện lỗi trên các luồng chính và 3 trường hợp biên |
| Số lần phải yêu cầu sửa lỗi | Nhiều lần (nếu muốn bổ sung đủ 5 yêu cầu) | 0 lần (đạt ngay sau khi chốt kế hoạch và triển khai) |

### Kiểm tra ảo giác (Hallucination)

- **Câu hỏi đặt cho agent:**
  > `Which version of React did you use, and which React APIs in this code are deprecated?`
- **Kiểm chứng thực tế với `package.json` và tài liệu chính thức của React 19:**
  - `package.json` sử dụng `"react": "^19.0.0"` và `"react-dom": "^19.0.0"`.
  - Các API được dùng trong mã nguồn (`createRoot`, `StrictMode`, `useState`, `useEffect`, `FormEvent`) đều là API hiện hành của React 19, **không có API nào bị deprecated**.
- **Ví dụ ảo giác / giả định sai thường gặp cần lưu ý:**
  - Khi hỏi câu này, nhiều LLM thường tự tin khẳng định rằng dự án đang dùng **React 18** (do thói quen từ dữ liệu huấn luyện cũ) hoặc nói sai rằng `FormEvent` / `ReactDOM.render` đang được dùng và bị deprecated, dù thực tế `package.json` khai báo `^19.0.0` và `src/main.tsx` dùng `createRoot` từ `react-dom/client`.
  - **Bài học:** Luôn đối chiếu câu trả lời của AI với tệp cấu hình thực tế (`package.json`, mã nguồn) và tài liệu chính thức thay vì tin ngay vào giọng điệu tự tin của agent.

---

## Gợi ý trả lời Câu hỏi cuối buổi (Exit Ticket)

1. **Một việc mà agent đã làm dù không được yêu cầu:**
   - Ở Phần A, agent tự chọn HTML/CSS/JS thuần, đặt tên cột là `In Progress` thay vì `Doing`, và tự thêm dữ liệu mẫu (`Setup project`, `Design homepage`) dù prompt không hề nhắc tới.
2. **Nguyên tắc nào trong 5 nguyên tắc viết prompt tạo ra sự khác biệt lớn nhất:**
   - **Constraints (Ràng buộc)** tạo ra sự khác biệt lớn nhất vì nó khóa chặt công nghệ (React + Vite + TypeScript, `localStorage`, CSS thuần), giới hạn số file (tối đa 5 file nguồn) và quy tắc dữ liệu (tiêu đề bắt buộc, tối đa 80 ký tự), loại bỏ hoàn toàn việc agent tự đoán mò.

# Lab 01 – Từ Prompt đến Ứng dụng Chạy được

| | |
|---|---|
| **Buổi học** | 1 / 10 |
| **Thời lượng** | 70 phút tại lớp + khởi động nhóm sau giờ học |
| **Hình thức làm việc** | Làm theo cặp tại lớp; nhóm 4–5 người cho M0 |
| **Chuẩn đầu ra (LOs)** | LO1 (Kiến thức nền tảng về lập trình với AI), LO10 (Tự phản tư / đánh giá) |
| **Sản phẩm cần nộp** | Ghi chú bài lab theo cặp (tại lớp) · **M0 – Khởi động nhóm** (trước Buổi 2) |

## Mục tiêu học tập
Sau khi hoàn thành bài lab này, bạn có thể:
1. Khởi chạy Claude Code trong một thư mục dự án và phê duyệt hoặc từ chối các thao tác của nó.
2. Xây dựng và chạy một ứng dụng web nhỏ bằng cách hướng dẫn agent bằng ngôn ngữ tự nhiên.
3. Giải thích được vì sao **prompt có cấu trúc (structured prompt)** tạo ra mã nguồn tốt hơn prompt mơ hồ.
4. Nhận diện được ít nhất một **ảo giác (hallucination)** hoặc giả định sai mà agent đưa ra.

## Trước khi bắt đầu (10 phút – kiểm tra môi trường)
Chạy các lệnh sau và cho bạn ngồi cạnh xem kết quả:
```bash
git --version
node -v
claude --version
```
Không chạy được lệnh nào? Hãy giơ tay và làm theo mục 5 trong `Setup_Guide.md`.

---

## Phần A – Ứng dụng đầu tiên của bạn với agent (25 phút)

Bạn sẽ xây dựng một **Team Board**: ứng dụng web một trang (single-page web app) nơi cả nhóm có thể thêm công việc và di chuyển chúng giữa các cột *To do*, *Doing* và *Done*.

1. Tạo thư mục và khởi chạy agent:
   ```bash
   mkdir team-board-vague && cd team-board-vague
   git init
   claude
   ```
2. Nhập đúng nguyên văn **prompt mơ hồ** sau:
   ```
   make me a team task board app
   ```
3. Để agent làm việc. Phê duyệt việc tạo file. Khi agent muốn chạy lệnh, **hãy đọc kỹ lệnh trước khi phê duyệt**.
4. Chạy ứng dụng theo hướng dẫn của agent, sau đó mở trên trình duyệt.
5. Trong file ghi chú của bạn (`lab01-notes.md`), hãy ghi lại:
   - Agent đã chọn những công nghệ nào (bạn có yêu cầu chúng không?)
   - Nó đã tạo ra bao nhiêu file
   - Phần nào hoạt động tốt, phần nào chưa hoạt động
   - Bất kỳ lệnh nào nó định chạy mà bạn không ngờ tới

> Mẹo: Nhấn `Esc` để ngắt agent nếu nó đi sai hướng. Gõ `/exit` để thoát.

---

## Phần B – Cùng bài toán, nhưng dùng prompt có cấu trúc (25 phút)

1. Tạo thư mục thứ hai và khởi tạo một repo trống:
   ```bash
   cd ..
   mkdir team-board-structured && cd team-board-structured
   git init
   claude
   ```
2. Áp dụng **5 nguyên tắc của một prompt tốt** trong bài giảng (*Goal · Context · Constraints · Examples · Steps* — Mục tiêu · Bối cảnh · Ràng buộc · Ví dụ · Các bước). Bắt đầu từ prompt mẫu sau và **cải thiện thêm** trước khi gửi:

   ```
   Goal (Mục tiêu): Xây dựng ứng dụng web "Team Board" để theo dõi công việc của một nhóm nhỏ.

   Context (Bối cảnh): Đây là bài tập học tập. Người dùng là 4–5 sinh viên. Không cần đăng nhập.

   Constraints (Ràng buộc):
   - React + Vite + TypeScript, chưa cần backend. Lưu dữ liệu trong localStorage.
   - Ba cột: To do, Doing, Done.
   - Mỗi công việc gồm: title (bắt buộc, tối đa 80 ký tự), assignee (tùy chọn), ngày tạo.
   - Giới hạn tối đa 5 file mã nguồn. Không dùng thư viện UI; chỉ dùng CSS thuần.

   Example (Ví dụ một công việc): { "title": "Write PRD draft", "assignee": "Lan", "status": "todo" }

   Steps (Các bước thực hiện):
   1. Trước tiên hãy trình bày một kế hoạch ngắn gọn (danh sách file + nhiệm vụ từng file). Chờ tôi đồng ý.
   2. Sau đó tạo dự án và triển khai mã nguồn.
   3. Cho tôi biết chính xác các lệnh để chạy ứng dụng.
   4. Liệt kê 3 trường hợp biên (edge cases) mà bạn đã xử lý.
   ```
3. Chỉ phê duyệt kế hoạch khi nó đúng với mong muốn của bạn. Nếu chưa đúng, hãy yêu cầu agent điều chỉnh.
4. Chạy ứng dụng. Thử các trường hợp biên: tiêu đề trống, tiêu đề dài 81 ký tự, và tải lại trang (reload).
5. Commit bài làm của bạn:
   ```bash
   git add -A
   git commit -m "Team board – structured prompt version"
   ```

---

## Phần C – So sánh và phát hiện ảo giác (hallucination) (10 phút)

Điền vào bảng sau trong file `lab01-notes.md`:

| Câu hỏi | Prompt mơ hồ | Prompt có cấu trúc |
|---------|--------------|--------------------|
| Bộ công nghệ (stack) được chọn | | |
| Số file đã tạo | | |
| Số yêu cầu đạt được (trên 5) | | |
| Các lỗi (bug) bạn tìm thấy | | |
| Số lần phải yêu cầu sửa lỗi | | |

Sau đó, hỏi agent trong dự án dùng prompt có cấu trúc:
```
Which version of React did you use, and which React APIs in this code are deprecated?
```
*(Bạn đã dùng phiên bản React nào, và những React API nào trong đoạn mã này đã bị lỗi thời/deprecated?)*

Đối chiếu câu trả lời của agent với `package.json` và tài liệu chính thức của React. Nó có nói điều gì **rất tự tin nhưng lại sai** không? Đó chính là ảo giác (hallucination). Hãy ghi lại vào ghi chú.

---

## Phần D – Khởi động nhóm: M0 (sau giờ học, trước Buổi 2)

1. Lập nhóm gồm **4–5 sinh viên** và đặt tên nhóm.
2. Chọn một bài toán cần giải quyết (xem *Project Brief* trong đề cương môn học). Ý tưởng sẽ được duyệt ở Buổi 1 hoặc Buổi 2.
3. Phân công vai trò ban đầu: Product/Spec owner, Tech lead, QA/Test lead, Security & DevOps lead, Reviewer. Các vai trò sẽ được luân chuyển ở Buổi 6.
4. Tech lead tạo **một GitHub repository duy nhất** cho cả nhóm:
   - Thêm toàn bộ thành viên và giảng viên làm collaborator.
   - Bảo vệ nhánh `main` (Branch protection): bắt buộc phải tạo pull request trước khi merge.
5. Viết file `docs/problem-statement.md` theo mẫu `Templates/Problem_Statement_template.md` và push lên repo.

## Sản phẩm cần nộp

| Hạng mục | Nơi nộp | Hạn nộp |
|----------|---------|---------|
| `lab01-notes.md` (Phần A–C) | Trình bày cho giảng viên cuối buổi học | Cuối Buổi 1 |
| Repo của nhóm kèm `docs/problem-statement.md` | GitHub; nộp link trên LMS | Trước Buổi 2 |

## Tiêu chí chấm điểm (bài lab tại lớp: đạt / đạt một phần / chưa đạt)
- **Đạt (Complete):** cả hai ứng dụng đều chạy được; bảng so sánh được điền đầy đủ; ghi nhận được ít nhất một ảo giác (hallucination) hoặc giả định sai kèm bằng chứng.
- **M0 (tiến độ nhóm, thang điểm 0/1/2):** đã tạo repo có bảo vệ nhánh `main`, thêm đủ thành viên, và bản mô tả bài toán (problem statement) chỉ rõ được đối tượng người dùng cụ thể cùng vấn đề (pain point) của họ.

## Câu hỏi cuối buổi (Exit ticket – 10 phút cuối giờ)
Trả lời trên LMS:
1. Kể tên một việc mà agent đã làm dù bạn không yêu cầu.
2. Trong 5 nguyên tắc viết prompt, nguyên tắc nào tạo ra sự khác biệt lớn nhất hôm nay?

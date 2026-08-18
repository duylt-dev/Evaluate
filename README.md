# danchung — trang dẫn chứng đánh giá

Trang tĩnh đặt 13 tiêu chí trong [`danh_gia.md`](../danh_gia.md) cạnh dẫn chứng lấy từ chính repo này.

## Mở

```bash
open danchung/index.html
```

Mở thẳng bằng trình duyệt (`file://`) là đủ — không cần server, không tải gì từ mạng.
Các liên kết file trong phần dẫn chứng là đường dẫn tương đối trỏ ngược vào repo,
nên bấm vào sẽ mở đúng file nguồn.

## File

| File | Việc |
|---|---|
| `index.html` | Khung trang |
| `style.css` | Giao diện, tự đổi theo light/dark của hệ điều hành |
| `data.js` | **Nội dung** — rubric, dẫn chứng, khoảng trống |
| `app.js` | Render + tìm kiếm + lưu ghi chú + xuất Markdown |

Sửa nội dung thì sửa `data.js`, không cần đụng vào ba file kia.

## Cấu trúc mỗi tiêu chí

1. **Tiêu chí** — chép nguyên văn Mức 3 / Mức 4 từ `danh_gia.md`.
2. **Dẫn chứng trong project** — thứ tìm được trong repo, kèm đường dẫn file và số đếm được.
3. **Chưa có dẫn chứng** — chỗ repo không chứng minh được. Ghi thẳng, không suy từ phần khác sang.
4. **Dẫn chứng ở project khác** *(chỉ ở tiêu chí có)* — kiểm chứng trực tiếp trên máy nhưng ngoài repo
   này. Luôn kèm **tên project** và **tình trạng sở hữu**.
5. **Tự khai** *(chỉ ở tiêu chí có)* — thứ chưa kiểm chứng được ở đâu cả. Mỗi mục kèm dòng
   **Cần nộp**: đúng thứ phải đưa thêm để nó thành dẫn chứng.
6. **Mức theo dẫn chứng** — mức mà mục 2 + mục 4 chống đỡ được. **Không tính mục 5.**
7. **Tự đánh giá** — điền sẵn theo mục 6, sửa thoải mái.

## Mức theo dẫn chứng

| Mức | Tiêu chí |
|---|---|
| 4 | 11 MVVM · 12 Clean Architecture |
| 3 | 2 Kotlin · 3 Coroutine · 4 Flow · 5 Debug · 6 Custom View · **7 Prompt** · **8 AI Assistants** · **9 Code Review** · 10 R&D · 13 DI |
| 2 | 1 UI Framework |

Tiêu chí 7 · 8 · 9 chấm được là nhờ mở rộng phạm vi ra các project khác trên cùng máy (xem dưới).

### Phạm vi quét ngoài repo

Tiêu chí 7 · 8 · 9 gần như không để lại dấu vết trong RBX Clothes Maker, nên được quét thêm trên
`~/Desktop/WorkSpace/MobileDev/Android/`. Ba nhóm kết quả, **không trộn vào nhau**:

| Nguồn | Tình trạng | Dùng được không |
|---|---|---|
| `GameBoosterDemo/LLM.md` (1.552 dòng) · `core/…/testing/{PerfBudget,MemoryBudget}.kt` | **duylt tự viết** — 8/8 commit của duylt | ✅ tính là dẫn chứng |
| `GameBoosterDemo/.claude/agents/*` · `DemoGameBooster/.claude/*` | **toolkit cài sẵn** — file giống hệt nhau từng byte giữa 2 project, kèm `THIRD_PARTY_NOTICES.md`, `CLAUDE.md` nhắc tên project 0 lần | ⚠️ chỉ chứng minh *biết dùng*, không chứng minh *tự thiết kế* |
| `ACCCoreAndroid/.claude` · `android-short-drama-app/.claude` · `MOD063` · `MOD026` | **của đồng nghiệp** — commit của hoannl, vu, Thanhnv | ❌ không tính |

Nhóm thứ ba ghi ra đây có chủ đích: nếu hồ sơ nêu chúng làm dẫn chứng mà người đánh giá mở
`git log --format='%an' -- .claude` thì hỏng cả hồ sơ, không chỉ hỏng một ô.

Hai artifact AI tốt nhất của duylt đều **không nằm trong repo nào**: `Roblox-Skin/.claude/`
(`.gitignore:75`), `GameBoosterDemo/.claude` (`.gitignore:17`) và `GameBoosterDemo/LLM.md`
(`.gitignore:19`). Bỏ ba dòng đó là cách rẻ nhất biến thứ đang có thành dẫn chứng công khai.

Đây là đánh giá **mã nguồn**, không phải đánh giá con người. Ba tiêu chí nhóm AI để trống vì
chúng gần như không để lại dấu vết trong repo — một con số thấp ở đó sẽ là *sai*, không phải khắt khe.

Ghi chú và mức tự chấm lưu trong `localStorage` của trình duyệt — nằm trên máy bạn,
không commit, không gửi đi đâu. Nút **Xuất Markdown** gom cả hai cột (mức theo dẫn chứng +
mức tự chấm) thành bảng để dán vào form đánh giá. Nút **Đặt lại** đưa mức tự chấm về lại mục 4.

## Số liệu

Đếm trên source chính tại nhánh `duylt_dev`, commit `d27309f`.

Một chỗ cần biết: con số **683 test** lấy theo [`README.md`](../README.md) của dự án;
đếm trực tiếp được **624** annotation `@Test` trên 92 file — chênh lệch do test có tham số
sinh ra nhiều case từ một annotation. Cả hai con số đều ghi trên trang, không chọn cái nào để giấu cái nào.

## Ba tiêu chí ít dẫn chứng

Tiêu chí **7 (Prompt Engineering)**, **8 (AI Code Assistants)** và **9 (Code Review AI-assisted)**
được đánh dấu riêng: repo không lưu prompt, không có `.github/`, không có CI.
Phần lớn các tiêu chí đó **không kiểm chứng được từ mã nguồn** — trang ghi đúng như vậy
thay vì suy đoán cho đủ ô. Lời khai cho ba tiêu chí này nằm ở mục **Tự khai** của từng thẻ.

Một chi tiết đáng sửa: `.claude/skills/verify/SKILL.md` **có thật** trong cây làm việc và là một
custom instruction đúng nghĩa, nhưng `.gitignore` dòng 75 bỏ qua cả `.claude/` nên nó không lên
GitHub. Bỏ dòng đó ra là cách rẻ nhất biến thứ đang có sẵn thành dẫn chứng công khai cho tiêu chí 8.

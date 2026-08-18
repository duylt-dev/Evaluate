/*
 * Dữ liệu của trang dẫn chứng.
 *
 * - `levels`  : chép nguyên văn từ danh_gia.md (không sửa chữ).
 * - `evidence`: dẫn chứng lấy từ chính repo này — mỗi mục kèm đường dẫn file thật.
 * - `gaps`    : chỗ KHÔNG tìm thấy dẫn chứng trong repo. Ghi thẳng, không suy diễn.
 *
 * Phần "Tự đánh giá" và "Ghi chú" cố ý để TRỐNG — đó là chỗ của người đánh giá,
 * không phải chỗ suy ra từ mã nguồn.
 *
 * Cú pháp nhỏ trong text: `code` -> <code>, **đậm** -> <strong>.
 */

const PROJECT = {
  name: "RBX Clothes Maker",
  pkg: "co.rbxclothesmaker",
  version: "1.0.1 (versionCode 2)",
  branch: "duylt_dev",
  period: "03/07/2026 – 31/07/2026",
  stats: [
    { n: "4", l: "module Gradle", s: ":app · :domain · :data · :core" },
    { n: "493", l: "file Kotlin (main)", s: "app 231 · data 131 · domain 130 · core 1" },
    { n: "92", l: "file test", s: "app 55 · data 29 · domain 8" },
    { n: "683", l: "test, 0 fail", s: "theo README; đếm được 624 annotation @Test" },
    { n: "13", l: "rule Konsist", s: "3 tầng, cưỡng chế bằng build" },
    { n: "0", l: "lần dùng mockk", s: "mọi test double viết tay" },
    { n: "23", l: "ngôn ngữ", s: "values-ar … values-zh, 141 string key" },
    { n: "208", l: "commit", s: "03/07 – 31/07/2026" },
  ],
};

const CRITERIA = [
  /* ─────────────────────────────────────────────────────────────── 1 ── */
  {
    id: 1,
    name: "UI Framework",
    tag: "XML · View system",
    assess: {
      level: 2,
      verdict: "Nửa *tái sử dụng* đạt Mức 3, nửa *công cụ* thì không.",
      why: [
        "**Đạt rõ:** 87 layout với màn editor phức tạp thật (canvas + 3 tab + ViewPager), hệ base adapter 5 lớp dùng chung toàn dự án, và 23 locale được dịch lại trọn vẹn khi đổi tên string. Đây đúng là *xây dựng độc lập giao diện phức tạp* và *code UI tái sử dụng cao*.",
        "**Chặn ở Mức 3:** rubric ghi PHẢI có, mà bốn gạch đầu dòng đều có số 0 cụ thể — `merge` 0, `ViewStub` 0, `ConstraintSet` 0, `getItemViewType` 0, và Dark Mode bị khoá cứng `MODE_NIGHT_NO` dù theme kế thừa `DayNight`. Bốn số 0 trên bốn mục bắt buộc thì không làm tròn lên 3 được.",
        "**Để lên 3:** hỗ trợ Dark Mode thật (bỏ khoá + `values-night/`), và có ít nhất một danh sách multi-view type thật thay vì chỉ footer `ConcatAdapter`.",
      ],
    },
    levels: {
      3: {
        title:
          "Thành thạo hệ thống XML. Xây dựng độc lập các giao diện phức tạp, xử lý mượt mà danh sách Multi-view type, code UI có tính tái sử dụng cao.",
        bullets: [
          "Sử dụng nâng cao ConstraintLayout: Chains, Ratios, Percent dimensions, ConstraintSet.",
          "Tận dụng <include>, <merge>, <viewStub> để tối ưu hiệu năng render và giảm Deep Layout Hierarchy.",
          "Cấu hình DiffUtil chuẩn xác cho RecyclerView đa dạng loại item.",
          "Áp dụng đúng Style & Theme (Material Components), hỗ trợ tốt Dark Mode và đa ngôn ngữ.",
        ],
      },
      4: {
        title:
          "Chuyên gia UI Performance. Làm chủ các Layout phức tạp nhất, thiết kế cả Design System bằng XML cho toàn dự án.",
        bullets: [
          "Thành thạo CoordinatorLayout và MotionLayout để tạo hiệu ứng cuộn lồng nhau (Nested Scrolling), chuyển động UI phức tạp không bị drop fps.",
          "Dùng thành thạo Layout Inspector để phát hiện và triệt tiêu lỗi Overdraw và tối ưu thời gian Measure/Layout pass.",
          "Tự tay thiết kế toàn bộ Design System UI Kit qua XML (attrs.xml, Styles/Themes nhất quán) để cả team chỉ cần gọi thuộc tính là ra giao diện chuẩn.",
          "Có khả năng Mentor, định nghĩa tiêu chuẩn UI cho cả team.",
        ],
      },
    },
    evidence: [
      {
        t: "**87 file layout XML**, trong đó **40 file** dùng `ConstraintLayout`. Toàn bộ UI là XML + ViewBinding — `buildFeatures` chỉ bật `viewBinding`, không có `ViewDataBinding` ở đâu trong repo.",
        refs: [{ label: "res/layout/", path: "../app/src/main/res/layout/" }],
      },
      {
        t: "ConstraintLayout ở mức khá: `layout_constraintDimensionRatio` ở **6 file**, `constraintWidth_percent`/`constraintHeight_percent` ở **2 file**, `chainStyle` ở **1 file**.",
        refs: [],
      },
      {
        t: "`<include>` dùng ở **27/87 file layout** để tái sử dụng khối UI (header, empty state, loading).",
        refs: [],
      },
      {
        t: "Hệ base adapter tái sử dụng cho toàn dự án — đây là phần *code UI có tính tái sử dụng cao*: `BaseListAdapter<Item, VB>`, `BaseSelectableListAdapter<Item, VB, Key>` (Key là identity của row, ổn định qua mỗi `submitList`), `BasePagingAdapter`, `LoadMoreAdapter` (`LoadStateAdapter`).",
        refs: [
          { label: "util/base/", path: "../app/src/main/java/co/rbxclothesmaker/util/base/" },
          { label: "BaseSelectableListAdapter.kt", path: "../app/src/main/java/co/rbxclothesmaker/util/base/BaseSelectableListAdapter.kt" },
        ],
      },
      {
        t: "`DiffUtil.ItemCallback` khai **5 chỗ**, còn lại đi qua generic của base adapter (`BaseListAdapter(diffCallback)`) nên mỗi màn hình không viết lại.",
        refs: [],
      },
      {
        t: "Danh sách nhiều loại item hiện đi qua `ConcatAdapter`: `pagingAdapter.withLoadStateFooter(LoadMoreAdapter())` — một chỗ khai, mọi grid dùng chung.",
        refs: [{ label: "RecyclerViewExtensions.kt:31", path: "../app/src/main/java/co/rbxclothesmaker/util/RecyclerViewExtensions.kt" }],
      },
      {
        t: "**Đa ngôn ngữ: 23 locale** (`values-ar` … `values-zh`), 141 string key. Có một đợt chuẩn hoá tên string sang camelCase rồi dịch lại toàn bộ 23 locale (commit `8a53cf9`), và một commit đi theo cái rename đó vào manifest (`3a3485d`) — tức rename được làm trọn, không bỏ dở.",
        refs: [{ label: "res/values-vi/strings.xml", path: "../app/src/main/res/values-vi/strings.xml" }],
      },
      {
        t: "Style & Theme tập trung: `themes.xml` khai ~55 style `RoundedCorner.*` theo bán kính, style `EditorSideItem` cho selector của editor, theme gốc `Theme.BaseClean` kế thừa `Theme.MaterialComponents.DayNight.NoActionBar`.",
        refs: [{ label: "values/themes.xml", path: "../app/src/main/res/values/themes.xml" }],
      },
      {
        t: "Có `attrs.xml` riêng — 4 attr dùng chung (`cornerRadius`, `backgroundColor`, `strokeWidth`, `strokeColor`) + `declare-styleable CustomTextShadow` với 7 attr cho custom view. Đây là mảnh Design-System-bằng-XML thật sự có trong repo.",
        refs: [{ label: "values/attrs.xml", path: "../app/src/main/res/values/attrs.xml" }],
      },
      {
        t: "Hiển thị đúng trên nhiều kích thước màn: dùng thư viện auto-dimension (`@dimen/_36dp`, `@dimen/_12sp`) thay vì hardcode dp.",
        refs: [{ label: "app/build.gradle.kts", path: "../app/build.gradle.kts" }],
      },
      {
        t: "Vài tinh chỉnh render có chủ đích: `setHasFixedSize(true)` gom vào extension dùng chung; `offscreenPageLimit = 1` trên **7 màn ViewPager2** dạng slide; editor đặt `offscreenPageLimit = EditorTab.entries.size - 1` vì 3 tab đều phải sống.",
        refs: [
          { label: "RecyclerViewExtensions.kt:17", path: "../app/src/main/java/co/rbxclothesmaker/util/RecyclerViewExtensions.kt" },
          { label: "EditorClothesFragmentExt.kt:59", path: "../app/src/main/java/co/rbxclothesmaker/presentation/main/clothes/editor/EditorClothesFragmentExt.kt" },
        ],
      },
      {
        t: "Rule chống rò rỉ view được viết thành quy ước bắt buộc và có chỗ cưỡng chế: gỡ adapter/listener trong `onDestroyView` (**86 chỗ**), cấm giữ state ở `var` top-level trong `presentation` vì Kotlin dịch nó thành JVM static — hai page ViewPager sẽ dùng chung một ô nhớ.",
        refs: [{ label: "PresentationLayerTest.kt", path: "../app/src/test/java/co/rbxclothesmaker/architecture/PresentationLayerTest.kt" }],
      },
    ],
    gaps: [
      "**Dark Mode chưa có dẫn chứng.** Theme kế thừa `DayNight` nhưng `GlobalApp.kt:40` khoá cứng `AppCompatDelegate.MODE_NIGHT_NO`, và không có thư mục `values-night/` nào.",
      "`<merge>`: **0 file**. `ViewStub`: **0 file**. Hai công cụ giảm Deep Layout Hierarchy mà Mức 3 gọi tên đều chưa dùng.",
      "`ConstraintSet` trong code Kotlin: **0**. `Guideline` / `Barrier` / `Group`: **0 file**.",
      "Không adapter nào override `getItemViewType` — multi-view type hiện chỉ có dạng footer qua `ConcatAdapter`, chưa có danh sách trộn nhiều loại item thật.",
      "**Mức 4 gần như trống:** `MotionLayout` **0**, `CoordinatorLayout` **0**. Không có dấu vết đo Overdraw hay Measure/Layout pass (Layout Inspector không để lại gì trong repo).",
      "Việc Mentor / định nghĩa tiêu chuẩn UI cho team: không kiểm chứng được từ mã nguồn.",
    ],
  },

  /* ─────────────────────────────────────────────────────────────── 2 ── */
  {
    id: 2,
    name: "Kotlin",
    tag: "Ngôn ngữ",
    assess: {
      level: 3,
      verdict: "Mức 3 đủ cả bốn gạch đầu dòng; Mức 4 không có dẫn chứng nào.",
      why: [
        "**Đạt rõ:** chọn kiểu là quyết định có chủ đích chứ không theo thói quen — 13 `sealed interface` và **0 `sealed class`**, 23 `enum class`, 149 `data class`. Scope function dùng dày mà không lạm dụng (`.run` = 0).",
        "**Điểm mạnh nhất:** *hiểu cách Kotlin biên dịch* — gạch đầu dòng khó nhất của Mức 3 — được chứng minh bằng hai thứ đã biến thành rule: `var` top-level dịch ra JVM static nên bị cấm trong `presentation`, và `const val` bị inline vào call site nên sửa xong phải `clean`.",
        "**Chặn ở Mức 4:** custom Lint rule 0, DSL tự viết 0, `value class` 0, không có dấu vết phân tích bytecode. Java interop không kiểm chứng được vì repo không còn file Java nào.",
      ],
    },
    levels: {
      3: {
        title:
          "Thành thạo Kotlin, viết code ngắn gọn, an toàn và đúng chuẩn. Hiểu rõ cách Kotlin biên dịch và tương tác với Java.",
        bullets: [
          "Sử dụng thuần thục và chính xác các Scope functions, Delegation, Lazy initialization.",
          "Biết tối ưu hiệu năng cơ bản: dùng inline function đúng chỗ, tránh boxing/unboxing không cần thiết.",
          "Code sạch, dễ đọc; hầu như không bị bắt lỗi cú pháp hay tư duy ngôn ngữ trong Code Review.",
          "Nắm rõ sự khác biệt giữa val/var, object/companion object, sealed class/enum class và chọn đúng loại cho từng tình huống.",
        ],
      },
      4: {
        title:
          "Làm chủ ngôn ngữ ở chiều sâu. Có khả năng thiết kế hệ thống, viết DSL và tối ưu compiler-level.",
        bullets: [
          "Có khả năng viết Custom Lint rules và thiết kế DSL phức tạp bằng Kotlin.",
          "Hiểu sâu về Bytecode của Kotlin, tối ưu hiệu năng ở mức nâng cao (Advanced Generics, Reified types, Inline classes).",
          "Là người định hình Coding Convention bằng Kotlin cho cả team và đảm nhiệm vai trò Mentor.",
          "Có khả năng tích hợp và xử lý interoperability với Java một cách tối ưu.",
        ],
      },
    },
    evidence: [
      {
        t: "Kotlin **2.0.20**, JVM 17, **493 file Kotlin** ở source chính. Repo không còn file Java nào.",
        refs: [{ label: "gradle/libs.versions.toml", path: "../gradle/libs.versions.toml" }],
      },
      {
        t: "**Chọn đúng kiểu cho từng tình huống** — đúng thứ Mức 3 hỏi: 149 `data class`, 23 `enum class`, 13 `sealed interface`, **0 `sealed class`** (chọn interface vì không cần state ở lớp cha), 31 `companion object`, 1 `fun interface` (`Clock`), 3 `typealias`.",
        refs: [{ label: "domain/model/", path: "../domain/src/main/java/co/rbxclothesmaker/domain/model/" }],
      },
      {
        t: "Quy tắc kiểu được viết thành rule của tầng domain (D3): model là Kotlin thuần, **không annotation**; `data class` là mặc định, `enum class` / `sealed interface` / `object` khi kiểu đó nói đúng hơn.",
        refs: [{ label: "domain/README.md", path: "../domain/README.md" }],
      },
      {
        t: "Scope functions dùng dày và đúng chỗ: `.apply` **96**, `.let` **60**, `.also` **6**, `runCatching` **27**, `.takeIf` **4**. `.run` **0** — không lạm dụng cho đủ bộ.",
        refs: [],
      },
      {
        t: "`inline fun` **6 chỗ**, `reified` **2 chỗ** — dùng ở base class để bắt kiểu `ViewBinding`/`ViewModel` lúc compile thay vì truyền `Class<*>`.",
        refs: [{ label: "util/base/BaseFragment.kt", path: "../app/src/main/java/co/rbxclothesmaker/util/base/BaseFragment.kt" }],
      },
      {
        t: "`by lazy` **4 chỗ**, đều cho thứ đắt và có thể không bao giờ cần (ví dụ `Choreographer.getInstance()` trong view 3D).",
        refs: [{ label: "Model3DPreviewView.kt:121", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/Model3DPreviewView.kt" }],
      },
      {
        t: "**`internal` được dùng như ranh giới compile, không như quy ước**: **146 khai báo top-level `internal`** trong `:data`. Entity/Response/DAO/RepositoryImpl không rời được module — vi phạm là **lỗi compile**, và rule R9 của `DataLayerTest` chặn cả khai báo `public` mới chưa ai import.",
        refs: [{ label: "DataLayerTest.kt", path: "../data/src/test/java/co/rbxclothesmaker/architecture/DataLayerTest.kt" }],
      },
      {
        t: "`operator fun invoke` **77 chỗ** — mỗi use case là một hành động gọi được như hàm, đúng rule D6 của `:domain`.",
        refs: [{ label: "domain/usecase/", path: "../domain/src/main/java/co/rbxclothesmaker/domain/usecase/" }],
      },
      {
        t: "**Hiểu Kotlin biên dịch ra gì**, và biến nó thành rule: `var` top-level trong `presentation` bị cấm vì Kotlin dịch nó thành **JVM static** — hai instance cùng một Fragment (page ViewPager, hoặc cùng màn hình hai lần trên back stack) sẽ dùng chung một ô nhớ. `val`/`const val` để yên vì chỉ tính khả biến.",
        refs: [{ label: "app/README.md § 4", path: "../app/README.md" }],
      },
      {
        t: "Một bài học ngôn ngữ khác đã ghi lại: `const val` sửa xong phải `:module:clean`, không thì dex giữ giá trị cũ (hằng số được inline vào call site lúc compile).",
        refs: [],
      },
    ],
    gaps: [
      "`@JvmInline value class`: **0**. Inline classes mà Mức 4 gọi tên chưa có trong repo.",
      "**Custom Lint rule: không có.** Không có module lint nào trong `settings.gradle.kts`.",
      "**DSL tự thiết kế: không có.** DSL duy nhất trong repo là DSL sẵn của Koin và Gradle Kotlin.",
      "Không có dấu vết phân tích Bytecode hay tối ưu compiler-level (không có benchmark, không có ghi chú về boxing/unboxing).",
      "Interoperability với Java: **không kiểm chứng được** — repo không còn file Java nào để phải xử lý.",
      "Định hình Coding Convention cho team / Mentor: không kiểm chứng được từ mã nguồn (README có phần rule, nhưng đó là rule kiến trúc chứ không phải convention ngôn ngữ).",
    ],
  },

  /* ─────────────────────────────────────────────────────────────── 3 ── */
  {
    id: 3,
    name: "Coroutine",
    tag: "Bất đồng bộ",
    assess: {
      level: 3,
      verdict: "Mức 3 chắc, chạm được một gạch đầu dòng của Mức 4 (retry tự động).",
      why: [
        "**Đạt rõ:** hiểu `SupervisorJob` tới hệ quả chứ không dừng ở định nghĩa — phân tích *`stateIn` tự launch nên là coroutine root, throw ở đó giết process* là mức hiểu sâu hơn hẳn gạch đầu dòng yêu cầu. Cancellation đúng chuẩn (rethrow `CancellationException`), song song có trần bằng `Semaphore` trong `coroutineScope`.",
        "**Chạm Mức 4:** *cơ chế retry tự động* có hai tầng thật — thang retry của worker và `retryWhen` backoff 1s/2s/4s — và lý do chọn có giới hạn được lập luận cả về production lẫn về test.",
        "**Chặn ở Mức 4:** custom Dispatcher / Thread Pool 0, `ensureActive` 0, `supervisorScope` 0, không có ca deadlock hay race condition nào được ghi lại, không có dấu vết về Continuation.",
      ],
    },
    levels: {
      3: {
        title:
          "Thành thạo Structured Concurrency. Xử lý tốt các tác vụ song song, quản lý vòng đời và hủy bỏ (Cancellation) đúng cách.",
        bullets: [
          "Hiểu và áp dụng đúng Job, SupervisorJob, CoroutineContext, CoroutineScope.",
          "Xử lý Exception triệt để: không để một task lỗi làm sập toàn bộ task song song khác.",
          "Viết suspend function chuẩn hóa, không gây block thread và quản lý tài nguyên sạch sẽ.",
          "Kiểm soát tốt việc hủy Coroutine khi Lifecycle kết thúc (isActive, ensureActive).",
        ],
      },
      4: {
        title:
          "Hiểu sâu kiến trúc luồng bên dưới (Threading model, Suspension mechanism). Có khả năng tối ưu và giải quyết các bài toán concurrency phức tạp.",
        bullets: [
          "Hiểu rõ cơ chế Continuation: cách Coroutine tạm dừng và tiếp tục ở tầng sâu.",
          "Thiết kế được giải pháp concurrency phức tạp: cơ chế retry tự động, queue xử lý tác vụ ngầm tuần tự.",
          "Có khả năng custom Dispatcher hoặc tối ưu Thread Pool cho tác vụ đặc thù của dự án.",
          "Là người giải quyết các ca deadlock, race condition phức tạp mà team bế tắc.",
        ],
      },
    },
    evidence: [
      {
        t: "**`launchSafe(onError) { }` là idiom bắt buộc của toàn dự án — 67 chỗ dùng.** Nó cài `CoroutineExceptionHandler` và **cố tình không nhận dispatcher**: chọn thread là việc của tầng data, nhờ vậy `Dispatchers.setMain(TestDispatcher())` đủ để test ViewModel.",
        refs: [{ label: "BaseViewModel.kt:44", path: "../app/src/main/java/co/rbxclothesmaker/util/base/BaseViewModel.kt" }],
      },
      {
        t: "**Hiểu `SupervisorJob` tới hệ quả, không dừng ở định nghĩa.** KDoc chỉ ra: vì `viewModelScope` là `SupervisorJob` nên coroutine của `stateIn` là *root* — nó tự `launch` ngoài `launchSafe`, không handler nào được hỏi, và một throw ở đó đi thẳng ra default handler **giết process**. Đây chính là lý do `catchAsState` tồn tại.",
        refs: [
          { label: "FlowExtensions.kt:16-32", path: "../app/src/main/java/co/rbxclothesmaker/util/FlowExtensions.kt" },
          { label: "BaseViewModel.kt:41", path: "../app/src/main/java/co/rbxclothesmaker/util/base/BaseViewModel.kt" },
        ],
      },
      {
        t: "**Cancellation đúng chuẩn — rethrow `CancellationException` chứ không nuốt:** worker bắt lỗi để quyết định retry, nhưng để `CancellationException` đi qua, nếu không WorkManager không huỷ được việc đang chạy.",
        refs: [
          { label: "CatalogueSyncWorker.kt:43", path: "../data/src/main/java/co/rbxclothesmaker/data/worker/CatalogueSyncWorker.kt" },
          { label: "FileImageCache.kt:83", path: "../data/src/main/java/co/rbxclothesmaker/data/local/FileImageCache.kt" },
        ],
      },
      {
        t: "**Song song có trần, đúng structured concurrency:** tải/`resolve` ảnh chạy trong `coroutineScope { }` với `async` + `Semaphore(concurrency)` + `awaitAll` — 2598 ảnh trên 13 bảng không được phép mở 2598 request cùng lúc.",
        refs: [{ label: "ImageCache.kt:60-65, 82-87", path: "../data/src/main/java/co/rbxclothesmaker/data/local/ImageCache.kt" }],
      },
      {
        t: "**Một task lỗi không kéo sập task khác** — đúng gạch đầu dòng thứ hai của Mức 3: rule R4 của `:data` quy định `ImageCache.resolve()` trả `null` khi lỗi thay vì ném, nên một tấm ảnh chết không làm hỏng cả lượt sync; UI fallback về URL remote.",
        refs: [{ label: "data/README.md § R4", path: "../data/README.md" }],
      },
      {
        t: "**Không block thread, và chỗ đổi thread chỉ có một:** `withContext` **35 chỗ**, toàn ở tầng data. `Dispatchers.IO` chỉ được bind **một nơi duy nhất** trong graph — `named(AppConst.IO_DISPATCHER)` — và mọi class nhận dispatcher qua constructor, không hardcode, không default (rule R6).",
        refs: [{ label: "data/README.md § R6", path: "../data/README.md" }],
      },
      {
        t: "**Retry tự động có thiết kế** (gạch đầu dòng Mức 4): thang retry của worker nằm **một bản** ở lớp cha — `RETRY_BUDGET = 3` ⇒ tối đa 4 lần chạy, backoff luỹ thừa; `CatalogueSyncWorkerTest` phủ từng nấc bằng `TestListenableWorkerBuilder`.",
        refs: [{ label: "CatalogueSyncWorker.kt", path: "../data/src/main/java/co/rbxclothesmaker/data/worker/CatalogueSyncWorker.kt" }],
      },
      {
        t: "Retry thứ hai, ở tầng đọc: `retryWhen` giới hạn 3 lần, backoff 1s/2s/4s. Lý do chọn *có giới hạn* được ghi rõ và một nửa là lý do **test**: retry vô hạn làm `advanceUntilIdle()` không bao giờ dừng, nên mọi test đọc-hỏng sẽ treo thay vì đỏ.",
        refs: [{ label: "FlowExtensions.kt:48-59", path: "../app/src/main/java/co/rbxclothesmaker/util/FlowExtensions.kt" }],
      },
      {
        t: "**Hiểu cạm bẫy của test dispatcher** — thứ chỉ lộ ra khi đã đụng tới threading model: `MainDispatcherRule` dùng `StandardTestDispatcher` **chứ không phải Unconfined**, để một ViewModel chỉ xanh vì coroutine chạy ngay trong constructor thì không qua được. Và ghi rõ: `advanceUntilIdle()` **chỉ chạy foreground task**, nên collector đặt trên `backgroundScope` phải dùng `UnconfinedTestDispatcher(testScheduler)`, không thì nó không bao giờ khởi động mà test vẫn xanh.",
        refs: [{ label: "app/README.md § 5", path: "../app/README.md" }],
      },
      {
        t: "Ghép hai tác vụ độc lập đúng cách trong luồng export: `coroutineScope { val saving = async { … } }`.",
        refs: [{ label: "ExportingViewModel.kt:115-116", path: "../app/src/main/java/co/rbxclothesmaker/presentation/main/export/exporting/ExportingViewModel.kt" }],
      },
    ],
    gaps: [
      "`ensureActive()`: **0 chỗ**. `supervisorScope`: **0 chỗ**. Việc kiểm soát huỷ hiện dựa vào scope của lifecycle chứ không kiểm chủ động trong vòng lặp dài.",
      "**Custom Dispatcher / tối ưu Thread Pool: không có.** Chỉ dùng `Dispatchers.IO` và `Dispatchers.Main` sẵn có.",
      "Không có **queue xử lý tác vụ ngầm tuần tự** tự thiết kế — thứ tự chạy hiện giao cho WorkManager (`enqueueUniqueWork`).",
      "Không có ghi chép về ca **deadlock** hay **race condition** đã gỡ trong repo này.",
      "Cơ chế **Continuation**: không có dấu vết trong mã nguồn (không kiểm chứng được).",
    ],
  },

  /* ─────────────────────────────────────────────────────────────── 4 ── */
  {
    id: 4,
    name: "Flow",
    tag: "Reactive",
    assess: {
      level: 3,
      verdict: "Mức 3 chắc và là tiêu chí gần Mức 4 nhất trong cả bảng.",
      why: [
        "**Đạt rõ:** UDF được cưỡng chế bằng classpath chứ không bằng quy ước; collect an toàn theo vòng đời ở **149 chỗ** qua một extension duy nhất; `flatMapLatest` dùng đúng ngữ nghĩa switch-map và có ghi lý do tại chỗ.",
        "**Chạm Mức 4 rất rõ:** gạch đầu dòng *tự viết Custom Operators và thiết kế thư viện Flow utilities cho dự án* là đạt trọn — `catchAsState` + `reportAndRetry` + `syncFace`/`worstFace`, có 8 test riêng, và sinh ra từ một bug thật trải trên **11 màn hình** (`catch` kết thúc flow nên nút Retry không hồi sinh được màn hình đã chết).",
        "**Chặn ở Mức 4:** `conflate` 0, `buffer` 0 — chưa có bài toán backpressure thật; không có pipeline realtime; RxJava không có nên không kiểm chứng được phần chuyển đổi.",
        "**Lưu ý cho Mức 3:** `SharedFlow` 0 và `debounce` của Flow 0. Sự kiện one-off đi bằng `Channel(BUFFERED)` — hoạt động đúng và là lựa chọn hợp lý, nhưng không phải đúng loại Flow mà rubric gọi tên.",
      ],
    },
    levels: {
      3: {
        title:
          "Làm chủ tư duy Reactive. Sử dụng thành thạo Flow từ tầng Data/Domain lên UI, phân biệt rõ ràng các loại Flow và xử lý an toàn theo Lifecycle.",
        bullets: [
          "Phân biệt và dùng đúng mục đích: Cold Flow, StateFlow (trạng thái), SharedFlow (sự kiện one-off).",
          "Sử dụng tốt Operators nâng cao: combine, zip, flatMapLatest, debounce để xử lý logic phức tạp (ví dụ: tìm kiếm real-time).",
          "Đảm bảo việc collect luôn an toàn theo vòng đời của Activity/Fragment (collectWithLifecycle, repeatOnLifecycle).",
          "Xây dựng luồng dữ liệu từ Repository → ViewModel → UI đúng chuẩn Unidirectional Data Flow.",
        ],
      },
      4: {
        title:
          "Tối ưu hóa được luồng dữ liệu phức tạp. Tự viết Custom Operators và giải quyết các bài toán về Backpressure hoặc Concurrency trong Stream.",
        bullets: [
          "Chuyển đổi mượt mà các hệ thống cũ (RxJava, Callbacks) sang Flow một cách tối ưu.",
          "Xử lý thành thạo các bài toán Backpressure (dữ liệu đổ về quá nhanh) bằng conflate, buffer.",
          "Xây dựng kiến trúc luồng dữ liệu (Data Pipeline) chuẩn chỉnh, hiệu năng cao cho các tính năng realtime lớn (Chat, Map tracking).",
          "Có khả năng tự viết Custom Operators và thiết kế thư viện Flow utilities cho dự án.",
        ],
      },
    },
    evidence: [
      {
        t: "**Phân biệt state và event ngay ở base class**: state qua `uiState: StateFlow` (`MutableStateFlow` để `private`), event one-shot qua `Channel(Channel.BUFFERED).receiveAsFlow()` — Channel `private`, ngoài chỉ thấy `Flow`.",
        refs: [{ label: "BaseViewModel.kt:19-23", path: "../app/src/main/java/co/rbxclothesmaker/util/base/BaseViewModel.kt" }],
      },
      {
        t: "Operators nâng cao dùng thật: `flatMapLatest` **19 chỗ**, `combine` **14 chỗ**, `distinctUntilChanged` **104 chỗ**, `stateIn` **27 chỗ**.",
        refs: [],
      },
      {
        t: "`flatMapLatest` dùng đúng ý nghĩa và có ghi lý do tại chỗ: *một feature mới drop các page của feature cũ thay vì đua với nó* — mở đúng bài toán switch-map mà tiêu chí mô tả.",
        refs: [
          { label: "GridSkinViewModel.kt:73-74", path: "../app/src/main/java/co/rbxclothesmaker/presentation/main/skin/gridSkins/GridSkinViewModel.kt" },
          { label: "GridClothesViewModel.kt:60-61", path: "../app/src/main/java/co/rbxclothesmaker/presentation/main/clothes/gridClothes/GridClothesViewModel.kt" },
        ],
      },
      {
        t: "`combine` ghép **3–4 nguồn** để ra một trạng thái màn hình: `syncFace(count, isOnline, syncStatus)` và `worstFace` ghép hai bảng (`typeCount, itemCount, isOnline, syncStatus`). Đây là một quyết định viết một lần thay cho **11 bản sao** trước đó.",
        refs: [{ label: "DataFace.kt:89, 109", path: "../app/src/main/java/co/rbxclothesmaker/util/base/sync/DataFace.kt" }],
      },
      {
        t: "**Tự viết Custom Operator, và có lý do kỹ thuật đằng sau** (gạch đầu dòng Mức 4): `catchAsState(fallback)` — `retryWhen` giới hạn 3 lần backoff 1s/2s/4s rồi `.catch { }` nuốt lần bỏ cuộc, vì `retryWhen` trả `false` sẽ *rethrow* và đó đúng là cú crash mà operator sinh ra để chặn.",
        refs: [{ label: "FlowExtensions.kt:72-89", path: "../app/src/main/java/co/rbxclothesmaker/util/FlowExtensions.kt" }],
      },
      {
        t: "**Operator thứ hai, sinh ra vì cùng một lỗ ở hình dạng khác**: `reportAndRetry(onFailure)` cho flow được collect thủ công — vì `launchSafe(onError = …)` *trông như* xử lý lỗi mà không phải: `CoroutineExceptionHandler` chạy **sau** khi coroutine đã chết, nên việc collect kết thúc tại đó và không ai đọc bảng đó nữa trong cả session.",
        refs: [{ label: "FlowExtensions.kt:109-126", path: "../app/src/main/java/co/rbxclothesmaker/util/FlowExtensions.kt" }],
      },
      {
        t: "**Bug thật mà operator này sửa** (Đợt 6): lỗ có ở **11 màn hình**. `catchAsState` bản cũ dùng `catch`, mà `catch` *kết thúc* flow — nên nút Retry (chạy lại worker) không thể hồi sinh một collection đã chết: worker chạy, Room đầy lên, và màn hình không thấy gì cả.",
        refs: [{ label: "README.md § Xử lý lỗi đọc", path: "../README.md" }],
      },
      {
        t: "**Rule bắt buộc, cưỡng chế bằng build:** mọi file có `stateIn(` phải có `catchAsState(` — **27/27**. Rule đọc *text* của file chứ không đọc import, nên không lách được bằng cách chỉ import operator.",
        refs: [{ label: "PresentationLayerTest.kt", path: "../app/src/test/java/co/rbxclothesmaker/architecture/PresentationLayerTest.kt" }],
      },
      {
        t: "**Chọn fallback là một quyết định có lý do, không phải mặc định**: không bao giờ `Loading` — flow hỏng một lần là phát fallback rồi im mãi mãi, tức spinner quay tới lúc user force-quit. Phải là nhánh `NetworkError`, vì đó là nhánh có đường thoát cho user.",
        refs: [{ label: "FlowExtensions.kt:61-67", path: "../app/src/main/java/co/rbxclothesmaker/util/FlowExtensions.kt" }],
      },
      {
        t: "Collect an toàn theo vòng đời: extension dùng chung `collectFlowOnView(viewLifecycleOwner)` — **149 chỗ dùng**, `repeatOnLifecycle` 2 chỗ ở nền bên dưới.",
        refs: [{ label: "util/ViewExtensions.kt", path: "../app/src/main/java/co/rbxclothesmaker/util/ViewExtensions.kt" }],
      },
      {
        t: "**UDF đầy đủ, cưỡng chế bằng classpath:** `DAO → Repository (Flow) → UseCase → ViewModel (StateFlow) → Fragment`. UI không bao giờ đọc thẳng remote — `remoteDataSource.` chỉ xuất hiện bên trong hàm `sync*` trên cả **14 `*RepositoryImpl`**.",
        refs: [{ label: "README.md § Luồng dữ liệu (SSOT)", path: "../README.md" }],
      },
      {
        t: "Paging là một stream riêng và được xử lý đúng: `PagingData` **104 chỗ**, `cachedIn` **29 chỗ**. Có ghi rõ `Flow<PagingData<T>>` **không** cần `catchAsState` vì Paging mang lỗi trong `LoadState.Error` và adapter đã render.",
        refs: [{ label: "FlowExtensions.kt:69-70", path: "../app/src/main/java/co/rbxclothesmaker/util/FlowExtensions.kt" }],
      },
      {
        t: "Có test riêng cho lớp utilities này: `FlowExtensionsTest` **8 test**.",
        refs: [],
      },
    ],
    gaps: [
      "`SharedFlow`: **0 chỗ**. Sự kiện one-off đi bằng `Channel(BUFFERED).receiveAsFlow()` — hoạt động đúng, nhưng đúng loại Flow mà Mức 3 gọi tên thì chưa dùng.",
      "**`debounce` của Flow: 0 chỗ.** Debounce trong app nằm ở tầng click (`SystemClock.elapsedRealtime`), không phải toán tử stream. Không có màn hình tìm kiếm real-time nào.",
      "`zip`: **0 chỗ**.",
      "**Backpressure: `conflate` 0, `buffer` 0.** Chưa có ca dữ liệu đổ về quá nhanh trong app này.",
      "Không có tính năng realtime lớn (Chat, Map tracking) → chưa có Data Pipeline realtime để dẫn chứng.",
      "Chuyển đổi RxJava → Flow: **không kiểm chứng được** — repo không có RxJava. Callback → Flow có 2 chỗ `callbackFlow`.",
    ],
  },

  /* ─────────────────────────────────────────────────────────────── 5 ── */
  {
    id: 5,
    name: "Debug",
    tag: "Chẩn đoán",
    assess: {
      level: 3,
      verdict: "Mức 3 vững, chạm Mức 4 ở ba điểm rời (native teardown, GC, OOM) — còn thiếu đúng phần trace trên thiết bị.",
      why: [
        "**Đạt rõ và vượt:** gạch *tìm và sửa được lỗi khó như race condition nhẹ, lỗi bất đồng bộ* — nhiều ca thật đã ghi lại: `catch` kết thúc flow trên 11 màn hình, `advanceUntilIdle()` chỉ chạy foreground task nên test xanh rỗng, WorkManager khởi tạo hai lần, 404-chứ-không-401 khi thiếu `X-API-KEY`. Mutation testing (phá production rồi đếm test đỏ, ghi lại cả đột biến sống sót) là kỹ thuật trên mức yêu cầu.",
        "**Đạt:** gạch *fix triệt để Memory Leak*. LeakCanary 2.14 nằm ở `debugImplementation` và tự cài qua ContentProvider — nghĩa là **bản debug tự tố giác: còn leak thì nổi notification, không còn thì im**. Ba lớp leak đã bị bịt ngay trong base class, mỗi chỗ ghi rõ cơ chế chứ không chỉ ghi thao tác: binding sống lâu hơn view, listener gắn vào `NavController` (thứ sống lâu hơn view của Fragment), và touch listener trên `decorView` của dialog. StrictMode bật thêm `detectActivityLeaks` + `detectLeakedRegistrationObjects` + `detectLeakedClosableObjects` làm lưới thứ hai, độc lập với LeakCanary.",
        "**Chạm Mức 4 ở đúng một điểm:** teardown Filament trong `Model3DPreviewView` là quản lý bộ nhớ **tầng native** thật, và ca được ghi lại là một *native abort* do thứ tự gỡ view — đúng loại lỗi mà Mức 4 gọi tên (*Memory Leak ở tầng Native*).",
        "**Mở rộng ra ngoài repo thì hai gạch Mức 4 có dẫn chứng thật:** ở GameBoosterDemo, `MemoryBudget` đo tách bạch *allocation* (gây GC pause) với *retention* (thứ duy nhất dẫn tới OOM), còn `PerfBudget` lấy median thay mean **chính vì GC pause**. Đó là *hiểu sâu cơ chế GC* và *OOM* được đo chứ không phải được khẳng định.",
        "**Vẫn chặn ở Mức 4:** không Perfetto/Systrace, không capture Memory Profiler, không số đo jank/fps ở bất kỳ project nào. Budget là đo trên JVM, không phải trace trên thiết bị — hai thứ khác nhau, và Mức 4 gọi tên thứ sau.",
        "**Còn hụt trong Mức 3:** Network Inspector hiện *không dùng được* cho traffic catalogue (Chucker nằm sai module, đã ghi rõ); Layout Inspector không có dấu vết.",
      ],
    },
    levels: {
      3: {
        title:
          "Debug chuyên nghiệp, định vị lỗi nhanh chóng. Sử dụng tốt các công cụ nâng cao để tối ưu hiệu năng cơ bản.",
        bullets: [
          "Sử dụng thành thạo các tính năng nâng cao của Debugger: Conditional Breakpoint, Watchpoints, Force Return.",
          "Đọc hiểu Memory Dump từ LeakCanary và fix triệt để Memory Leak.",
          "Sử dụng Network Inspector để check API, Layout Inspector để debug giao diện phức tạp.",
          "Tìm và sửa được các lỗi khó như Race condition nhẹ, lỗi bất đồng bộ.",
        ],
      },
      4: {
        title:
          "Chuyên trị các ca lỗi hệ thống: ANR bí ẩn, giật lag sâu, OOM, và tối ưu hóa tài nguyên phần cứng ở mức cực tốt.",
        bullets: [
          "Sử dụng thành thạo Systrace/Perfetto, Memory Profiler để trace lỗi liên quan đến CPU Rendering, GI/UI Jank, Thread starvation.",
          "Định vị và xử lý được các lỗi cực khó: Memory Leak ở tầng Native, OOM (Out of Memory), ANR do deadlock ngầm.",
          "Hiểu sâu về cơ chế GC (Garbage Collection) của Android để tránh gây GC pause ảnh hưởng đến UX.",
          "Là người hỗ trợ toàn team xử lý các Bug khó mà team bế tắc.",
        ],
      },
    },
    evidence: [
      {
        t: "**LeakCanary là cơ chế tự tố giác, không phải thư viện cài cho có**: `debugImplementation(libs.leakcanary.android)` phiên bản 2.14, tự cài qua ContentProvider nên không cần một dòng code nào. Hệ quả kiểm chứng được: **chạy bản debug qua các luồng chính mà không thấy notification leak nào là bằng chứng trực tiếp cho gạch *fix triệt để Memory Leak***. Nó cũng để lại dấu vết ở chỗ khác — `resolve-activity` báo sai launcher vì LeakCanary thêm một launcher của riêng nó.",
        refs: [
          { label: "app/build.gradle.kts:255-256", path: "../app/build.gradle.kts" },
          { label: ".claude/skills/verify/SKILL.md", path: "../.claude/skills/verify/SKILL.md" },
        ],
      },
      {
        t: "**Leak thứ nhất — binding sống lâu hơn view, đã bịt và ghi lại nguyên nhân.** `BaseFragment.onDestroyView()` đặt `_binding = null`, và KDoc ghi thẳng rằng ở đây từng có cờ `saveView` giữ binding qua `onDestroyView`: *\"một binding sống lâu hơn view của nó giữ mọi View trong cây, và giữ luôn Context\"*. Nhánh đó đã bị gỡ hẳn chứ không để lại làm tuỳ chọn. Áp cho **33 Fragment** kế thừa base này.",
        refs: [{ label: "BaseFragment.kt:78-92, 118-125", path: "../app/src/main/java/co/rbxclothesmaker/util/base/BaseFragment.kt" }],
      },
      {
        t: "**Leak thứ hai — listener gắn vào thứ sống lâu hơn Fragment.** `OnDestinationChangedListener` được gỡ trong `onDestroyView`, kèm lý do đúng cơ chế: lambda bắt giữ chính Fragment, mà `NavController` sống lâu hơn view của Fragment, nên để nguyên là ghim Fragment cùng View/Context qua khỏi `onDestroyView`. Đây chính là lớp leak mà `detectLeakedRegistrationObjects` của StrictMode canh.",
        refs: [{ label: "BaseFragment.kt:100-125", path: "../app/src/main/java/co/rbxclothesmaker/util/base/BaseFragment.kt" }],
      },
      {
        t: "**Leak thứ ba — touch listener trên `decorView` của dialog.** `BaseDialogFragment.onDestroyView()` gọi `dialog?.window?.decorView?.setOnTouchListener(null)` trước khi `_binding = null`, có comment nêu đúng mục đích.",
        refs: [{ label: "BaseDialogFragment.kt:137-143", path: "../app/src/main/java/co/rbxclothesmaker/util/base/BaseDialogFragment.kt" }],
      },
      {
        t: "**StrictMode bật ở debug làm lưới thứ hai, độc lập với LeakCanary** — và ba detector được chọn khớp đúng ba lớp leak ở trên: `detectActivityLeaks()`, `detectLeakedRegistrationObjects()`, `detectLeakedClosableObjects()`. `ThreadPolicy` thì bắt disk/network trên main thread — tức chủ động đi tìm nguồn ANR trước khi nó thành ANR.",
        refs: [{ label: "GlobalApp.kt:30, 65-84", path: "../app/src/main/java/co/rbxclothesmaker/GlobalApp.kt" }],
      },
      {
        t: "**Tầng native — thuộc Mức 4:** `Model3DPreviewView.onDestroyView()` gỡ toàn bộ tài nguyên Filament: `destroyTexture`, `destroyIndirectLight`, `destroyColorGrading`, `destroyEntity` cho từng đèn, `destroyModel`, `destroy`. Ca được ghi lại không phải leak thường mà là **process abort ở tầng native**: nếu render target không được gỡ khỏi hierarchy *đồng bộ ngay tại đây*, framework gỡ nó sau khi `onDestroy` đã trả về, và callback surface-destroyed của Filament thò vào một engine đã tắt. Hai màn 3D đều gọi đúng đường này.",
        refs: [
          { label: "Model3DPreviewView.kt:226-260", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/Model3DPreviewView.kt" },
          { label: "PreviewSkinFragmentExt.kt:110", path: "../app/src/main/java/co/rbxclothesmaker/presentation/main/skin/previewSkin/PreviewSkinFragmentExt.kt" },
        ],
      },
      {
        t: "**Phòng OOM ở đúng chỗ dễ OOM nhất — đường export ảnh.** Decode hai pha: `inJustDecodeBounds` đọc kích thước trước, rồi `inSampleSize` thu nhỏ theo luỹ thừa 2 vừa đủ phủ khung đích, thay vì nạp nguyên ảnh gốc. Sau khi ghép xong, `sheet`, `background`, `watermark` đều được `recycle()` tường minh. Bitmap của editor nằm trong `LruCache` chặn theo `byteCount` chứ không theo số lượng.",
        refs: [
          { label: "ExportFrameAssets.kt:68-95", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/canvas/ExportFrameAssets.kt" },
          { label: "StageFramedExportUseCase.kt:77-79", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/canvas/usecase/StageFramedExportUseCase.kt" },
          { label: "GlideBitmapLoader.kt:16-30", path: "../data/src/main/java/co/rbxclothesmaker/data/local/GlideBitmapLoader.kt" },
        ],
      },
      {
        t: "**Bộ đồ nghề debug được cài sẵn và tách theo build type**: LeakCanary (`debugImplementation`), Chucker (`debugImplementation` + `no-op` cho release), Timber, Recovery (khôi phục sau crash), Firebase Crashlytics (release upload mapping — nguồn dữ liệu ANR/crash thật của bản phát hành).",
        refs: [{ label: "app/build.gradle.kts:245-256", path: "../app/build.gradle.kts" }],
      },
      {
        t: "**Ghi thẳng giới hạn của công cụ thay vì để nó nói dối**: Chucker hiện **không** soi được traffic catalogue, vì nó là OkHttp interceptor mà `OkHttpClient` được dựng trong `:data` — nơi không thấy `libs.chucker.library` (khai ở `:app`). Kèm luôn cách khôi phục, và giải pháp tạm là `HttpLoggingInterceptor` mức `HEADERS`.",
        refs: [{ label: "app/README.md § 3", path: "../app/README.md" }],
      },
      {
        t: "Log không được phép làm rò secret: `HttpLoggingInterceptor` đã `redactHeader(X-API-KEY)` để key không rơi vào logcat.",
        refs: [{ label: "data/README.md § 3", path: "../data/README.md" }],
      },
      {
        t: "**Một ca định vị lỗi đáng kể, đã ghi lại**: request thiếu `X-API-KEY` bị gateway trả **404 chứ không phải 401**. Một bản build thiếu key vẫn chạy, sync rỗng, và trông y hệt như sai đường dẫn. Cách sửa không phải là nhớ kỹ hơn mà là **đổi cấu trúc**: build fail ngay khi thiếu key.",
        refs: [{ label: "data/README.md § 3", path: "../data/README.md" }],
      },
      {
        t: "**Ca thứ hai — bug bị công cụ che**: refactor bump `version` lên 2 mà không viết migration, và *không gì bắt được*, vì `DataModule` rẽ nhánh `BuildConfig.DEBUG` cho debug `fallbackToDestructiveMigration` — mọi máy dev đều ở nhánh che nó. Đã bỏ hẳn destructive fallback ở **mọi** build type để lỗi phải nổ ra ở nơi nhìn thấy.",
        refs: [{ label: "data/README.md § 3", path: "../data/README.md" }],
      },
      {
        t: "**Không tin màu xanh của test — kiểm bằng mutation testing.** 13 file test ViewModel được kiểm bằng cách cố ý phá production rồi đếm test đỏ: bỏ nhánh `!isOnline` của `syncFace` ⇒ **21 test đỏ** trên 10 file; bỏ ưu tiên `Loading` của `worstFace` ⇒ 11; `tableFace` đổi `count > 0` thành `>= 0` ⇒ 3.",
        refs: [{ label: "README.md § Test có thật sự bắt được lỗi không", path: "../README.md" }],
      },
      {
        t: "**Một đột biến sống sót và được ghi lại chứ không giấu**: `applyStaged` không xoá `colorHex` khi đắp texture — vạch ra rằng test khi đó mới đi một chiều. Bổ sung chiều ngược lại thì đột biến chết.",
        refs: [{ label: "README.md", path: "../README.md" }],
      },
      {
        t: "**Hai kiểu xanh rỗng được nhận diện và ghi thành cảnh báo** — đúng loại lỗi bất đồng bộ mà Mức 3 gọi tên: `advanceUntilIdle()` chỉ chạy foreground task nên collector đặt sai dispatcher không bao giờ khởi động mà assertion vẫn xanh; `stateIn(WhileSubscribed)` không ai subscribe thì ngồi mãi ở giá trị khởi tạo.",
        refs: [{ label: "README.md", path: "../README.md" }],
      },
      {
        t: "Sổ tay chạy thật trên thiết bị được viết ra thành quy trình lặp lại được: `pm clear` **trước mỗi lần chạy** (app khôi phục back stack nên session cũ âm thầm đưa bạn tới màn hình khác), kèm hai luồng end-to-end có sẵn resource-id và thời gian chờ. Đây là thứ khiến câu *đã chạy tay nhiều lần* kiểm chứng lại được thay vì phải tin.",
        refs: [{ label: ".claude/skills/verify/SKILL.md", path: "../.claude/skills/verify/SKILL.md" }],
      },
      {
        t: "Ca môi trường build đã lần ra và ghi lại: `kspCaches` hỏng khi hai Gradle daemon khác JDK cùng chạm vào (terminal JDK 24 vs Studio JBR 21), kèm lệnh khôi phục.",
        refs: [{ label: "README.md § Bắt đầu", path: "../README.md" }],
      },
      {
        t: "Ca vòng đời hạ tầng: WorkManager bị khởi tạo **hai lần** và crash nếu không gỡ initializer mặc định khỏi `InitializationProvider` (`tools:node=\"remove\"`) khi dùng `WorkerFactory` của Koin.",
        refs: [{ label: "app/README.md § 2", path: "../app/README.md" }],
      },
    ],
    gaps: [
      "**File dump của LeakCanary không được lưu trong repo.** Dẫn chứng hiện có là *cơ chế phát hiện* (LeakCanary + StrictMode) và *code bịt leak có ghi nguyên nhân* — mạnh hơn một ảnh dump, nhưng không thay thế được nó nếu người đánh giá muốn thấy đúng thao tác đọc dump.",
      "**Không có unit test hiệu năng nào trong repo NÀY.** 683 test của RBX là test hành vi và kiến trúc: không assertion về thời gian, bộ nhớ hay fps, không `androidTest`, không module benchmark. *(Bộ test hiệu năng/bộ nhớ có thật — ở GameBoosterDemo, xem mục **Dẫn chứng ở project khác**. Kỹ thuật đó chưa được mang về RBX.)*",
      "Conditional Breakpoint / Watchpoint / Force Return: **không kiểm chứng được** — thao tác IDE không để lại dấu vết trong mã nguồn.",
      "Network Inspector: hiện **không dùng được** cho traffic catalogue (xem dẫn chứng ở trên). Layout Inspector: không có dấu vết.",
      "**Mức 4 thiếu phần đo đạc:** không có Systrace/Perfetto, không có capture Memory Profiler, không có số đo jank/fps nào. Đây là thứ duy nhất còn chặn tiêu chí này ở Mức 3.",
      "Không có ca **ANR** hay **OOM** nào được ghi lại — và cũng chưa có số đo nào chứng minh chúng không xảy ra. Crashlytics ở bản release là nguồn dữ liệu thật cho việc này, nhưng dashboard nằm ngoài repo.",
      "Cơ chế **GC** của Android: không có ghi chép nào trong repo.",
    ],
    extEvidence: [
      {
        proj: "GameBoosterDemo · của chính duylt (8/8 commit)",
        t: "**Bộ test hiệu năng và bộ nhớ có thật — chỉ là ở project khác.** Commit `f989e79` *\"add crash-free, performance and memory suites\"* thêm **2.795 dòng**: `CorePerformanceBudgetTest` (366) và `CoreMemoryBudgetTest` (412) chạy trên hai harness tự viết là `PerfBudget` (152) và `MemoryBudget` (167), cộng `CoreCrashFreeTest` (560) và `HostileShell`/`HostileCorpus` để bắn đầu vào thù địch.",
        where: "core/src/test/java/…/performance/ · core/src/testFixtures/java/…/testing/",
      },
      {
        proj: "GameBoosterDemo · của chính duylt (8/8 commit)",
        t: "**`MemoryBudget` tách đúng hai câu hỏi mà một *\"test bộ nhớ\"* thường trộn làm một** — và KDoc nói thẳng vì sao: *allocation* là rác thải ra, tốn CPU và gây **GC pause** nhưng không bao giờ cạn heap; *retention* là thứ sống sót qua lời gọi, và **chỉ nó mới dẫn tới `OutOfMemoryError`**. *\"Một parser cấp phát 40 MB rồi bỏ hết thì vẫn ổn trên điện thoại; một cái giữ lại 40 KB mỗi tick thì chết sau hai mươi phút.\"* Allocation đọc từ bộ đếm per-thread của JVM nên chính xác không phụ thuộc lúc GC chạy; retention đo qua một lần thu gom cưỡng bức, và vì đó chỉ là *gợi ý* chứ không phải lệnh nên budget bên đó cố ý để lỏng. Đây đúng hai gạch Mức 4: **OOM** và **hiểu sâu cơ chế GC**.",
        where: "core/src/testFixtures/java/…/testing/MemoryBudget.kt",
      },
      {
        proj: "GameBoosterDemo · của chính duylt (8/8 commit)",
        t: "**`PerfBudget` là benchmark có hiệu chỉnh máy, không phải cái bấm giờ.** KDoc nêu đúng thế lưỡng nan: một mốc mili-giây cứng thì hoặc flaky trên CI tải nặng, hoặc bị nới lỏng tới mức không bắt được gì. Nên mỗi budget được nhân `machineFactor` — chạy trước một workload hiệu chỉnh *cùng loại* với code cần đo, rồi giãn budget theo độ chậm của máy này so với máy đã viết ra con số; máy **nhanh hơn thì không siết lại** (sàn 1.0), vì *\"một budget không ai viết ra thì không phải budget\"*. Lấy **median chứ không lấy mean**, lý do ghi rõ: một GC pause trong 25 lần chạy đủ kéo mean qua ngưỡng dù không có gì regress — p95 vẫn in ra để pause đó không bị giấu.",
        where: "core/src/testFixtures/java/…/testing/PerfBudget.kt",
      },
      {
        proj: "GameBoosterDemo · của chính duylt (8/8 commit)",
        t: "**Ghi rõ thứ mình cố ý KHÔNG đo** — hiếm và đáng giá: *\"Không có gì ở đây nói rằng boost làm game mượt hơn — khẳng định đó không có phép đo nào trong project này cả.\"* Cái được đo là chi phí của chính module: parse một dump `/proc` mất bao lâu, một màn tiêu bao nhiêu lượt gọi privileged. Và budget đếm số lượt gọi là loại **không có dung sai nào**, vì trên thiết bị thật nó mới là thứ áp đảo.",
        where: "core/src/testFixtures/java/…/testing/PerfBudget.kt",
      },
      {
        proj: "GameBoosterDemo · của chính duylt (8/8 commit)",
        t: "Toàn bộ được xác nhận trên **hai thiết bị khác nhau về cấu trúc** chứ không phải hai máy cùng dòng: Samsung SM-A165F (MT6789 · Mali-G57 · arm64) và Redmi 13C (MT6765 · **không có GPU node đọc được** · MIUI · **armeabi-v7a 32-bit**). Chọn máy thứ hai để phá giả định, không để xác nhận giả định.",
        where: "LLM.md § Status",
      },
    ],
    claims: [
      {
        t: "**Bản debug đã hết leak.** LeakCanary có trong bản debug và sẽ bắn notification khi phát hiện leak; các leak gặp phải đã được xử lý, nên build một bản debug và chạy qua các luồng chính sẽ **không thấy notification leak nào xuất hiện**.",
        need: "Một lượt chạy theo đúng hai luồng trong `.claude/skills/verify/SKILL.md` (onboarding → home → editor → export, và preview 3D), kèm ảnh màn hình hoặc `adb logcat -s LeakCanary:V` cho thấy LeakCanary chạy mà không báo leak. Repo đã có sẵn kịch bản, chỉ thiếu kết quả một lần chạy được lưu lại.",
      },
      {
        t: "**Không gặp ANR/OOM.** Đã chạy tay nhiều lần trên cả bản debug lẫn release, app hoạt động mượt; code luôn giải phóng tài nguyên khi màn hình bị huỷ.",
        need: "Vế *giải phóng tài nguyên* đã có dẫn chứng đầy đủ trong repo (xem 4 mục đầu). Vế *không ANR/OOM* thì cần số: bảng thiết bị + phiên bản Android đã chạy, hoặc ảnh Crashlytics của bản 1.0.1 cho thấy crash-free users và ANR rate — Crashlytics đã tích hợp sẵn nên dữ liệu này đang tồn tại thật, chỉ nằm ngoài repo.",
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────── 6 ── */
  {
    id: 6,
    name: "Custom View",
    tag: "Canvas · Render",
    assess: {
      level: 3,
      verdict: "Mức 3 đạt nhờ khối lượng vẽ và tương tác thật; `onMeasure` là gạch đầu dòng yếu nhất.",
      why: [
        "**Đạt rõ:** `Canvas`/`Paint`/`Path` ở 119/30/11 chỗ với `PaperDollRenderer` 522 dòng vẽ hình khối đặc thù; `onTouchEvent` + `GestureDetector` có ở cả view 2D lẫn view 3D; quản lý vòng đời tài nguyên native của Filament (huỷ texture/light/entity/engine) là phần khó nhất của một custom view và đã làm đúng.",
        "**Chạm Mức 4:** lập luận chọn `TextureView` thay `SurfaceView`/`GLSurfaceView` là hiểu Hardware Acceleration thật. Tách `OrbitSideResolver`/`ModelFraming`/`KeyLightAim` ra 22 test JVM là cách xử lý bài toán tương tác khó bằng kiến trúc chứ không bằng thử-và-sai.",
        "**Yếu ở Mức 3:** `onMeasure` chỉ có ở đúng 1 view và vẫn gọi `super`, chưa tự xử lý ba chế độ `MeasureSpec`; chưa có `ViewGroup` tự viết. Không có số đo fps/jank để chứng minh 60/120fps.",
        "**Ngược thẳng một gạch đầu dòng Mức 4:** `PaperDollRenderer.kt:518` cấp phát `Paint` trong đường vẽ — đúng thứ *tránh khởi tạo Paint/Path trong onDraw* cấm. Đây là chỗ sửa rẻ nhất trong cả bảng.",
      ],
    },
    levels: {
      3: {
        title:
          "Làm chủ vòng đời của View. Tự tin thiết kế Custom View/ViewGroup từ đầu, vẽ trực tiếp bằng Canvas, đảm bảo hiển thị đúng trên mọi màn hình.",
        bullets: [
          "Viết onMeasure chuẩn chỉnh, xử lý tốt các chế độ đo lường (MeasureSpec: EXACTLY, AT_MOST, UNSPECIFIED).",
          "Sử dụng thành thạo Canvas, Paint, Path để vẽ UI phức tạp (biểu đồ, vòng tròn tiến trình, hình khối đặc thù).",
          "Override onTouchEvent và dùng GestureDetector để xử lý tương tác người dùng mượt mà.",
          "Dùng ValueAnimator, ObjectAnimator hoặc MotionLayout để tạo hiệu ứng đảm bảo 60fps/120fps.",
        ],
      },
      4: {
        title:
          "Tối ưu hóa hiệu năng render ở mức tối đa. Xây dựng Design System UI Library dùng chung cho toàn dự án, xử lý các bài toán tương tác cực khó.",
        bullets: [
          "Hiểu sâu cơ chế Hardware Acceleration, tránh khởi tạo đối tượng Paint/Path trong onDraw → tối ưu bộ nhớ.",
          "Xử lý xuất sắc các bài toán chạm/vuốt phức tạp liên quan đến xung đột sự kiện (Nested Scrolling, onInterceptTouchEvent).",
          "Đóng gói các Custom View thành UI Component Library có khả năng tái sử dụng cao, tài liệu rõ ràng.",
          "Cập nhật và làm chủ Custom Layout/Graphics trong Jetpack Compose nếu dự án chuyển dịch công nghệ.",
        ],
      },
    },
    evidence: [
      {
        t: "**`Model3DPreviewView` — 699 dòng, custom view 3D trên Filament 1.71** dựng avatar R15 từ `.gltf`. Đây là custom view nặng nhất của dự án.",
        refs: [{ label: "Model3DPreviewView.kt", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/Model3DPreviewView.kt" }],
      },
      {
        t: "**Chọn `TextureView` thay `SurfaceView`/`GLSurfaceView` — có lý do render thật, ghi ngay tại chỗ**: `SurfaceView` đục một lỗ xuyên window và surface của nó được composite riêng nên luôn nằm trên; `GLSurfaceView` mang theo context và render thread riêng, va chạm với Filament. Đây đúng là hiểu biết Hardware Acceleration mà Mức 4 hỏi.",
        refs: [{ label: "Model3DPreviewView.kt:58-64", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/Model3DPreviewView.kt" }],
      },
      {
        t: "Vòng lặp render gắn vào nhịp màn hình bằng `Choreographer.FrameCallback` — không tự đặt timer.",
        refs: [{ label: "Model3DPreviewView.kt:121-123", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/Model3DPreviewView.kt" }],
      },
      {
        t: "Tương tác: `GestureDetector.SimpleOnGestureListener` cho tap, ghép với `modelViewer.onTouchEvent` cho orbit/zoom — hai bộ nhận sự kiện cùng chạm mà không giẫm nhau.",
        refs: [{ label: "Model3DPreviewView.kt:155, 177-178", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/Model3DPreviewView.kt" }],
      },
      {
        t: "**Quản lý vòng đời tài nguyên native** — phần dễ rò nhất của một view 3D: giải phóng texture, indirect light, color grading, light entity, model và viewer khi view chết; kèm ghi chú về callback surface-destroyed của `UiHelper` chạm vào engine đã huỷ.",
        refs: [{ label: "Model3DPreviewView.kt:231-256", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/Model3DPreviewView.kt" }],
      },
      {
        t: "**Tách toán ra khỏi View để test được trên JVM thuần — 22 test, không Robolectric**: `OrbitSideResolver` (mặt nào đang quay về phía user, 69 dòng), `ModelFraming` (93 dòng), `KeyLightAim` (79 dòng). Trước đó cách duy nhất biết một cú drag chọn đúng mặt hay không là *drag thử*.",
        refs: [
          { label: "OrbitSideResolver.kt", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/OrbitSideResolver.kt" },
          { label: "KeyLightAim.kt", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/KeyLightAim.kt" },
        ],
      },
      {
        t: "Một bug render mà việc tách đó bắt được: `right` bị đảo dấu ⇒ chiếu đèn sai vai ở **mọi** góc — đọc như một quyết định thẩm mỹ chứ không như bug. Test `the key holds the same angle to the view however the camera orbits` chính là rig cũ gắn đèn vào world.",
        refs: [{ label: "app/README.md § 5", path: "../app/README.md" }],
      },
      {
        t: "**`PaperDollView` — custom view 2D vẽ bằng Canvas** (277 dòng): `onDraw` (dòng 73), `onTouchEvent` (dòng 99), `invalidate()` khi state đổi. Phần vẽ tách sang `PaperDollRenderer` (522 dòng) và `PaperDollBoxes` (189 dòng) — view giữ tương tác, renderer giữ nét vẽ.",
        refs: [
          { label: "PaperDollView.kt", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/canvas/PaperDollView.kt" },
          { label: "PaperDollRenderer.kt", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/canvas/PaperDollRenderer.kt" },
        ],
      },
      {
        t: "`Canvas` xuất hiện **119 chỗ**, `Paint(` **30 chỗ**, `Path(` **11 chỗ**, `Matrix()` **7 chỗ** — vẽ hình khối đặc thù (paper doll, sheet UV, khung export) chứ không chỉ vẽ trang trí.",
        refs: [{ label: "presentation/utils/canvas/", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/canvas/" }],
      },
      {
        t: "**`TextShadowView` — custom view có custom attrs đầy đủ**: `declare-styleable CustomTextShadow` 7 attr, override `onMeasure` (dòng 156) để **chừa chỗ cho shadow** (`reserveShadowSpace`) rồi mới gọi `super`, và `onDraw` (dòng 167) vẽ hai lượt stroke + fill.",
        refs: [
          { label: "TextShadowView.kt", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/TextShadowView.kt" },
          { label: "values/attrs.xml", path: "../app/src/main/res/values/attrs.xml" },
        ],
      },
      {
        t: "**Toạ độ tách khỏi nét vẽ — rule D10 của dự án**: mọi bảng toạ độ về `:domain` trên `CellRect` (sheet 2D `RobloxSheetSpec`, atlas 3D `RobloxModelFaces` **112 rect**), cả 4 file **0 import android**; `CellRect.toRect()` chỉ được gọi *ngay tại lệnh vẽ*. Nhờ đó 2 file test bỏ được Robolectric.",
        refs: [{ label: "domain/README.md § D10", path: "../domain/README.md" }],
      },
      {
        t: "Phần thật sự chạm pixel vẫn được test bằng pixel thật: `SheetShapeTest` và `Atlas3DRendererTest` chạy Robolectric `@GraphicsMode(NATIVE)` — so alpha/pixel thật chứ không stub.",
        refs: [{ label: "app/README.md § 5", path: "../app/README.md" }],
      },
    ],
    gaps: [
      "**`onMeasure` chỉ có ở đúng 1 view** (`TextShadowView`), và nó gọi `super` chứ không tự xử lý ba chế độ `MeasureSpec` (EXACTLY / AT_MOST / UNSPECIFIED). Chưa có `ViewGroup` tự viết nào.",
      "**Ngược đúng gạch đầu dòng Mức 4**: `PaperDollRenderer.kt:518` cấp phát `Paint(Paint.ANTI_ALIAS_FLAG)` trong `handleStrokePaint()`, được gọi từ đường vẽ (dòng 484, 493) — chưa hoist ra ngoài.",
      "`ScaleGestureDetector`: **0**. `onInterceptTouchEvent`: **1 chỗ**. Chưa có ca xung đột Nested Scrolling nào được giải quyết.",
      "`ValueAnimator` **4 chỗ**, `ObjectAnimator` **0**, `MotionLayout` **0**. Không có số đo fps/jank để chứng minh 60/120fps.",
      "Chưa đóng gói Custom View thành **UI Component Library** riêng — các view nằm rải trong `presentation/utils/`, không phải một module tái sử dụng.",
      "Jetpack Compose: **không có trong repo** → phần Custom Layout/Graphics trong Compose không kiểm chứng được.",
    ],
  },

  /* ─────────────────────────────────────────────────────────────── 7 ── */
  {
    id: 7,
    name: "Prompt Engineering",
    tag: "AI",
    thin: true,
    assess: {
      level: 3,
      verdict: "Mở rộng sang GameBoosterDemo thì Mức 3 có dẫn chứng thật: `LLM.md` 1.552 dòng, tự viết, đặc thù project.",
      why: [
        "Prompt engineering gần như **không để lại dấu vết trong mã nguồn**. Repo không lưu prompt, không lưu log hội thoại. Việc không tìm thấy dẫn chứng ở đây nói về *repo*, không nói về người.",
        "**Thứ duy nhất tìm được** là `.claude/skills/verify/SKILL.md` — một prompt template có cấu trúc (`name`/`description` + quy trình), kèm ràng buộc riêng của dự án. Nó chứng minh Mức 3 gạch đầu dòng 3 (*biết đặt ràng buộc rõ ràng*), không chứng minh được ba gạch còn lại.",
        "**Đã kiểm chứng và đạt:** `LLM.md` của GameBoosterDemo là một file ngữ cảnh tự viết, **1.552 dòng**, nhắc thuật ngữ riêng của project **95 lần** — không phải template. Nó phủ trực tiếp hai trong bốn gạch Mức 3: *cung cấp cấu trúc hiện tại để AI sinh code khớp kiến trúc*, và *đặt ràng buộc rõ ràng* (nêu đủ Kotlin/Compose, `minSdk 28`, `targetSdk 36`, `compileSdk 37`, Koin, Room, Navigation Compose, Shizuku bắt buộc, libsu tuỳ chọn).",
        "**Chặn ở Mức 4:** không có Prompt Library (bộ template cho Base Activity / Custom View / Unit Test / Repository), không có tài liệu so sánh mô hình, không có ví dụ few-shot/CoT nào được lưu ở bất kỳ project nào trên máy.",
      ],
    },
    levels: {
      3: {
        title:
          "Viết Prompt có cấu trúc rõ ràng (Context → Role → Task → Constraint → Output Format). Nhận được code chuẩn hóa, áp dụng được ngay vào dự án.",
        bullets: [
          "Cung cấp cấu trúc file XML hoặc Model hiện tại để AI sinh code khớp hoàn toàn với kiến trúc dự án.",
          "Áp dụng kỹ thuật Few-shot (đưa ví dụ mẫu) để AI bắt chước đúng style viết code của dự án.",
          "Biết đặt ràng buộc rõ ràng: ngôn ngữ, phiên bản SDK, kiến trúc, các thư viện đang dùng.",
          "Biết kiểm tra và phán đoán độ chính xác của code AI trả về trước khi áp dụng.",
        ],
      },
      4: {
        title:
          "Làm chủ hoàn toàn tư duy Prompting. Có khả năng thiết kế Prompt Template dùng chung cho cả team và phục vụ riêng cho dự án.",
        bullets: [
          "Xây dựng Prompt Library chuẩn cho dự án: Prompt tạo Base Activity, Custom View, Unit Test, Repository…",
          "Dùng kỹ thuật Chain-of-Thought (bắt AI suy nghĩ từng bước) để giải quyết các bài toán thuật toán phức tạp.",
          "Có khả năng đánh giá và so sánh các mô hình AI để chọn tool phù hợp cho từng loại task.",
          "Chia sẻ, đào tạo Prompt Engineering cho cả team.",
        ],
      },
    },
    evidence: [
      {
        t: "**Dẫn chứng duy nhất tìm được trong repo**: `.claude/skills/verify/SKILL.md` — một prompt template đóng gói cho tác vụ lặp lại, có cấu trúc `name` / `description` (khi nào dùng) rồi tới quy trình: build → install → drive UI → screenshot. Đây đúng hình dạng Context → Task → Constraint mà Mức 3 mô tả.",
        refs: [{ label: ".claude/skills/verify/SKILL.md", path: "../.claude/skills/verify/SKILL.md" }],
      },
      {
        t: "File đó có **ràng buộc cụ thể của dự án** chứ không phải hướng dẫn chung: tên launcher activity thật (`co.rbxclothesmaker/.presentation.MainActivity`), cảnh báo `resolve-activity` nói dối vì LeakCanary, và bắt buộc `pm clear` trước mỗi lần chạy vì app khôi phục back stack.",
        refs: [{ label: ".claude/skills/verify/SKILL.md", path: "../.claude/skills/verify/SKILL.md" }],
      },
    ],
    gaps: [
      "**Phần lớn tiêu chí này không kiểm chứng được từ mã nguồn.** Repo không lưu prompt, không lưu log hội thoại, không có thư mục prompt nào.",
      "**Prompt Library: không có.** Chỉ 1 file skill duy nhất, không phải bộ template cho Base Activity / Custom View / Unit Test / Repository.",
      "Không có tài liệu **so sánh/đánh giá các mô hình AI** trong repo.",
      "Few-shot, Chain-of-Thought: không có dẫn chứng lưu lại.",
      "Chia sẻ / đào tạo cho team: không kiểm chứng được từ mã nguồn.",
    ],
    extEvidence: [
      {
        proj: "GameBoosterDemo · của chính duylt (8/8 commit)",
        t: "**`LLM.md` — 1.552 dòng ngữ cảnh tự viết cho AI.** Mở đầu bằng đúng một chỉ thị vận hành: *\"Đọc trước khi viết code. Cập nhật ngay trong thay đổi làm nó sai.\"* Rồi phân vai rõ giữa hai tài liệu — file này nói **chỗ nào đặt gì**, `docs/android-mvi-best-practices.md` nói **viết một màn ra sao**. Đo được là nó không phải template: nhắc thuật ngữ riêng của project (`gameboost`/`shizuku`/`pubg`/`libsu`) **95 lần**.",
        where: "Organization/Pion/GameBoosterDemo/LLM.md",
      },
      {
        proj: "GameBoosterDemo · của chính duylt (8/8 commit)",
        t: "**Ràng buộc kỹ thuật liệt kê đủ và cụ thể** — đúng gạch 3 của Mức 3: Kotlin + Compose, Android-only, một module `:app`, `minSdk 28` / `targetSdk 36` / `compileSdk 37`, Koin, Room, Navigation Compose, **Shizuku bắt buộc**, libsu là backend root tuỳ chọn. Kèm bảng hai thiết bị đã verify và **chuẩn khác nhau cho từng phần** của codebase (phần clone thì tái hiện y nguyên kể cả nút bấm vô tác dụng; phần tối ưu thì từ chối làm vậy).",
        where: "Organization/Pion/GameBoosterDemo/LLM.md § mở đầu, § Status",
      },
      {
        proj: "GameBoosterDemo · của chính duylt (8/8 commit)",
        t: "**Biết cảnh báo AI ngay chỗ tài liệu tham chiếu lệch với project** — `LLM.md` ghi rõ tài liệu MVI kèm theo được viết cho codebase *Koin-free, KMP*, và trỏ tới §11 #1 để đọc lệch cho đúng. Đây là gạch 4 của Mức 3 (*kiểm tra và phán đoán độ chính xác trước khi áp dụng*) làm ở tầng ngữ cảnh, trước khi AI kịp sinh sai.",
        where: "Organization/Pion/GameBoosterDemo/LLM.md § mở đầu",
      },
    ],
    claims: [
      {
        t: "Việc **kiểm tra và phán đoán độ chính xác của code AI trả về trước khi áp dụng** (gạch 4 của Mức 3) được thực hiện thường xuyên, chỉ là không để lại log.",
        need: "Ở tiêu chí này thì repo *đã* chống lưng một phần: 13 rule Konsist, 146 khai báo `internal`, `Module.verify()` và mutation testing khiến code sai kiến trúc không qua được build — bất kể ai viết. Cần thêm một ví dụ cụ thể về một đề xuất của AI đã bị bác và lý do bác.",
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────── 8 ── */
  {
    id: 8,
    name: "AI Code Assistants",
    tag: "AI",
    thin: true,
    assess: {
      level: 3,
      verdict: "Mức 3 đạt. Nhưng gạch Mức 4 *tự thiết lập sub-agent* KHÔNG có dẫn chứng — file agent trên máy là toolkit cài sẵn hoặc của đồng nghiệp.",
      why: [
        "**Có dẫn chứng cho đúng một gạch đầu dòng Mức 4:** *thiết lập custom rules/instructions để AI luôn tuân theo kiến trúc* — `.claude/skills/verify/SKILL.md` tồn tại, và 4 README được viết ở mức cơ chế (mỗi rule gọi tên thứ cưỡng chế nó) chính là loại ngữ cảnh một agent đọc để sinh code khớp kiến trúc.",
        "**Gián tiếp mạnh:** 13 rule Konsist + 146 khai báo `internal` + `Module.verify()` khiến code do *bất kỳ ai* sinh ra, kể cả AI, không phá được kiến trúc mà không đỏ build. Đó là cách *review code AI tạo ra* được cưỡng chế bằng máy thay vì bằng mắt.",
        "**Không chấm được vì:** repo không phân biệt được phần nào AI sinh, phần nào viết tay; lệnh context (`@workspace`, `@file`) là thao tác IDE không để lại dấu vết; và không có `.cursorrules`/`copilot-instructions.md`/`CLAUDE.md`.",
        "**Một chỗ sửa được ngay:** `.claude/skills/verify/SKILL.md` là custom instruction thật, nhưng `.gitignore` dòng 75 bỏ qua cả `.claude/` nên nó không lên GitHub và người review không thấy. Ở GameBoosterDemo cũng đúng y vậy — `.gitignore` dòng 17 bỏ `.claude`, dòng 19 bỏ luôn `LLM.md`. **Hai artifact AI tốt nhất trên máy đều không nằm trong repo nào.**",
        "**Cảnh báo trước khi đưa hồ sơ đi:** thư mục `.claude/` phong phú nhất trên máy **không phải của duylt**. `ACCCoreAndroid` (22 file) và `android-short-drama-app` (46 file, đủ `agents/` + `rules/` + `skills/` + `research/`) do **hoannl** commit; `MOD063-ultra-camera` do **vu**; `MOD026-Video-Downloader-4` do **Thanhnv**. Nêu chúng ra như dẫn chứng của mình là rủi ro rất lớn nếu người đánh giá mở git log.",
      ],
    },
    levels: {
      3: {
        title:
          "Coi AI Assistant như một người lập trình cặp (Pair Programming). Thành thạo các tính năng quét ngữ cảnh, tạo file mới và refactor qua AI.",
        bullets: [
          "Dùng thuần thục các lệnh context (@workspace, @file, #file) để chỉ định ngữ cảnh chính xác cho AI.",
          "Tận dụng AI để sinh nhanh Boilerplate code (Model, Mock Data, ViewBinding setup…) giải phóng thời gian cho logic chính.",
          "Biết cách review và điều chỉnh code AI tạo ra để đảm bảo đúng kiến trúc dự án.",
          "Tích hợp AI vào quy trình hàng ngày một cách có chủ đích, không phụ thuộc mù quáng.",
        ],
      },
      4: {
        title:
          "Đạt trạng thái Lập trình ở tầng tư duy (Agentic Coding). Dùng AI để thực hiện các task lớn, nhiều file, một cách chính xác và an toàn.",
        bullets: [
          "Thành thạo AI Agent (Cursor Composer, Copilot Workspace) để tạo/sửa cấu trúc nhiều file cùng lúc (XML layout + Repository + ViewModel cho một tính năng mới).",
          "Là người nghiên cứu, đánh giá và cấu hình các công cụ AI tối ưu nhất về chi phí, tốc độ và bảo mật mã nguồn cho team.",
          "Có khả năng đào tạo team về việc sử dụng AI Assistant hiệu quả.",
          "Biết thiết lập custom rules/instructions để AI luôn tuân theo kiến trúc và Coding Convention của dự án.",
        ],
      },
    },
    evidence: [
      {
        t: "**Custom instruction cho AI agent có tồn tại trong repo** — đúng gạch đầu dòng cuối của Mức 4: `.claude/skills/verify/SKILL.md` là một skill file định nghĩa cách agent phải kiểm chứng thay đổi trên thiết bị thật của dự án này.",
        refs: [{ label: ".claude/skills/verify/SKILL.md", path: "../.claude/skills/verify/SKILL.md" }],
      },
      {
        t: "**4 README ở mức cơ chế, không ở mức mô tả** — đây là loại ngữ cảnh mà một agent đọc để sinh code khớp kiến trúc: mỗi rule gọi tên thứ cưỡng chế nó (một test, một lỗi compile, một ranh giới classpath), mỗi ô *chưa đúng* gọi tên đúng thứ còn thiếu kèm số đo.",
        refs: [
          { label: "README.md", path: "../README.md" },
          { label: "app/README.md", path: "../app/README.md" },
          { label: "domain/README.md", path: "../domain/README.md" },
          { label: "data/README.md", path: "../data/README.md" },
        ],
      },
      {
        t: "**Hàng rào để code do bất kỳ ai (kể cả AI) sinh ra không phá kiến trúc**: 13 rule Konsist + `Module.verify()` + 146 khai báo `internal` ở `:data`. Đây là cách *review và điều chỉnh code AI* được cưỡng chế bằng build thay vì bằng mắt.",
        refs: [{ label: "README.md § Kiểm soát kiến trúc", path: "../README.md" }],
      },
    ],
    gaps: [
      "**Không có `.cursorrules`, không có `.github/copilot-instructions.md`, không có `CLAUDE.md`** trong repo — chỉ 1 skill file, và file đó bị `.gitignore` (dòng 75) chặn không lên remote.",
      "Các lệnh context (`@workspace`, `@file`, `#file`) là thao tác trong IDE: **không để lại dấu vết** trong mã nguồn, không kiểm chứng được.",
      "Không có tài liệu đánh giá công cụ AI về **chi phí / tốc độ / bảo mật mã nguồn** cho team.",
      "Việc đào tạo team: không kiểm chứng được từ mã nguồn.",
      "Không phân biệt được từ repo phần nào do AI sinh, phần nào viết tay — nên mức độ *pair programming* không đo được ở đây.",
    ],
    extEvidence: [
      {
        proj: "GameBoosterDemo · của chính duylt (8/8 commit)",
        t: "**Tích hợp AI vào quy trình một cách có chủ đích** (gạch 4 Mức 3): `LLM.md` 1.552 dòng làm ngữ cảnh, `settings.json` cắm hook `usage-context-awareness.cjs` vào `UserPromptSubmit`, và ở RBX là `.claude/skills/verify/SKILL.md` dạy agent cách tự kiểm chứng trên thiết bị thật. Ba thứ khác nhau, cùng một thói quen: **để lại chỉ dẫn cho lần sau thay vì gõ lại prompt**.",
        where: "GameBoosterDemo/LLM.md · GameBoosterDemo/.claude/settings.json · Roblox-Skin/.claude/skills/verify/SKILL.md",
      },
      {
        proj: "GameBoosterDemo + DemoGameBooster · toolkit cài sẵn",
        t: "**Các file `agents/*.md` là toolkit cài sẵn, KHÔNG phải tự viết — và điều này cần nói thẳng.** `code-reviewer.md`, `planner.md`, `tester.md` **giống hệt nhau từng byte** giữa hai project (md5 khớp). Đi kèm là `.ck.json`, `schemas/ck-config.schema.json`, `skills/INSTALLATION.md` và `skills/THIRD_PARTY_NOTICES.md` liệt kê license OSS — dấu hiệu của một gói cài đặt. `.claude/CLAUDE.md` nhắc tên project **0 lần**, tức chưa hề tuỳ biến. Dùng thành thạo một bộ agent có sẵn là dẫn chứng cho **Mức 3**; nó không phải dẫn chứng cho gạch Mức 4 *tự thiết lập custom rules/sub-agent*.",
        where: "GameBoosterDemo/.claude/agents/ · DemoGameBooster/.claude/agents/",
      },
      {
        proj: "ACCCoreAndroid · android-short-drama-app · MOD063 · MOD026",
        t: "**Bốn thư mục `.claude/` phong phú nhất trên máy thuộc về người khác.** `git log` trên chính các file đó: `ACCCoreAndroid` **14 commit của hoannl**, `android-short-drama-app` **49 commit của hoannl**, `MOD063-ultra-camera` **7 của vu**, `MOD026` **1 của Thanhnv**. Không có commit nào của duylt. Ghi ra đây để hồ sơ không vô tình mượn công của đồng nghiệp.",
        where: "git log --format='%an' -- .claude CLAUDE.md",
      },
    ],
    claims: [
      {
        t: "**Đã dùng sub-agent cho task 3D ngay trong chính project này** — phần Filament / atlas / preview R15 — nhưng session không được lưu lại nên repo không giữ dấu vết.",
        need: "Phần kết quả thì repo giữ đủ và không nhỏ: `Model3DPreviewView` (699 dòng), `RobloxModelFaces` 112 rect, `RobloxAtlasSpec`, `RobloxMeshRegionSpec`, và `tools/gen_atlas_spec.py` sinh thẳng vào `:domain` tái tạo đúng từng byte. Thiếu đúng phần *ai đã điều phối* — cần export session, hoặc mô tả lại cách chia task cho sub-agent.",
      },
      {
        t: "**Biết tạo sub-agent và chỉ định từng việc trong thư mục `.claude/`** — làm ở các project khác, không lưu trong repo này.",
        need: "Cây `.claude/agents/` của một project khác. Lưu ý repo này **đã có** `.claude/skills/verify/SKILL.md` — một custom instruction đúng nghĩa cho gạch Mức 4 *thiết lập custom rules/instructions*; nó bị `.gitignore` nuốt (dòng 75) nên không lên GitHub. Bỏ `.claude/` ra khỏi `.gitignore` là cách rẻ nhất biến thứ đang có thành dẫn chứng công khai.",
      },
    ],
  },

  /* ─────────────────────────────────────────────────────────────── 9 ── */
  {
    id: 9,
    name: "Code Review & Optimization (AI-assisted)",
    tag: "AI",
    thin: true,
    assess: {
      level: 3,
      verdict: "Gạch *tự kiểm chứng bằng benchmark* đạt mạnh nhờ GameBoosterDemo; nửa Bot của Mức 4 vẫn trống hoàn toàn.",
      why: [
        "**Tách đôi tiêu chí này ra thì rõ hơn.** Nửa *tối ưu + tự kiểm chứng* có dẫn chứng đạt: đổi thứ tự ghi được đo trên máy thật (**1579ms vs 1538ms, ~2,7% — nhỏ hơn nhiễu**) rồi mới nhận; bỏ `deleteXNotIn` vì SQLite giới hạn 999 biến và **gỡ hẳn hàm khỏi DAO** để không tái phát. Đó đúng tinh thần *luôn tự kiểm chứng bằng số đo thực tế*.",
        "**Có cơ chế phân biệt đề xuất đúng với đề xuất nghe hợp lý** — áp dụng được cho cả AI lẫn người: mutation testing, và một đột biến sống sót được ghi lại chứ không giấu.",
        "**Nửa AI thì trống trong repo:** **không có `.github/`, không có CI nào cả**, nên không có AI Code Reviewer Bot — toàn bộ Mức 4 gạch 1 và 4 không có gì, và không có kết quả Android Profiler nào được lưu.",
        "**Có lời khai cho gạch 1 của Mức 3** (*chủ động dùng AI tự review trước khi tạo PR*): quy trình review lại hiệu năng / clean code / MVVM + SOLID + Clean Architecture sau mỗi phase. Repo cho thấy *kết quả* của một quy trình như vậy — 6 đợt trả nợ kiến trúc có ghi chép — nhưng không có gì nối chúng với AI. Xem mục **Tự khai**.",
      ],
    },
    levels: {
      3: {
        title:
          "Dùng AI như trợ lý Code Review nghiêm túc. Cung cấp đầy đủ ngữ cảnh và ràng buộc kỹ thuật của Android để AI phát hiện điểm nghẽn chuẩn xác.",
        bullets: [
          "Trước khi tạo PR, chủ động dùng AI để tự review: biết đặt câu lệnh khai thác sâu về Memory Leak, Thread blocking, Overdraw XML theo Android Best Practices.",
          "Phân biệt được đề xuất đúng của AI để áp dụng và hallucination để bác bỏ.",
          "Dùng AI để tối ưu cấu trúc dữ liệu và thuật toán giúp giảm tải CPU cho thiết bị.",
          "Luôn tự kiểm chứng (benchmark) kết quả tối ưu của AI bằng Android Profiler thực tế.",
        ],
      },
      4: {
        title:
          "Tích hợp AI vào quy trình CI/CD để tự động hóa việc review code cho cả team. Phối hợp với AI để giải quyết các bài toán tối ưu hệ thống lớn.",
        bullets: [
          "Thiết kế hoặc cấu hình thành công AI Code Reviewer Bot (tích hợp vào GitHub Actions/GitLab CI) để tự động quét và nhận xét PR của team.",
          "Dùng AI để phân tích và tìm giải pháp tối ưu cho các ca lỗi hệ thống cực khó (tối ưu render danh sách hàng ngàn phần tử lồng nhau).",
          "Định hướng cho AI hiểu sâu về kiến trúc riêng của dự án, biến AI thành Virtual Senior bắt lỗi đúng quy chuẩn của công ty.",
          "Là người đánh giá chất lượng code review của AI Bot và liên tục cải thiện Prompt/Rule cho Bot.",
        ],
      },
    },
    evidence: [
      {
        t: "**Review tự động có tồn tại — nhưng bằng rule tĩnh, không bằng AI**: 13 rule Konsist trên 3 tầng chặn đúng những thứ review thủ công hay bỏ sót (import xuyên tầng, `stateIn` thiếu `catchAsState`, `var` top-level, ViewModel cầm `Context`).",
        refs: [{ label: "PresentationLayerTest.kt", path: "../app/src/test/java/co/rbxclothesmaker/architecture/PresentationLayerTest.kt" }],
      },
      {
        t: "**Có benchmark thật trước khi chốt một tối ưu** — đúng tinh thần gạch đầu dòng cuối của Mức 3: đổi thứ tự ghi (rows trước, ảnh sau) được đo trên máy thật **1579ms so với 1538ms (~2.7%, nhỏ hơn nhiễu)** rồi mới nhận là chấp nhận được.",
        refs: [{ label: "data/README.md § R2b", path: "../data/README.md" }],
      },
      {
        t: "**Có cơ chế phân biệt đề xuất đúng với đề xuất nghe hợp lý** — áp dụng được cho cả AI lẫn người: mutation testing. Cố ý phá production rồi đếm test đỏ; một đột biến *sống sót* bị ghi lại và test được bổ sung.",
        refs: [{ label: "README.md § Test có thật sự bắt được lỗi không", path: "../README.md" }],
      },
      {
        t: "Tối ưu cấu trúc dữ liệu có ghi lý do và ràng buộc nền tảng: bỏ `deleteXNotIn(keptIds)` vì SQLite giới hạn 999 biến — bảng > 999 dòng sẽ crash; thay bằng `deleteAll` + insert lại trong transaction, và hàm cũ **bị gỡ khỏi DAO** để không tái phát.",
        refs: [{ label: "data/README.md § R3", path: "../data/README.md" }],
      },
    ],
    gaps: [
      "**Không có thư mục `.github/` — không có CI nào cả**, nên không có AI Code Reviewer Bot trên GitHub Actions/GitLab CI. Toàn bộ Mức 4 gạch đầu dòng 1 và 4 không có dẫn chứng.",
      "Không có dấu vết dùng AI để review trước khi tạo PR (repo chỉ có 2 PR merge, không có comment review nào được lưu).",
      "Không có kết quả **Android Profiler** nào được lưu trong repo — benchmark duy nhất là số đo thời gian sync ở trên.",
      "Không có ca *tối ưu render danh sách hàng ngàn phần tử lồng nhau*.",
      "Việc đánh giá chất lượng của AI Bot / cải thiện Prompt cho Bot: không có Bot nên không kiểm chứng được.",
    ],
    extEvidence: [
      {
        proj: "GameBoosterDemo · của chính duylt (8/8 commit)",
        t: "**Gạch 4 của Mức 3 — *luôn tự kiểm chứng kết quả tối ưu bằng số đo thực tế* — đạt rõ ràng.** Không chỉ đo một lần rồi tin, mà dựng hẳn hai harness để phép đo còn đúng khi chạy trên máy khác: `PerfBudget` hiệu chỉnh theo `machineFactor`, `MemoryBudget` tách allocation với retention. Đây là mức trên cả yêu cầu, vì rubric chỉ đòi *dùng Android Profiler kiểm lại*.",
        where: "core/src/testFixtures/java/…/testing/{PerfBudget,MemoryBudget}.kt",
      },
      {
        proj: "GameBoosterDemo + DemoGameBooster · toolkit cài sẵn",
        t: "**Có bộ skill `code-review` đầy đủ trong `.claude/skills/` — nhưng là của toolkit cài sẵn**, gồm `parallel-review-workflow.md`, `edge-case-scouting.md`, `verification-before-completion.md`. Dùng nó là dẫn chứng cho *dùng AI như trợ lý review nghiêm túc* (Mức 3); nó **không** là dẫn chứng cho Mức 4 *thiết kế/cấu hình AI Reviewer Bot*, vì không ai cấu hình gì cả và nó không chạy trên CI.",
        where: "GameBoosterDemo/.claude/skills/code-review/",
      },
    ],
    claims: [
      {
        t: "**Có quy trình tự review bằng AI sau mỗi phase** — soi lại hiệu năng, clean code, và mức tuân thủ MVVM + SOLID + Clean Architecture. Session không được lưu nên repo không có dấu vết.",
        need: "Đây đúng gạch 1 của Mức 3 (*trước khi tạo PR, chủ động dùng AI để tự review*). Kết quả của quy trình này thì nhìn thấy được trong repo — 6 đợt trả nợ kiến trúc ghi trong README, mỗi đợt gọi tên đúng thứ còn thiếu — nhưng không có gì nối chúng với việc dùng AI. Cần: một prompt review mẫu đang dùng, hoặc lịch sử một phase kèm danh sách phát hiện.",
      },
      {
        t: "Việc **phân biệt đề xuất đúng của AI với hallucination** được làm thường xuyên trong quy trình trên.",
        need: "Một ví dụ đã bác kèm lý do. Repo hiện có sẵn hai công cụ để chống lưng cho việc này: mutation testing (đề xuất nào không làm test đỏ khi phá production thì đáng ngờ) và ca benchmark **1579ms vs 1538ms** bị đánh giá là *nhỏ hơn nhiễu* rồi mới nhận — đúng thói quen cần cho gạch này.",
      },
    ],
  },

  /* ────────────────────────────────────────────────────────────── 10 ── */
  {
    id: 10,
    name: "Nghiên cứu & Đánh giá mức độ Khả thi",
    tag: "R&D",
    assess: {
      level: 3,
      verdict: "Mức 3 đạt trọn, chạm hai gạch đầu dòng Mức 4; thiếu phần *báo cáo* và *ước lượng*.",
      why: [
        "**Đạt rõ:** PoC không dừng ở PoC — preview 3D bằng Filament đã đi tới bản phát hành. Chủ động loại bỏ cách làm dễ lỗi bằng cấu trúc (gỡ `deleteXNotIn` khỏi DAO, đưa 13 file JSON ra khỏi APK).",
        "**Chạm Mức 4 — dự báo rủi ro:** thêm sẵn `media3-exoplayer-hls` vì *console chọn định dạng sau khi APK đã build*; chốt rule migration bắt buộc ngay sau khi 1.0.0 phát hành. Đây là dự báo trước khi sự cố xảy ra, đúng gạch đầu dòng cuối.",
        "**Điểm đáng giá nhất:** `tools/gen_atlas_spec.py` — khi phát hiện đo bằng tay đã sai (lấy bounding box cả mesh nên torso 108px bị đổ vào 255px atlas), giải pháp là *suy 112 rect từ hình học glTF* bằng normal hình học, và tự kiểm bằng cách tái tạo đúng từng byte. Đó là R&D thật, không phải tra cứu.",
        "**Trung thực về giới hạn** — hiếm và đáng tính: ghi thẳng rằng giữ API key ngoài repo **không mua được gì về bảo mật**, phòng thủ thật phải ở gateway.",
        "**Chặn ở Mức 4:** không có báo cáo nghiên cứu kèm bảng so sánh chính thức (các so sánh nằm rải trong README), không có đánh giá Google Policy, và **không có dữ liệu ước lượng thời gian** để đối chiếu mốc lệch ≤ 20%.",
      ],
    },
    levels: {
      3: {
        title:
          "Nghiên cứu nhanh, có kết quả rõ ràng (PoC chạy được). Chủ động cập nhật và áp dụng công nghệ mới ổn định.",
        bullets: [
          "Hoàn thành nghiên cứu đúng deadline (thường 1-2 ngày cho một tính năng/dự án mới).",
          "Ra được kết quả cụ thể: Tạo được Proof of Concept (PoC) chạy được để chứng minh tính khả thi trước team.",
          "Chủ động loại bỏ thư viện cũ dễ lỗi, đề xuất và tích hợp thành công thư viện mới có cộng đồng hỗ trợ mạnh.",
          "Ước lượng thời gian triển khai chính xác (lệch ≤ 20%) dựa trên PoC thực tế.",
        ],
      },
      4: {
        title:
          "Tốc độ R&D cực nhanh. Có tư duy sắc bén dự báo rủi ro kỹ thuật và thiết kế kiến trúc đón đầu xu hướng công nghệ.",
        bullets: [
          "Đưa ra kết quả đánh giá khả thi gần như ngay lập tức nhờ khả năng đọc tài liệu kỹ thuật và nắm bắt bản chất công nghệ xuất sắc.",
          "Báo cáo nghiên cứu đi kèm bảng so sánh chi tiết các giải pháp (Ưu/Nhược điểm, Chi phí hiệu năng, Độ an toàn với Google Policy).",
          "Là người tiên phong thử nghiệm và làm chủ công nghệ mới nhất của hệ sinh thái Android, đóng gói thành cấu trúc Base chuẩn để chia sẻ với cả team.",
          "Có khả năng dự báo các rủi ro kỹ thuật trước khi chúng xảy ra và chuẩn bị phương án dự phòng.",
        ],
      },
    },
    evidence: [
      {
        t: "**PoC chạy được, và nó nằm trong sản phẩm**: preview 3D avatar R15 dựng bằng **Filament 1.71** + `gltfio` từ file `.gltf` — `Model3DPreviewView` (699 dòng) + `Atlas3DRenderer` (290 dòng). Đây là công nghệ không phải mặc định của Android UI, và nó đã đi tới bản phát hành 1.0.1.",
        refs: [{ label: "render3d/", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/" }],
      },
      {
        t: "**So sánh giải pháp có ghi ưu/nhược ngay tại chỗ quyết định** (gạch đầu dòng Mức 4): TextureView vs SurfaceView vs GLSurfaceView — nêu rõ SurfaceView đục lỗ qua window nên luôn nằm trên, GLSurfaceView mang context + render thread riêng nên va chạm với Filament.",
        refs: [{ label: "Model3DPreviewView.kt:58-64", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/render3d/Model3DPreviewView.kt" }],
      },
      {
        t: "**Một đánh đổi được cân bằng số đo thật, không bằng cảm giác**: thứ tự *ghi rows trước, tải ảnh sau* (R2b) — đo trên máy thật **1579ms vs 1538ms (~2.7%, nhỏ hơn nhiễu)**; đổi lại tránh được Home treo loading vài phút vì 2598 ảnh trên 13 bảng.",
        refs: [{ label: "data/README.md § R2b", path: "../data/README.md" }],
      },
      {
        t: "**Phân tích chi phí một quyết định hạ tầng**: không dùng chung `Call.Factory` cho ảnh và catalogue — dùng chung nghĩa là gửi `X-API-KEY` sang bên thứ ba (`s3.piontech.site`) **~2600 lần mỗi lần cài mới**, đổi lại không được gì. Nhưng vẫn dùng chung `OkHttpClient` vì connection pool và dispatcher mới là phần đắt.",
        refs: [{ label: "data/README.md § 3", path: "../data/README.md" }],
      },
      {
        t: "**Tự viết công cụ khi cách đo thủ công đã sai**: `tools/gen_atlas_spec.py` suy **112 rect** atlas từ hình học `.gltf` — dùng *normal hình học* (cross product) vì normal shipped đã smooth qua bevel nên không threshold được, rồi lọc theo mặt phẳng ngoài cùng để loại chamfer gần vai. Trước đó số đo bằng tay là bounding box của cả mesh, khiến torso 108px bị đổ vào 255px atlas.",
        refs: [{ label: "tools/gen_atlas_spec.py", path: "../tools/gen_atlas_spec.py" }],
      },
      {
        t: "Kiểm chứng cho một file generated được thiết kế chứ không bỏ qua: chạy lại script phải sinh ra file hiện tại **đúng từng byte** — mạnh hơn bất kỳ test nào viết cho bảng đó.",
        refs: [{ label: "domain/README.md § 7", path: "../domain/README.md" }],
      },
      {
        t: "**Loại bỏ cách làm dễ lỗi bằng cấu trúc, không bằng nhắc nhở**: bỏ `deleteXNotIn(keptIds)` (SQLite giới hạn 999 biến) và **gỡ hẳn hàm khỏi DAO**; bỏ 13 file JSON offline khỏi APK, chuyển sang `src/test/resources/capture/`.",
        refs: [{ label: "data/README.md § R3", path: "../data/README.md" }],
      },
      {
        t: "**Dự báo rủi ro trước khi nó xảy ra** (gạch đầu dòng cuối Mức 4): thêm sẵn `media3-exoplayer-hls` vì *console chọn định dạng sau khi APK đã build*, nên một `.m3u8` xuất bản về sau sẽ không phát được và không có đường sửa ngoài một bản release.",
        refs: [{ label: "app/README.md § 3", path: "../app/README.md" }],
      },
      {
        t: "Rủi ro thứ hai được chốt thành rule sau khi phát hành: `1.0.0` đã ra nên có máy đang giữ `version = 1` ⇒ đổi schema là **bắt buộc** bump version + migration + commit schema JSON, cùng một commit; bỏ hẳn destructive fallback ở mọi build type.",
        refs: [{ label: "data/README.md § 3", path: "../data/README.md" }],
      },
      {
        t: "**Nêu thẳng giới hạn của chính giải pháp mình chọn** — hiếm và đáng tính: giữ API key ngoài repo **không mua được gì về bảo mật** (key vẫn trong APK, `strings` trên dex ra trong vài giây, R8 đổi tên class chứ không đổi string literal); phòng thủ thật phải đặt ở gateway (App Check, rate limit, rotation).",
        refs: [{ label: "data/README.md § 3", path: "../data/README.md" }],
      },
      {
        t: "Kỹ thuật ký APK được cân nhắc theo minSdk: bật v2+v3, tắt v1 — minSdk 28 không máy nào cần JAR signing, còn v3 mang bản ghi key-rotation nên *không phát bây giờ thì sau này không chứng minh được*.",
        refs: [{ label: "app/README.md § 3", path: "../app/README.md" }],
      },
    ],
    gaps: [
      "Không có **báo cáo nghiên cứu dạng tài liệu riêng** với bảng so sánh giải pháp — các so sánh nằm rải trong README và comment tại chỗ quyết định.",
      "Không có đánh giá **Độ an toàn với Google Policy** ở đâu trong repo.",
      "**Ước lượng thời gian triển khai (lệch ≤ 20%): không có dữ liệu.** Repo không lưu estimate nào để đối chiếu với thực tế.",
      "Không có dẫn chứng đóng gói kết quả R&D thành **cấu trúc Base chuẩn chia sẻ cho team** ngoài phạm vi dự án này.",
    ],
  },

  /* ────────────────────────────────────────────────────────────── 11 ── */
  {
    id: 11,
    name: "MVVM & Repository Pattern",
    tag: "Kiến trúc",
    assess: {
      level: 4,
      verdict: "Đạt Mức 4 — bốn gạch đầu dòng đều có dẫn chứng cụ thể, trừ phần mentor không kiểm chứng được.",
      why: [
        "**Gạch 1 (Base ViewModel + UI State pattern + Error Handling thống nhất):** đạt trọn và là phần mạnh nhất. `BaseViewModel<State, Event>` cho 36 ViewModel; ba mặt Loading/Content/NetworkError gom về `syncFace`/`worstFace` **thay 11 bản sao**; `catchAsState` bắt buộc **27/27** và được cưỡng chế bằng rule đọc text file.",
        "**Gạch 2 (Shared ViewModel):** `viewModelOwner() = requireParentFragment()` cho các trang ViewPager. **Gạch 3 (SavedStateHandle qua process death):** `EditorPersistence`.",
        "**Gạch 4 (coding convention + review architecture):** README có bảng Đúng/Sai cho từng thao tác, và convention được cưỡng chế bằng Konsist chứ không bằng review. Chỉ phần *mentor team* là không kiểm chứng được từ mã nguồn.",
        "**Blemish đã tự ghi nhận:** `EditorClothesViewModel` còn **777 dòng, 9 tham số**, 6 hàm `observe*` cố ý chưa tách. Tôi không hạ mức vì việc này: nó là nợ đã được nêu tên, đo, và có phương án (viết lại reactive bằng `flatMapLatest`) — khác hẳn với việc không nhận ra.",
        "**Mức 3 thì vượt xa:** 30/30 ViewModel có hành vi đều đã có test, và ViewModel không biết nguồn dữ liệu là **lỗi build** chứ không phải quy ước.",
      ],
    },
    levels: {
      3: {
        title:
          "Áp dụng đúng MVVM và Repository pattern. Dữ liệu chạy một chiều rõ ràng; View, ViewModel, Repository có trách nhiệm tách biệt hoàn toàn.",
        bullets: [
          "View chỉ làm 2 việc: observe StateFlow/LiveData và gửi Event lên ViewModel — không chứa logic nghiệp vụ.",
          "ViewModel chỉ điều phối luồng và chuẩn bị UI State, không biết dữ liệu đến từ network hay database.",
          "Repository đóng vai trò Single Source of Truth: quyết định lấy data từ cache hay gọi API, merge nguồn local và remote.",
          "Dữ liệu luôn chạy một chiều (Unidirectional Data Flow): UI Event -> ViewModel -> State -> UI render.",
        ],
      },
      4: {
        title:
          "Thiết kế được hệ thống MVVM chuẩn hóa cho toàn dự án. Giải quyết được các case phức tạp mà team thường bế tắc.",
        bullets: [
          "Thiết kế Base ViewModel, UI State pattern và Error Handling strategy thống nhất toàn dự án.",
          "Xử lý tốt Shared ViewModel giữa nhiều Fragment, ViewModel-to-ViewModel communication qua Repository.",
          "Biết khi nào dùng SavedStateHandle để giữ state qua process death.",
          "Định nghĩa được coding convention, review architecture và mentor team về MVVM.",
        ],
      },
    },
    evidence: [
      {
        t: "**Base ViewModel thống nhất toàn dự án** (gạch đầu dòng 1 của Mức 4): `BaseViewModel<State, Event>` — `uiState: StateFlow` (Mutable để `private`), `uiEvent: Flow` one-shot qua Channel, `setState { copy(...) }`, `setEvent(...)`, `launchSafe(onError) { }`. **36 file `*ViewModel.kt`** đều đi qua nó.",
        refs: [{ label: "BaseViewModel.kt", path: "../app/src/main/java/co/rbxclothesmaker/util/base/BaseViewModel.kt" }],
      },
      {
        t: "**View chỉ observe + gửi event** — được viết thành quy ước bắt buộc kèm bảng Đúng/Sai cho từng thao tác (navigate, click, coroutine, dialog, giải phóng view). `collectFlowOnView(viewLifecycleOwner)` xuất hiện **149 chỗ**.",
        refs: [{ label: "app/README.md § 4", path: "../app/README.md" }],
      },
      {
        t: "**ViewModel không biết data từ đâu tới, và điều đó được cưỡng chế**: rule Konsist cấm `presentation` import `co.rbxclothesmaker.data.`, cấm `androidx.room`/`retrofit2`/`okhttp3`/`com.google.gson`. Ngoại lệ duy nhất được gọi thẳng tên trong rule (`EditorClothesViewModel` dùng Gson để restore sau process-death).",
        refs: [{ label: "PresentationLayerTest.kt", path: "../app/src/test/java/co/rbxclothesmaker/architecture/PresentationLayerTest.kt" }],
      },
      {
        t: "**Repository là SSOT thật, đo được**: Room là nguồn sự thật; `remoteDataSource.` **chỉ xuất hiện bên trong hàm `sync*`** trên cả **14 `*RepositoryImpl`**. UI không bao giờ đọc thẳng remote.",
        refs: [{ label: "README.md § Trạng thái kiến trúc", path: "../README.md" }],
      },
      {
        t: "Repository quyết định cache-hay-gọi-API có chiến lược rõ: `writeThenCache` hỏi `cachedPaths()` một lượt trước, nên lần mở thường (ảnh đã có trên đĩa) **ghi đúng một lượt** và không gọi `resolveAll()` lần nào; hai lượt chỉ xảy ra ở lần chạy có bảng rỗng.",
        refs: [{ label: "WriteThenCache.kt", path: "../data/src/main/java/co/rbxclothesmaker/data/repository/WriteThenCache.kt" }],
      },
      {
        t: "**Error Handling strategy thống nhất** (gạch đầu dòng 1 của Mức 4): mọi `stateIn` phải kèm `catchAsState(fallback)` — **27/27**, cưỡng chế bằng rule đọc text file; fallback không bao giờ là `Loading`, phải là nhánh có đường thoát cho user.",
        refs: [{ label: "FlowExtensions.kt", path: "../app/src/main/java/co/rbxclothesmaker/util/FlowExtensions.kt" }],
      },
      {
        t: "**UI State pattern thống nhất**: ba mặt Loading/Content/NetworkError gom về `syncFace(hasContent, isOnline, syncStatus)` + `worstFace(a, b)` — **thay 11 bản sao** của cùng một quyết định. Kèm bẫy đã ghi: **đừng suy *mất mạng* từ trạng thái worker**, vì worker có network constraint khi offline nằm `ENQUEUED` chứ không bao giờ `FAILED`.",
        refs: [{ label: "DataFace.kt", path: "../app/src/main/java/co/rbxclothesmaker/util/base/sync/DataFace.kt" }],
      },
      {
        t: "**SavedStateHandle qua process death** (gạch đầu dòng 3 của Mức 4): `EditorPersistence` tách khỏi `EditorClothesViewModel`, serialize design vào `SavedStateHandle` — và đây là ngoại lệ Gson duy nhất được rule gọi tên.",
        refs: [{ label: "EditorPersistence.kt", path: "../app/src/main/java/co/rbxclothesmaker/presentation/main/clothes/editor/EditorPersistence.kt" }],
      },
      {
        t: "**Shared ViewModel giữa nhiều Fragment**: các trang ViewPager chia ViewModel dùng chung qua `viewModelOwner() = requireParentFragment()`.",
        refs: [{ label: "BaseFragment.kt", path: "../app/src/main/java/co/rbxclothesmaker/util/base/BaseFragment.kt" }],
      },
      {
        t: "**30/30 ViewModel có hành vi đều đã có test** (5 cái còn lại là vỏ rỗng 5–9 dòng, không có gì để test). Hạ tầng test dùng chung: `MainDispatcherRule`, `Fakes.kt` (5 fake repository, mỗi cái là `MutableStateFlow` sau interface nên đẩy được emission thứ hai), `Bundles.kt` dựng bundle use case **thật** trên fake repository — không stub use case.",
        refs: [{ label: "app/src/test/…/testing/", path: "../app/src/test/java/co/rbxclothesmaker/testing/" }],
      },
      {
        t: "Nghiệp vụ bị framework giam được gỡ ra để test: `DesignHistory` (undo/redo có trần, 12 test) và `GarmentFillSync` (7 test) rời khỏi `EditorClothesViewModel`.",
        refs: [{ label: "GarmentFillSync.kt", path: "../app/src/main/java/co/rbxclothesmaker/presentation/utils/canvas/GarmentFillSync.kt" }],
      },
    ],
    gaps: [
      "**`EditorClothesViewModel` còn 777 dòng, 9 tham số** (đã giảm từ 848/10). Đây là chỗ MVVM chưa sạch nhất của dự án, và repo tự ghi nhận điều đó.",
      "**6 hàm `observe*` cố ý chưa tách** — chúng đều ghi vào `uiState` của chính VM, nên lớp mới sẽ phải giữ ngược con trỏ về VM hoặc nhận 5 lambda. Làm đúng là viết lại reactive (`flatMapLatest` trên id đang chọn), tức đổi hành vi.",
      "ViewModel-to-ViewModel communication qua Repository: không có ca nào rõ ràng trong repo.",
      "`LiveData`: không dùng (toàn bộ là StateFlow) — nếu tiêu chí đòi cả hai thì chỉ có một nửa.",
      "Mentor team về MVVM: không kiểm chứng được từ mã nguồn.",
    ],
  },

  /* ────────────────────────────────────────────────────────────── 12 ── */
  {
    id: 12,
    name: "Clean Architecture & Phân tầng",
    tag: "Kiến trúc",
    assess: {
      level: 4,
      verdict: "Đạt Mức 4 — cả năm gạch đầu dòng đều có dẫn chứng, và ranh giới do build cưỡng chế chứ không do quy ước.",
      why: [
        "**Cả năm gạch đều đạt:** Presentation chỉ gọi UseCase; Domain có 28 model Kotlin thuần không annotation + 82 file use case; Data trả domain model; mapping ba tầng rõ (16 Response · 17 Entity · 14 RepositoryImpl); Repository interface ở Domain, impl ở Data.",
        "**Điểm tách biệt mức 4 khỏi mức thấp hơn:** rule không phải là chữ. `:domain` không thấy `:data` là **classpath Gradle**; biên `:data` là **lỗi compile** (146 khai báo `internal`); 13 rule Konsist bịt nốt phần Gradle không chặn được (`presentation` với xuống `:data`). Whitelist Android ở `:domain` đúng 2 import và **đỏ ngay khi có cái thứ ba**.",
        "**Dấu hiệu trưởng thành:** nghiệp vụ nằm sai tầng đã được nhận ra và kéo về — mọi bảng toạ độ 2D/3D về `:domain` trên `CellRect`, 4 file 0 import android, chỉ vì *toạ độ quyết định tap sửa được gì* nên nó là nghiệp vụ chứ không phải chuyện framework.",
        "**Bài học được rút thành câu dùng lại được:** *một `Context` trong constructor lan xa hơn một vi phạm tầng* — compiler không cản, không rule Konsist nào bắt, chỉ *test này phải chạy Robolectric* mới bắt được.",
        "**Nợ đã tự khai:** 9 use case canvas/export vẫn ở `presentation` (fix có chủ đích cho vòng lặp `domain → presentation`), `:domain` vẫn là `android.library`. Đều là đánh đổi có tên và có lý do, không phải chỗ chưa biết.",
      ],
    },
    levels: {
      3: {
        title:
          "Biết tách Repository nhưng Repository đang làm quá nhiều việc; chưa biết đến tầng Domain và UseCase.",
        isNegative: true,
        bullets: [
          "Tách được lớp Repository để gom logic lấy data, không còn gọi API thẳng từ ViewModel.",
          "Nhưng Repository vừa gọi API, vừa map data, vừa chứa business logic — vi phạm Single Responsibility.",
          "Chưa định nghĩa interface/abstraction giữa các tầng nên không thể mock để viết unit test.",
          "ViewModel vẫn biết quá nhiều về nguồn dữ liệu (network vs. cache).",
        ],
      },
      4: {
        title:
          "Tách rõ 3 tầng với trách nhiệm đúng. Dependency chạy một chiều từ Presentation → Domain → Data, không bao giờ ngược lại.",
        bullets: [
          "Presentation: ViewModel + UI, chỉ gọi UseCase và map kết quả sang UiModel để render.",
          "Domain: UseCase chứa business logic thuần túy, Entity là model trung lập không phụ thuộc framework.",
          "Data: Repository impl + DataSource (Remote/Local), chỉ trả về Entity cho tầng Domain.",
          "Data mapping rõ ràng: DTO (Data) ↔ Entity (Domain) ↔ UiModel (Presentation).",
          "Repository interface định nghĩa ở Domain, implement ở Data — đúng nguyên tắc Dependency Inversion.",
        ],
      },
    },
    note:
      "Lưu ý: ở tiêu chí này Mức 3 mô tả một trạng thái CHƯA đạt (Repository ôm quá nhiều việc, chưa có Domain/UseCase). Dẫn chứng dưới đây đối chiếu với Mức 4.",
    evidence: [
      {
        t: "**4 module Gradle, và ranh giới là classpath chứ không phải quy ước**: `:app` · `:domain` · `:data` · `:core`. `:domain` không thấy `:data`/`:app` — đây là thứ compiler cưỡng chế, không phải review.",
        refs: [{ label: "settings.gradle.kts", path: "../settings.gradle.kts" }],
      },
      {
        t: "**Tầng Domain đầy đủ, không phải hình thức**: **28 model** Kotlin thuần (rule D3: **không annotation**), **18 port** (14 `*Repository` + 4 port hạ tầng `BitmapLoader`/`GalleryImageSaver`/`StagedImageStore`/`ImageSizeReader`), **82 file use case** (69 use case đơn trong 16 thư mục feature + 13 bundle).",
        refs: [{ label: "domain/", path: "../domain/src/main/java/co/rbxclothesmaker/domain/" }],
      },
      {
        t: "**Dependency Inversion đúng sách**: port khai ở `:domain`, implement ở `:data`, nối lại ở `:app`. `:data` **không export class impl nào** — bề mặt public đúng 4 thứ, và cả `app/src/main` chỉ có **2 import** từ `:data` (`dataModule` và `Catalogue`).",
        refs: [{ label: "data/README.md § 4", path: "../data/README.md" }],
      },
      {
        t: "**Ranh giới `:data` là lỗi compile, không phải dòng chữ**: **146 khai báo top-level `internal`**. Entity/Response/DAO/`*RepositoryImpl` không rời được module; rule R9 chặn cả khai báo `public` mới chưa ai import.",
        refs: [{ label: "DataLayerTest.kt", path: "../data/src/test/java/co/rbxclothesmaker/architecture/DataLayerTest.kt" }],
      },
      {
        t: "**Mapping ba tầng rõ ràng, đúng gạch đầu dòng 4**: `Response` (DTO, `@SerializedName`) → `Entity` (`@Entity`) → domain model (Kotlin thuần) → UiState. Repo có **16 Response · 17 Entity · 17 DAO · 14 RepositoryImpl**, mapper đánh dấu `internal`.",
        refs: [{ label: "data/mapper/", path: "../data/src/main/java/co/rbxclothesmaker/data/mapper/" }],
      },
      {
        t: "**13 rule Konsist trên 3 tầng** — nửa còn thiếu của Dependency Rule, vì Gradle chặn được `:domain` thấy `presentation` nhưng không chặn được `presentation` với xuống `:data`: `DomainLayerTest` 4 · `DataLayerTest` 4 · `PresentationLayerTest` 5.",
        refs: [{ label: "README.md § Kiểm soát kiến trúc", path: "../README.md" }],
      },
      {
        t: "**Whitelist không tự lớn lên được**: `:domain` chỉ được import **đúng 2** kiểu Android (`Bitmap`, `PagingData`) — rule thứ tư **đỏ ngay khi có cái thứ ba**. Chi tiết đáng chú ý: dấu chấm cuối prefix là load-bearing, thiếu nó thì `co.rbxclothesmaker.data` bắt luôn `co.rbxclothesmaker.databinding` mà mọi Fragment đều import.",
        refs: [{ label: "DomainLayerTest.kt", path: "../domain/src/test/java/co/rbxclothesmaker/architecture/DomainLayerTest.kt" }],
      },
      {
        t: "**Nghiệp vụ nằm sai tầng đã được kéo về đúng chỗ**: mọi bảng toạ độ (sheet 2D `RobloxSheetSpec`, atlas 3D `RobloxModelFaces` 112 rect, `RobloxAtlasSpec`, `RobloxMeshRegionSpec`, `FaceDirection`) về `:domain` trên `CellRect` — cả 4 file **0 import android**. Lý do: *toạ độ quyết định tap sửa được gì và export dẹt ra cái gì* — nghiệp vụ cốt lõi, nằm sai tầng suốt chỉ vì rect là kiểu framework.",
        refs: [{ label: "domain/README.md § D10", path: "../domain/README.md" }],
      },
      {
        t: "**Platform dependency của ViewModel đều sau interface** (DIP ở tầng presentation): `NetworkMonitor`, `RemoteConfigSource`, `SyncStatusProvider`, `FirebaseAnalyticsLogger`. Lý do đo được: đúng hai class platform từng chặn **14 ViewModel** không test được từ JVM.",
        refs: [{ label: "app/README.md § 2", path: "../app/README.md" }],
      },
      {
        t: "**SRP/OCP ở `:data` có số đo**: `CatalogueSyncWorker` + `enum Catalogue` thay **10 bản sao**; `syncTypedTable` thay 3. `enum Catalogue` là danh sách duy nhất khai unique work name + image namespace + worker class, ba nơi đọc nó chứ không giữ bản sao — `CatalogueListTest` + `SyncWorkTest` đỏ khi lệch.",
        refs: [{ label: "Catalogue.kt", path: "../data/src/main/java/co/rbxclothesmaker/data/worker/Catalogue.kt" }],
      },
      {
        t: "**Bài học kiến trúc được rút và ghi lại**: *một `Context` trong constructor lan xa hơn một vi phạm tầng* — trình biên dịch không cản nó và không rule Konsist nào bắt được; chỉ có *test này phải chạy Robolectric* mới bắt được. Sau khi `StageFramedExportUseCase` bỏ `Context` sau cổng `ExportFrameAssets`, `EditorClothesViewModelTest` bỏ được Robolectric.",
        refs: [{ label: "README.md § SOLID", path: "../README.md" }],
      },
      {
        t: "Test theo tầng chạy được độc lập, **0 `mockk`** — mọi ranh giới là `interface` nên test double viết tay: `./gradlew :domain:testDebugUnitTest` · `:data:` · `:app:`.",
        refs: [{ label: "README.md § Bắt đầu", path: "../README.md" }],
      },
    ],
    gaps: [
      "**9 use case canvas/export vẫn ở `presentation/utils/canvas/usecase/`**, không ở `:domain`. Repo ghi rõ đây là *fix có chủ đích* cho vòng lặp `domain → presentation` (rule D9), kéo ngược xuống là tái tạo bug đã sửa — nhưng xét theo tiêu chí thì đây vẫn là use case nằm ngoài Domain.",
      "**`:domain` vẫn là `android.library` chứ chưa phải `java-library`** — nên compiler *không* tự chặn kiểu Android lọt vào; hàng rào thay thế là test Konsist.",
      "Chưa có `1.json` nên `Migration1To2Test.V1_SCHEMA` vẫn là DDL **chép tay** từ commit `453ee20` thay vì `MigrationTestHelper` đọc schema thật.",
      "`Atlas3DRendererTest` vẫn phải chạy Robolectric — và đúng như vậy, vì nó so pixel thật; nhưng nghĩa là phần đó chưa tách được khỏi framework.",
      "Module chia theo **tầng**, chưa chia theo **feature** — chưa có ca feature module để nói về ranh giới trong một tầng.",
    ],
  },

  /* ────────────────────────────────────────────────────────────── 13 ── */
  {
    id: 13,
    name: "Dependency Injection với Hilt - Koin",
    tag: "DI",
    assess: {
      level: 3,
      verdict: "Mức 3 đạt trọn theo *ý* của từng gạch đầu dòng; Mức 4 đạt một nửa — nửa còn lại là Hilt nên không áp được.",
      why: [
        "**Đạt Mức 3 (quy đổi Hilt → Koin):** chọn đúng scope (`factoryOf` 86 cho use case không giữ state, `single` 62 cho DB/repo, `viewModelOf` 34, `workerOf` 10); bind interface→impl 30 chỗ; tách module theo tầng; qualifier qua `named()` 19 chỗ với `Dispatchers.IO` bind **đúng một nơi**; fake thay dependency thật khi test (**0 `mockk`**).",
        "**Chạm Mức 4 — DI đa module:** `:data` chỉ phơi 4 thứ ra ngoài và cả `app/src/main` chỉ có **2 import** từ nó. Đó chính là *expose dependency mà không lộ implementation detail*, và nó đo được chứ không phải tuyên bố.",
        "**Dấu hiệu hiểu sâu công cụ:** biết `Module.verify()` **không nhìn được vào lambda**, nên ưu tiên `singleOf(::Impl) bind Port::class` và để `DataModuleTest` dựng graph thật phủ phần còn lại. Whitelist `extraTypes` có lý do từng cái.",
        "**Chặn ở Mức 4:** multi-binding 0, custom component 0, custom scope 0; không có scope trung gian theo Activity/ViewModel; module chia theo tầng chứ chưa theo feature.",
        "**Cần nói thẳng:** rubric viết cho Hilt, dự án dùng **Koin**. Toàn bộ phần Hilt component hierarchy, generated code, `@TestInstallIn`, `@Binds`, lỗi compile-time của Hilt **không kiểm chứng được từ repo này** — không phải là thiếu, mà là không áp dụng.",
      ],
    },
    levels: {
      3: {
        title:
          "Cấu hình Hilt đầy đủ và đúng chuẩn. Phân biệt và chọn đúng Scope; cấu trúc Module rõ ràng theo từng tầng kiến trúc.",
        bullets: [
          "Phân biệt và dùng đúng Scope: @Singleton (toàn app), @ActivityRetainedScoped (theo ViewModel), @ViewModelScoped, @ActivityScoped.",
          "Dùng @Binds để bind interface → implementation đúng chuẩn Clean Architecture.",
          "Tách Module theo chức năng: NetworkModule, DatabaseModule, RepositoryModule, UseCaseModule.",
          "Biết dùng @TestInstallIn và fake module để thay thế dependency thực bằng Mock khi viết unit test.",
          "Xử lý được @Qualifier khi có nhiều implementation của cùng một interface.",
        ],
      },
      4: {
        title:
          "Hiểu sâu cơ chế nội tại của Hilt. Xử lý được các case phức tạp và thiết kế DI chuẩn cho môi trường đa module.",
        bullets: [
          "Hiểu Hilt component hierarchy (SingletonComponent → ActivityRetainedComponent → ViewModelComponent...) và cách generated code hoạt động.",
          "Xử lý được các case nâng cao: multi-binding (Set/Map Multibinding), custom component, custom scope cho feature module.",
          "Thiết kế cấu trúc DI cho multi-module project: mỗi feature module expose dependency đúng cách mà không lộ implementation detail.",
          "Debug được lỗi compile-time của Hilt (missing binding, component mismatch) và giải thích rõ nguyên nhân cho team.",
        ],
      },
    },
    note:
      "Lưu ý: dự án dùng **Koin 4.1**, không dùng Hilt. Dẫn chứng dưới đây đối chiếu theo *ý* của từng gạch đầu dòng (scope, bind interface, tách module, qualifier, verify) — phần nào chỉ đúng với Hilt thì ghi ở mục khoảng trống.",
    evidence: [
      {
        t: "**DI đa module đã chạy thật** (gạch đầu dòng 3 của Mức 4): 5 Koin module gộp ở `:app` — `domainModule` (từ `:domain`), `dataModule` (từ `:data`), `presentationModule`, `coreModule`, `platformModule`. Mỗi module do đúng tầng sở hữu nó khai báo.",
        refs: [{ label: "di/AppModule.kt", path: "../app/src/main/java/co/rbxclothesmaker/di/AppModule.kt" }],
      },
      {
        t: "**Mỗi feature module expose dependency mà không lộ implementation detail** — đo được: `:data` chỉ phơi 4 thứ (`dataModule`, `Catalogue`, 10 `*SyncWorker`, lớp cha `CatalogueSyncWorker`); `app/src/main` chỉ có **2 import** từ `:data`. Không Entity, không Response, không `*RepositoryImpl`.",
        refs: [{ label: "data/README.md § 4", path: "../data/README.md" }],
      },
      {
        t: "**Tách module theo chức năng** đúng như tiêu chí: `networkModule` gộp vào `dataModule` bằng `includes(networkModule)`; database/repository/worker khai trong `dataModule`; use case trong `domainModule`; ViewModel trong `presentationModule`.",
        refs: [{ label: "DataModule.kt", path: "../data/src/main/java/co/rbxclothesmaker/data/DataModule.kt" }],
      },
      {
        t: "**Chọn đúng scope cho từng loại** (tương đương gạch đầu dòng 1): `single`/`singleOf` **62 chỗ** (DB, DAO, repository, port hạ tầng), `factoryOf` **86 chỗ** (use case — không giữ state nên không cần single), `viewModelOf` **34 chỗ**, `workerOf` **10 chỗ**.",
        refs: [{ label: "DomainModule.kt", path: "../domain/src/main/java/co/rbxclothesmaker/domain/DomainModule.kt" }],
      },
      {
        t: "**Bind interface → implementation** (tương đương `@Binds`): `singleOf(::Impl) bind Port::class` — **30 chỗ** dùng `bind`. Port khai ở `:domain`, impl ở `:data`, đúng chuẩn Clean Architecture.",
        refs: [{ label: "DataModule.kt", path: "../data/src/main/java/co/rbxclothesmaker/data/DataModule.kt" }],
      },
      {
        t: "**Qualifier khi có nhiều implementation / nhiều instance cùng kiểu** (tương đương `@Qualifier`): `named(...)` **19 chỗ**. `Dispatchers.IO` bind **một nơi duy nhất** dưới `named(AppConst.IO_DISPATCHER)`; **8 `ImageCache`** phân biệt bằng `named(namespace)` và **sinh từ `Catalogue.entries`** chứ không liệt kê tay.",
        refs: [{ label: "core/AppConst.kt", path: "../core/src/main/java/co/rbxclothesmaker/core/AppConst.kt" }],
      },
      {
        t: "Có lý do kỹ thuật cho từng namespace: `prune()` xoá mọi file *không* nằm trong danh sách giữ lại, nên dùng chung một `ImageCache` sẽ để sync bảng này xoá ảnh của bảng kia (rule R5). `CatalogueListTest` chặn trùng namespace.",
        refs: [{ label: "data/README.md § R5", path: "../data/README.md" }],
      },
      {
        t: "**Kiểm tra đồ thị DI bằng test — hai lớp** (tương đương *debug lỗi missing binding*): `KoinModuleVerificationTest` chạy `Module.verify()` duyệt **tĩnh** toàn graph mà không instantiate Firebase/Filament/Room; `DataModuleTest` dựng graph **thật** và resolve mọi port `:domain` khai.",
        refs: [{ label: "KoinModuleVerificationTest.kt", path: "../app/src/test/java/co/rbxclothesmaker/di/KoinModuleVerificationTest.kt" }],
      },
      {
        t: "**Hiểu giới hạn của chính công cụ verify** — thứ chỉ có khi đã đụng vào: `Module.verify()` **không nhìn được vào lambda**, nên nơi nào phải dùng lambda (vì cần `get(named(…))`) thì `DataModuleTest` mới là thứ phủ. Vì vậy DataModule ưu tiên `singleOf(::Impl) bind Port::class` và chỉ dùng lambda khi bắt buộc.",
        refs: [{ label: "data/README.md § 6", path: "../data/README.md" }],
      },
      {
        t: "**`extraTypes` được whitelist có lý do từng cái**: `Context`/`Application` (do `androidContext()` cấp), `WorkerParameters` (WorkManager cấp lúc runtime), `SavedStateHandle` (Koin ViewModel cấp), và `EditorPersistence` — cái cuối kèm đánh đổi ghi rõ: nó nằm trong block `viewModel { }` nên definition liệt kê từng tham số, khiến thiếu dependency là **lỗi compile** — mạnh hơn `verify()`.",
        refs: [{ label: "README.md § DI & testability", path: "../README.md" }],
      },
      {
        t: "**Fake thay dependency thật khi test** (tương đương ý của `@TestInstallIn`): **0 `mockk`** trong toàn repo — mọi ranh giới là `interface` nên test double viết tay; `Fakes.kt` có 5 fake repository, mỗi cái là `MutableStateFlow` sau interface nên test đẩy được emission thứ hai.",
        refs: [{ label: "testing/Fakes.kt", path: "../app/src/test/java/co/rbxclothesmaker/testing/Fakes.kt" }],
      },
      {
        t: "**Xử lý ca vòng đời hạ tầng của DI**: dùng `WorkerFactory` của Koin (`workManagerFactory()`) nên phải gỡ initializer mặc định khỏi `InitializationProvider` (`tools:node=\"remove\"`), nếu không WorkManager khởi tạo **hai lần** và crash. Thêm: `GlobalApp` return sớm khi `getProcessName() != packageName` để Firebase/Koin chỉ khởi tạo ở tiến trình mặc định (thư viện Recovery chạy tiến trình `:recover`).",
        refs: [{ label: "app/README.md § 2", path: "../app/README.md" }],
      },
      {
        t: "**Lý do kiến trúc cho `platformModule`** — đúng tinh thần DIP: một ViewModel gọi tên class platform cụ thể là ViewModel không chạm tới được từ test JVM, vì class đó đọc `Context` (hoặc singleton process-wide của Firebase) *trước khi constructor trả về*. `RemoteConfigSource` cố tình **không** phơi `fetch`/`activate` để một màn hình không tự kích round trip.",
        refs: [{ label: "di/PlatformModule.kt", path: "../app/src/main/java/co/rbxclothesmaker/di/PlatformModule.kt" }],
      },
    ],
    gaps: [
      "**Dự án không dùng Hilt.** Nên các mục đặc thù Hilt không có dẫn chứng: `@Singleton`/`@ActivityRetainedScoped`/`@ViewModelScoped`/`@ActivityScoped`, `@Binds`, `@TestInstallIn`, `@Qualifier`, Hilt component hierarchy, generated code, lỗi compile-time của Hilt.",
      "**Scope theo Activity/ViewModel: không có.** Koin trong dự án chỉ dùng `single` / `factory` / `viewModel` / `worker` — không có scoped component trung gian.",
      "**Multi-binding (Set/Map), custom component, custom scope: không có.** Chỗ gần nhất là sinh 8 `ImageCache` từ `Catalogue.entries`, nhưng đó là vòng lặp khai báo chứ không phải multi-binding.",
      "Module chia theo **tầng**, chưa theo **feature** — nên chưa có ca *feature module expose dependency* theo đúng nghĩa của gạch đầu dòng 3 Mức 4.",
    ],
  },
];

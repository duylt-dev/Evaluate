/* Render trang + lưu phần tự đánh giá vào localStorage (chỉ nằm trên máy bạn). */

const STORE = "rbx-danhgia-v1";

const load = () => {
  try { return JSON.parse(localStorage.getItem(STORE)) || {}; }
  catch { return {}; }
};
const save = (s) => {
  try { localStorage.setItem(STORE, JSON.stringify(s)); } catch { /* chế độ riêng tư */ }
};

let state = load();

/*
 * Lần đầu mở (hoặc sau khi Đặt lại), ô "Tự đánh giá" được điền sẵn bằng mức
 * chấm theo dẫn chứng. Đây là đề xuất, không phải chốt — sửa là ghi đè ngay,
 * và lựa chọn đã có của người dùng không bao giờ bị seed đè lên.
 */
function seed() {
  CRITERIA.forEach((c) => {
    if (c.assess.level && !state[c.id]) state[c.id] = { level: String(c.assess.level) };
  });
  save(state);
}

/* ── text nhỏ: escape HTML trước, rồi `code`, **đậm**, *nghiêng* ─────── */
const esc = (s) => s
  .replace(/&/g, "&amp;")
  .replace(/</g, "&lt;")
  .replace(/>/g, "&gt;");

/*
 * Code span được cất ra chỗ khác TRƯỚC khi xử lý đậm/nghiêng, rồi trả lại sau.
 * Không làm vậy thì một dấu sao nằm trong code (`sync*`, `*RepositoryImpl`)
 * sẽ cắt nhầm cặp ** và cả câu hiện ra nguyên dấu sao.
 * Sentinel lấy trong vùng Private Use, không bao giờ có trong text thật.
 */
const SENT = "";

const fmt = (s) => {
  const codes = [];
  let t = esc(s).replace(/`([^`]+)`/g, (_, c) => SENT + (codes.push(c) - 1) + SENT);

  t = t
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(^|[^*])\*([^*\n]+)\*/g, "$1<em>$2</em>");

  return t.replace(
    new RegExp(SENT + "(\\d+)" + SENT, "g"),
    (_, i) => "<code>" + codes[i] + "</code>"
  );
};

const el = (html) => {
  const t = document.createElement("template");
  t.innerHTML = html.trim();
  return t.content.firstElementChild;
};

/* ── Hero ───────────────────────────────────────────────────────────── */
function renderHero() {
  document.getElementById("meta").innerHTML =
    `Package <b>${esc(PROJECT.pkg)}</b> · phiên bản <b>${esc(PROJECT.version)}</b> · ` +
    `nhánh <b>${esc(PROJECT.branch)}</b> · giai đoạn <b>${esc(PROJECT.period)}</b>`;

  document.getElementById("stats").innerHTML = PROJECT.stats.map((s) => `
    <div class="stat">
      <b>${esc(s.n)}</b>
      <span>${esc(s.l)}</span>
      <em>${esc(s.s)}</em>
    </div>`).join("");
}

/* ── Sidebar ────────────────────────────────────────────────────────── */
function renderSide() {
  document.getElementById("nav").innerHTML = CRITERIA.map((c) => `
    <a href="#c${c.id}" data-id="${c.id}" class="${c.thin ? "thin" : ""}">
      <i>${c.id}</i>
      <span>${esc(c.name)}${c.thin ? " <em>·</em>" : ""}</span>
    </a>`).join("");
}

/* ── Bảng tổng quan ─────────────────────────────────────────────────── */
function renderTable() {
  document.getElementById("tbody").innerHTML = CRITERIA.map((c) => {
    const lv = state[c.id]?.level;
    const a = c.assess.level;
    return `
      <tr data-id="${c.id}">
        <td class="num">${c.id}</td>
        <td class="nm"><a href="#c${c.id}">${esc(c.name)}</a></td>
        <td class="ct">${c.evidence.length}</td>
        <td class="ct">${c.gaps.length}</td>
        <td class="lvl">${
          a ? `<span class="badge lv${a}">Mức ${a}</span>`
            : `<span class="badge na">chưa chấm được</span>`
        }</td>
        <td class="self">${
          lv ? `<span class="val">Mức ${esc(lv)}</span>` : `<span class="empty">—</span>`
        }</td>
      </tr>`;
  }).join("");
}

/* ── Thẻ tiêu chí ───────────────────────────────────────────────────── */
function levelBlock(n, lv) {
  return `
    <div class="lv">
      <div class="lv-t ${lv.isNegative ? "neg" : ""}">Mức ${n}${lv.isNegative ? " · mô tả trạng thái chưa đạt" : ""}</div>
      <p>${fmt(lv.title)}</p>
      <ul>${lv.bullets.map((b) => `<li>${fmt(b)}</li>`).join("")}</ul>
    </div>`;
}

function card(c) {
  const evidence = c.evidence.length
    ? `<ul class="ev">${c.evidence.map((e) => `
        <li>${fmt(e.t)}${
          e.refs && e.refs.length
            ? `<div class="refs">${e.refs.map((r) =>
                `<a href="${r.path}" title="${esc(r.path)}">${esc(r.label)}</a>`).join("")}</div>`
            : ""
        }</li>`).join("")}</ul>`
    : `<div class="empty-msg">Không tìm thấy dẫn chứng nào trong repo.</div>`;

  const ext = c.extEvidence && c.extEvidence.length
    ? `<section class="blk">
          <div class="blk-h">Dẫn chứng ở project khác <span class="n">${c.extEvidence.length}</span></div>
          <div class="ext-note">Kiểm chứng trực tiếp trên máy, <strong>ngoài repo RBX Clothes Maker</strong>.
            Mỗi mục ghi rõ project và tình trạng sở hữu — đường dẫn là tuyệt đối nên không bấm được từ trang này.</div>
          <ul class="ext">${c.extEvidence.map((e) => `
            <li><div class="ext-p">${esc(e.proj)}</div><div class="ext-t">${fmt(e.t)}</div>${
              e.where ? `<div class="ext-w">${esc(e.where)}</div>` : ""
            }</li>`).join("")}</ul>
        </section>`
    : "";

  const claims = c.claims && c.claims.length
    ? `<section class="blk">
          <div class="blk-h">Tự khai · ngoài phạm vi repo <span class="n">${c.claims.length}</span></div>
          <div class="claim-note">Do người được đánh giá khai, <strong>chưa kiểm chứng được từ repo này</strong>.
            Mỗi mục ghi kèm thứ cần nộp để nó thành dẫn chứng.</div>
          <ul class="claims">${c.claims.map((k) => `
            <li><div class="claim-t">${fmt(k.t)}</div>
                <div class="claim-need"><span>Cần nộp</span>${fmt(k.need)}</div></li>`).join("")}</ul>
        </section>`
    : "";

  return el(`
    <article class="card" id="c${c.id}" data-id="${c.id}">
      <header class="card-h">
        <div class="card-n">${c.id}</div>
        <div class="card-t">
          <h3>${esc(c.name)}</h3>
          <div class="tag">${esc(c.tag)}</div>
        </div>
        <span class="pill ${c.thin ? "thin" : "full"}">${
          c.thin ? "Ít dẫn chứng trong repo" : c.evidence.length + " dẫn chứng"
        }</span>
      </header>

      <div class="card-b">
        ${c.note ? `<div class="note">${fmt(c.note)}</div>` : ""}

        <section class="blk">
          <div class="blk-h">Tiêu chí <span class="n">danh_gia.md</span></div>
          <div class="levels">
            ${levelBlock(3, c.levels[3])}
            ${levelBlock(4, c.levels[4])}
          </div>
        </section>

        <section class="blk">
          <div class="blk-h">Dẫn chứng trong project <span class="n">${c.evidence.length}</span></div>
          ${evidence}
        </section>

        <section class="blk">
          <div class="blk-h">Chưa có dẫn chứng <span class="n">${c.gaps.length}</span></div>
          <ul class="gaps">${c.gaps.map((g) => `<li>${fmt(g)}</li>`).join("")}</ul>
        </section>

        ${ext}

        ${claims}

        <section class="blk">
          <div class="blk-h">Mức theo dẫn chứng</div>
          <div class="assess">
            <div class="assess-h">
              <span class="badge big ${c.assess.level ? "lv" + c.assess.level : "na"}">${
                c.assess.level ? "Mức " + c.assess.level : "Chưa chấm được"
              }</span>
              <span class="assess-v">${fmt(c.assess.verdict)}</span>
            </div>
            <ul class="why">${c.assess.why.map((w) => `<li>${fmt(w)}</li>`).join("")}</ul>
          </div>
        </section>

        <section class="blk">
          <div class="blk-h">Tự đánh giá</div>
          <div class="self-box">
            <div class="self-row">
              <label for="lv${c.id}">Mức tự chấm</label>
              <select id="lv${c.id}" data-k="level" data-id="${c.id}">
                <option value="">— chưa chọn —</option>
                <option value="1">Mức 1</option>
                <option value="2">Mức 2</option>
                <option value="3">Mức 3</option>
                <option value="4">Mức 4</option>
              </select>
              <span class="saved" data-saved="${c.id}">đã lưu</span>
            </div>
            <textarea data-k="note" data-id="${c.id}"
              placeholder="Ghi chú của bạn cho tiêu chí này…"></textarea>
          </div>
        </section>
      </div>
    </article>`);
}

function renderCards() {
  const root = document.getElementById("cards");
  root.innerHTML = "";
  CRITERIA.forEach((c) => {
    const node = card(c);
    const saved = state[c.id] || {};
    node.querySelector("select").value = saved.level || "";
    node.querySelector("textarea").value = saved.note || "";
    root.appendChild(node);
  });
}

/* ── Lưu ────────────────────────────────────────────────────────────── */
const flashTimer = {};
function flash(id) {
  const tag = document.querySelector(`[data-saved="${id}"]`);
  if (!tag) return;
  tag.classList.add("on");
  clearTimeout(flashTimer[id]);
  flashTimer[id] = setTimeout(() => tag.classList.remove("on"), 1100);
}

function onEdit(e) {
  const t = e.target;
  const id = t.dataset.id;
  const k = t.dataset.k;
  if (!id || !k) return;

  state[id] = state[id] || {};
  state[id][k] = t.value;
  if (!state[id].level && !state[id].note) delete state[id];

  save(state);
  flash(id);
  if (k === "level") renderTable();
}

/* ── Tìm kiếm ───────────────────────────────────────────────────────── */
function filter(q) {
  const s = q.trim().toLowerCase();
  let shown = 0;

  document.querySelectorAll(".card").forEach((node) => {
    const hit = !s || node.textContent.toLowerCase().includes(s);
    node.classList.toggle("hide", !hit);
    if (hit) shown++;
  });

  document.getElementById("no-hit").hidden = shown > 0;
  document.getElementById("count").textContent =
    s ? `${shown}/${CRITERIA.length} tiêu chí khớp` : `${CRITERIA.length} tiêu chí`;
}

/* ── Xuất Markdown ──────────────────────────────────────────────────── */
function toMarkdown() {
  const lines = [
    `# Tự đánh giá — ${PROJECT.name}`,
    "",
    `Package: \`${PROJECT.pkg}\` · phiên bản ${PROJECT.version} · nhánh \`${PROJECT.branch}\``,
    "",
    "| # | Tiêu chí | Dẫn chứng | Chưa có | Mức theo dẫn chứng | Mức tự chấm |",
    "|---|---|---|---|---|---|",
  ];

  CRITERIA.forEach((c) => {
    const lv = state[c.id]?.level;
    const a = c.assess.level ? "Mức " + c.assess.level : "chưa chấm được";
    lines.push(
      `| ${c.id} | ${c.name} | ${c.evidence.length} | ${c.gaps.length} | ${a} | ${lv ? "Mức " + lv : "—"} |`
    );
  });

  CRITERIA.forEach((c) => {
    const s = state[c.id] || {};
    lines.push("", `## ${c.id}. ${c.name}`, "");
    lines.push(
      `- Mức theo dẫn chứng: **${c.assess.level ? "Mức " + c.assess.level : "chưa chấm được từ repo"}** — ${c.assess.verdict}`
    );
    lines.push(`- Mức tự chấm: **${s.level ? "Mức " + s.level : "—"}**`);
    if (s.note) lines.push("", s.note);
  });

  lines.push("", "---", "", "Dẫn chứng đầy đủ: mở `danchung/index.html`.");
  return lines.join("\n");
}

function openExport() {
  const box = document.getElementById("md");
  box.value = toMarkdown();
  document.getElementById("mask").hidden = false;
  box.focus();
  box.select();
}

/* ── Theo dõi mục đang xem ──────────────────────────────────────────── */
function spy() {
  const links = [...document.querySelectorAll("#nav a")];
  const obs = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = en.target.dataset.id;
      links.forEach((a) => a.classList.toggle("on", a.dataset.id === id));
    });
  }, { rootMargin: "-84px 0px -70% 0px", threshold: 0 });

  document.querySelectorAll(".card").forEach((c) => obs.observe(c));
}

/* ── Khởi động ──────────────────────────────────────────────────────── */
renderHero();
renderSide();
seed();
renderTable();
renderCards();
spy();

document.getElementById("cards").addEventListener("input", onEdit);
document.getElementById("cards").addEventListener("change", onEdit);
document.getElementById("q").addEventListener("input", (e) => filter(e.target.value));
document.getElementById("export").addEventListener("click", openExport);

document.getElementById("copy").addEventListener("click", async () => {
  const btn = document.getElementById("copy");
  const box = document.getElementById("md");
  box.select();
  try {
    await navigator.clipboard.writeText(box.value);
    btn.textContent = "Đã copy";
  } catch {
    document.execCommand?.("copy");
    btn.textContent = "Đã copy (Ctrl/Cmd+C nếu chưa)";
  }
  setTimeout(() => { btn.textContent = "Copy"; }, 1800);
});

document.getElementById("close").addEventListener("click", () => {
  document.getElementById("mask").hidden = true;
});
document.getElementById("mask").addEventListener("click", (e) => {
  if (e.target.id === "mask") document.getElementById("mask").hidden = true;
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape") document.getElementById("mask").hidden = true;
  if (e.key === "/" && document.activeElement.tagName !== "TEXTAREA" && document.activeElement.id !== "q") {
    e.preventDefault();
    document.getElementById("q").focus();
  }
});

document.getElementById("reset").addEventListener("click", () => {
  if (!confirm("Xoá ghi chú và đặt lại mức tự chấm về mức theo dẫn chứng?")) return;
  state = {};
  seed();
  renderTable();
  renderCards();
});

filter("");

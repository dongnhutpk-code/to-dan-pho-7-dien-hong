const STORAGE_KEY = "tdp7_dien_hong_v2_data";
const VISITOR_STORAGE_KEY = "tdp7_dien_hong_visits_local";
const ADMIN_PASS = "tdp7@2026"; // Đổi mật khẩu trước khi xuất bản

const DEFAULT_DATA = {
  updatedAt: 0,
  bannerLeftBg: "images/nen_chim_tdp7.jpg",
  notices: [
    {
      id: "n1",
      order: 1,
      title: "Họp tổ dân phố định kỳ đầu năm 2027",
      date: "01/2027",
      body: "Triển khai kế hoạch hoạt động, phối hợp công tác và lắng nghe ý kiến hộ dân."
    },
    {
      id: "n2",
      order: 2,
      title: "Rà soát danh sách mừng thọ Hội Người cao tuổi",
      date: "Định kỳ",
      body: "Tổng hợp danh sách các cụ tròn tuổi theo quy định để trình phường xét duyệt."
    },
    {
      id: "n3",
      order: 3,
      title: "Thông báo lịch thu gom rác và giữ gìn vệ sinh tuyến hẻm",
      date: "Hàng tuần",
      body: "Đề nghị các hộ đưa rác đúng giờ, không để vật dụng lấn chiếm lòng hẻm."
    },
    {
      id: "n4",
      order: 4,
      title: "Phong trào khuyến học & vệ sinh khu dân cư",
      date: "2026 - 2027",
      body: "Phát động tổng vệ sinh ngày cuối tuần và biểu dương học sinh tiêu biểu."
    }
  ],
  gallery: [
    { id: "g1", caption: "Hoạt động tổ dân phố 1", src: "images/hoat-dong-01.jpg" },
    { id: "g2", caption: "Hoạt động tổ dân phố 2", src: "images/hoat-dong-02.jpg" },
    { id: "g3", caption: "Hoạt động tổ dân phố 3", src: "images/hoat-dong-03.jpg" },
    { id: "g4", caption: "Hoạt động tổ dân phố 4", src: "images/hoat-dong-04.jpg" },
    { id: "g5", caption: "Hoạt động tổ dân phố 5", src: "images/hoat-dong-05.jpg" }
  ],
  leaders: [
    {
      id: "l1",
      role: "Bí thư Chi bộ",
      name: "Đang cập nhật",
      phone: "",
      email: "",
      photo: "images/bi-thu-chi-bo.jpg"
    },
    {
      id: "l2",
      role: "Tổ trưởng Tổ dân phố",
      name: "Đang cập nhật",
      phone: "",
      email: "",
      photo: "images/to-truong.jpg"
    },
    {
      id: "l3",
      role: "Trưởng Ban Công tác Mặt trận",
      name: "Đang cập nhật",
      phone: "",
      email: "",
      photo: "images/mat-tran.jpg"
    }
  ],
  connections: [
    { label: "Website · Báo Gia Lai", url: "https://baogialai.com.vn/" },
    { label: "Website · Bộ Giáo dục - Đào tạo", url: "https://moet.gov.vn/" },
    { label: "Website · Đảng ủy phường Diên Hồng", url: "https://dienhong.gialai.gov.vn/chinh-quyen/ubnd-xa" },
    { label: "Website · UBND phường Diên Hồng", url: "https://dienhong.gialai.gov.vn/" },
    { label: "Facebook · Thông tin Chính phủ", url: "https://www.facebook.com/share/1CnoAApJsx/?mibextid=wwXIfr" },
    { label: "Facebook · Ngân hàng CSXH Gia Lai", url: "https://www.facebook.com/share/1QVrqvoXYJ/?mibextid=wwXIfr" },
    { label: "Facebook · Đảng ủy P.Diên Hồng", url: "https://www.facebook.com/share/1arY83EF66/?mibextid=wwXIfr" },
    { label: "Facebook · UBND P.Diên Hồng", url: "https://www.facebook.com/share/1CCMs7fysg/?mibextid=wwXIfr" },
    { label: "Facebook · Công đoàn P.Diên Hồng", url: "https://www.facebook.com/share/1FaAaPqeXc/?mibextid=wwXIfr" },
    { label: "Facebook · Công an P.Diên Hồng", url: "https://www.facebook.com/share/1H23zvQyvK/?mibextid=wwXIfr" },
    { label: "Facebook · Báo Gia Lai", url: "https://www.facebook.com/share/1Qo5pzWvu8/?mibextid=wwXIfr" },
    { label: "Facebook · Hương Sen Việt", url: "https://www.facebook.com/share/1AQ2bKCe9y/?mibextid=wwXIfr" },
    { label: "Facebook · UB MTTQVN P.Diên Hồng", url: "https://www.facebook.com/share/1EcxheiKQL/?mibextid=wwXIfr" },
    { label: "Facebook · Tuổi trẻ Diên Hồng", url: "https://www.facebook.com/share/1AJUqFBdVf/?mibextid=wwXIfr" },
    { label: "Facebook · Hội Nông dân P.Diên Hồng", url: "https://www.facebook.com/share/1GEUUiF8y7/?mibextid=wwXIfr" },
    { label: "Facebook · Hội Phụ nữ P.Diên Hồng", url: "https://www.facebook.com/share/1AGUJTEDzE/?mibextid=wwXIfr" }
  ]
};

let state = loadLocalState();
let isAdmin = false;
let pendingBannerDataUrl = "";
let pendingGalleryDataUrl = "";

function cloneDefault() {
  return JSON.parse(JSON.stringify(DEFAULT_DATA));
}

function normalizeData(parsed) {
  if (!parsed || typeof parsed !== "object") return cloneDefault();
  const defaultLeaders = cloneDefault().leaders;
  const leaders = Array.isArray(parsed.leaders) && parsed.leaders.length
    ? parsed.leaders.map((l, idx) => ({
        id: l.id || defaultLeaders[idx]?.id || `l_${idx}`,
        role: l.role || defaultLeaders[idx]?.role || "",
        name: l.name || "Đang cập nhật",
        phone: typeof l.phone === "string" ? l.phone : "",
        email: typeof l.email === "string" ? l.email : "",
        photo: l.photo || defaultLeaders[idx]?.photo || "images/hoi-truong-tdp7.jpg"
      }))
    : defaultLeaders;

  return {
    updatedAt: Number(parsed.updatedAt) || 0,
    bannerLeftBg: typeof parsed.bannerLeftBg === "string" ? parsed.bannerLeftBg : DEFAULT_DATA.bannerLeftBg,
    notices: Array.isArray(parsed.notices) ? parsed.notices : cloneDefault().notices,
    gallery: Array.isArray(parsed.gallery) && parsed.gallery.length ? parsed.gallery : cloneDefault().gallery,
    leaders,
    connections: Array.isArray(parsed.connections) && parsed.connections.length
      ? parsed.connections
      : cloneDefault().connections
  };
}

function loadLocalState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return cloneDefault();
    return normalizeData(JSON.parse(raw));
  } catch {
    return cloneDefault();
  }
}

async function syncPublishedJson() {
  try {
    const res = await fetch(`tdp7-data.json?t=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return;
    const remoteData = normalizeData(await res.json());
    const localUpdated = Number(state.updatedAt) || 0;
    const remoteUpdated = Number(remoteData.updatedAt) || 0;
    // Nếu bản trên GitHub (tdp7-data.json) mới hơn hoặc ngang bằng bản lưu tạm trên máy thì đồng bộ theo GitHub
    if (remoteUpdated >= localUpdated || localUpdated === 0) {
      state = remoteData;
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
      } catch {}
      renderAll();
      if (isAdmin) {
        renderAdminNotices();
        renderAdminGallery();
        renderAdminLeaders();
      }
    }
  } catch {
    // Không có tdp7-data.json trên repo thì giữ dữ liệu mặc định/local
  }
}

function saveState() {
  try {
    state.updatedAt = Date.now();
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    return true;
  } catch {
    alert("Ảnh chọn từ máy quá lớn nên trình duyệt không đủ chỗ lưu localStorage. Hãy tải ảnh lên thư mục images/ trên GitHub rồi nhập đường dẫn.");
    return false;
  }
}

function escapeHtml(str = "") {
  return String(str)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function compressImageFile(file, maxWidth = 1000, quality = 0.72) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxWidth / (img.width || maxWidth));
        const canvas = document.createElement("canvas");
        canvas.width = Math.max(1, Math.round(img.width * scale));
        canvas.height = Math.max(1, Math.round(img.height * scale));
        const ctx = canvas.getContext("2d");
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
        resolve(canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = reject;
      img.src = String(reader.result || "");
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function buildBannerBgCss(src) {
  if (!src) return "none";
  return `linear-gradient(rgba(11,60,138,0.58), rgba(11,60,138,0.58)), url("${src}")`;
}

function renderBanner() {
  const left = document.getElementById("bannerLeft");
  left.style.backgroundImage = buildBannerBgCss(state.bannerLeftBg);
  renderBannerPreview();
}

function renderBannerPreview() {
  const box = document.getElementById("bannerPreviewBox");
  if (!box) return;
  const src = pendingBannerDataUrl || document.getElementById("bannerBgInput")?.value.trim() || state.bannerLeftBg;
  box.style.backgroundImage = buildBannerBgCss(src);
}

function formatNoticeBody(str = "") {
  const lines = String(str)
    .replace(/\r\n/g, "\n")
    .split("\n")
    .map((line) => line.trim())
    .filter((line) => line.length > 0);

  if (!lines.length) return "";
  return lines
    .map((line) => `<p class="notice-para">${escapeHtml(line)}</p>`)
    .join("");
}

function renderNotices() {
  const box = document.getElementById("noticesList");
  const sorted = [...state.notices].sort((a, b) => (a.order || 99) - (b.order || 99));
  box.innerHTML = sorted
    .map(
      (n) => `
      <article class="notice-item">
        <h3>${escapeHtml(n.title)}</h3>
        <div class="notice-meta">Mục #${n.order || ""}${n.date ? ` • ${escapeHtml(n.date)}` : ""}</div>
        <div class="notice-body">${formatNoticeBody(n.body || "")}</div>
      </article>
    `
    )
    .join("");
}

function getOrderedGallery() {
  // Đưa ảnh thêm mới/đưa sau lên đầu trang mà không làm thay đổi cấu trúc mảng gốc trong state
  return [...state.gallery].reverse();
}

function renderGallery() {
  const box = document.getElementById("galleryGrid");
  const ordered = getOrderedGallery();
  box.innerHTML = ordered
    .map(
      (g, idx) => `
      <figure class="gallery-card" onclick="openLightbox(${idx})">
        <img
          src="${escapeHtml(g.src)}"
          alt="${escapeHtml(g.caption || "Ảnh hoạt động")}"
          onerror="this.closest('.gallery-card').style.display='none';"
        />
        <figcaption class="gallery-caption">${escapeHtml(g.caption || "Ảnh hoạt động")}</figcaption>
      </figure>
    `
    )
    .join("");
}

window.openLightbox = function (idx) {
  const ordered = getOrderedGallery();
  const g = ordered[idx];
  if (!g) return;
  document.getElementById("lightboxImg").src = g.src;
  document.getElementById("lightboxCaption").textContent = g.caption || "Ảnh hoạt động";
  document.getElementById("lightboxModal").classList.remove("hidden");
};

function renderLeaders() {
  const box = document.getElementById("leadersList");
  box.innerHTML = state.leaders
    .map(
      (l) => `
      <div class="leader-card">
        <img
          class="leader-avatar"
          src="${escapeHtml(l.photo || "images/hoi-truong-tdp7.jpg")}"
          alt="${escapeHtml(l.role)}"
          onerror="this.src='images/hoi-truong-tdp7.jpg';"
        />
        <div>
          <div class="leader-role">${escapeHtml(l.role)}</div>
          <div class="leader-name">${escapeHtml(l.name || "Đang cập nhật")}</div>
          <div class="leader-phone">ĐT: ${l.phone ? escapeHtml(l.phone) : "Chưa cập nhật"}</div>
          <div class="leader-email">Email: ${l.email ? escapeHtml(l.email) : "Chưa cập nhật"}</div>
        </div>
      </div>
    `
    )
    .join("");
}

function renderConnections() {
  const box = document.getElementById("connectionsList");
  box.innerHTML = state.connections
    .map((c) => {
      const linkHtml = c.url
        ? `<a href="${escapeHtml(c.url)}" target="_blank" rel="noopener noreferrer">Mở trang</a>`
        : `<span class="pending">Chờ cập nhật link</span>`;
      return `<li class="connect-item"><span>${escapeHtml(c.label)}</span>${linkHtml}</li>`;
    })
    .join("");
}

async function initVisitorCounter() {
  const el = document.getElementById("visitorCounter");
  if (!el) return;

  const namespace = encodeURIComponent((location.hostname || "tdp7-dien-hong") + "-tdp7");
  const key = encodeURIComponent((location.pathname || "/").replace(/[^a-zA-Z0-9_-]/g, "_") || "home");

  try {
    const res = await fetch(`https://api.counterapi.dev/v1/${namespace}/${key}/up`, { cache: "no-store" });
    if (res.ok) {
      const data = await res.json();
      const count = Number(data?.count ?? data?.value);
      if (Number.isFinite(count) && count > 0) {
        el.textContent = `Số lượt truy cập: ${count.toLocaleString("vi-VN")}`;
        return;
      }
    }
  } catch {
    // Fallback cục bộ nếu mạng chặn dịch vụ đếm ngoài
  }

  const currentLocal = (Number(localStorage.getItem(VISITOR_STORAGE_KEY)) || 0) + 1;
  localStorage.setItem(VISITOR_STORAGE_KEY, String(currentLocal));
  el.textContent = `Số lượt truy cập (máy này): ${currentLocal.toLocaleString("vi-VN")}`;
}

function renderAdminNotices() {
  const box = document.getElementById("adminNoticesList");
  const sorted = [...state.notices].sort((a, b) => (a.order || 99) - (b.order || 99));
  box.innerHTML = sorted
    .map(
      (n) => `
      <div class="admin-row">
        <div>
          <strong>#${n.order} - ${escapeHtml(n.title)}</strong>
          <div class="muted">${escapeHtml(n.date || "")}</div>
        </div>
        <div class="actions">
          <button type="button" class="btn" onclick="editNotice('${n.id}')">Sửa</button>
          <button type="button" class="btn danger" onclick="deleteNotice('${n.id}')">Xóa</button>
        </div>
      </div>
    `
    )
    .join("");
}

function renderAdminGallery() {
  const box = document.getElementById("adminGalleryList");
  box.innerHTML = getOrderedGallery()
    .map(
      (g) => `
      <div class="admin-row">
        <div>
          <strong>${escapeHtml(g.caption)}</strong>
          <div class="muted">${g.src.startsWith("data:") ? "Ảnh tải từ máy (localStorage)" : escapeHtml(g.src)}</div>
        </div>
        <div class="actions">
          <button type="button" class="btn" onclick="editGallery('${g.id}')">Sửa</button>
          <button type="button" class="btn danger" onclick="deleteGallery('${g.id}')">Xóa</button>
        </div>
      </div>
    `
    )
    .join("");
}

function renderAdminLeaders() {
  const box = document.getElementById("adminLeadersList");
  box.innerHTML = state.leaders
    .map(
      (l, idx) => `
      <div class="admin-row" style="flex-direction:column;align-items:stretch;">
        <div class="form-grid">
          <label>
            Chức danh
            <input type="text" id="leaderRole_${idx}" value="${escapeHtml(l.role)}" />
          </label>
          <label>
            Họ và tên
            <input type="text" id="leaderName_${idx}" value="${escapeHtml(l.name)}" />
          </label>
          <label>
            ĐT
            <input type="tel" id="leaderPhone_${idx}" value="${escapeHtml(l.phone || "")}" placeholder="Ví dụ: 09xx xxx xxx" />
          </label>
          <label>
            Email
            <input type="email" id="leaderEmail_${idx}" value="${escapeHtml(l.email || "")}" placeholder="Để trống nếu chưa có" />
          </label>
        </div>
        <div class="actions mt-12">
          <button type="button" class="btn primary" onclick="saveLeader(${idx})">Lưu chức danh</button>
        </div>
      </div>
    `
    )
    .join("");
}

window.editNotice = function (id) {
  const n = state.notices.find((item) => item.id === id);
  if (!n) return;
  document.getElementById("noticeId").value = n.id;
  document.getElementById("noticeTitle").value = n.title;
  document.getElementById("noticeDate").value = n.date || "";
  document.getElementById("noticeOrder").value = n.order || 1;
  document.getElementById("noticeBody").value = n.body || "";
};

window.deleteNotice = function (id) {
  state.notices = state.notices.filter((item) => item.id !== id);
  saveState();
  renderNotices();
  renderAdminNotices();
};

window.editGallery = function (id) {
  const g = state.gallery.find((item) => item.id === id);
  if (!g) return;
  document.getElementById("galleryId").value = g.id;
  document.getElementById("galleryCaption").value = g.caption || "";
  document.getElementById("gallerySrcInput").value = g.src.startsWith("data:") ? "" : g.src;
  pendingGalleryDataUrl = g.src.startsWith("data:") ? g.src : "";
};

window.deleteGallery = function (id) {
  state.gallery = state.gallery.filter((item) => item.id !== id);
  if (document.getElementById("galleryId").value === id) {
    document.getElementById("galleryForm").reset();
    document.getElementById("galleryId").value = "";
    pendingGalleryDataUrl = "";
  }
  saveState();
  renderGallery();
  renderAdminGallery();
};

window.saveLeader = function (idx) {
  const role = document.getElementById(`leaderRole_${idx}`).value.trim();
  const name = document.getElementById(`leaderName_${idx}`).value.trim();
  const phone = document.getElementById(`leaderPhone_${idx}`).value.trim();
  const email = document.getElementById(`leaderEmail_${idx}`).value.trim();
  if (!state.leaders[idx]) return;
  state.leaders[idx].role = role || state.leaders[idx].role;
  state.leaders[idx].name = name || "Đang cập nhật";
  state.leaders[idx].phone = phone;
  state.leaders[idx].email = email;
  saveState();
  renderLeaders();
  alert("Đã lưu thông tin lãnh đạo.");
};

function openAdminPanel() {
  isAdmin = true;
  document.getElementById("loginError").textContent = "";
  document.getElementById("adminLoginBox").classList.add("hidden");
  document.getElementById("adminPanel").classList.remove("hidden");
  document.getElementById("adminBadge").classList.remove("hidden");
  document.getElementById("bannerBgInput").value = state.bannerLeftBg.startsWith("data:") ? "" : state.bannerLeftBg;
  renderBannerPreview();
  renderAdminNotices();
  renderAdminGallery();
  renderAdminLeaders();
}

function bindEvents() {
  document.getElementById("btnCloseLightbox").addEventListener("click", () => {
    document.getElementById("lightboxModal").classList.add("hidden");
  });

  document.getElementById("lightboxModal").addEventListener("click", (e) => {
    if (e.target.id === "lightboxModal") e.target.classList.add("hidden");
  });

  document.getElementById("feedbackForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const name = document.getElementById("fbName").value.trim();
    const topic = document.getElementById("fbTopic").value.trim() || "Góp ý chung";
    const content = document.getElementById("fbContent").value.trim();
    const msg = [
      "[TỔ DÂN PHỐ 7 - PHƯỜNG DIÊN HỒNG, GIA LAI]",
      `Người góp ý: ${name}`,
      `Chủ đề: ${topic}`,
      `Nội dung: ${content}`
    ].join("\n");
    document.getElementById("zaloPreview").value = msg;
    document.getElementById("fbStatus").textContent = "Đã tạo mẫu tin nhắn Zalo.";
  });

  document.getElementById("btnCopyZalo").addEventListener("click", async () => {
    const preview = document.getElementById("zaloPreview");
    if (!preview.value.trim()) {
      document.getElementById("fbStatus").textContent = "Hãy tạo tin nhắn trước khi sao chép.";
      return;
    }
    try {
      await navigator.clipboard.writeText(preview.value);
      document.getElementById("fbStatus").textContent = "Đã sao chép nội dung vào bộ nhớ tạm.";
    } catch {
      preview.select();
      document.execCommand("copy");
      document.getElementById("fbStatus").textContent = "Đã sao chép nội dung.";
    }
  });

  const modal = document.getElementById("adminModal");
  const passInput = document.getElementById("adminPasswordInput");

  document.getElementById("btnOpenAdmin").addEventListener("click", () => {
    modal.classList.remove("hidden");
    if (isAdmin) {
      openAdminPanel();
    } else {
      passInput.focus();
    }
  });

  document.getElementById("btnCloseAdmin").addEventListener("click", () => modal.classList.add("hidden"));

  const handleLogin = () => {
    const pass = passInput.value.trim();
    if (pass === ADMIN_PASS) {
      openAdminPanel();
    } else {
      document.getElementById("loginError").textContent = "Sai mật khẩu quản trị.";
    }
  };

  document.getElementById("btnLoginAdmin").addEventListener("click", handleLogin);
  passInput.addEventListener("keydown", (e) => {
    if (e.key === "Enter") handleLogin();
  });

  document.querySelectorAll(".tab-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".tab-btn").forEach((b) => b.classList.remove("active"));
      document.querySelectorAll(".tab-panel").forEach((p) => p.classList.remove("active"));
      btn.classList.add("active");
      document.getElementById(btn.dataset.tab).classList.add("active");
    });
  });

  document.getElementById("noticeForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("noticeId").value || `n_${Date.now()}`;
    const item = {
      id,
      title: document.getElementById("noticeTitle").value.trim(),
      date: document.getElementById("noticeDate").value.trim(),
      order: Number(document.getElementById("noticeOrder").value) || 1,
      body: document.getElementById("noticeBody").value.trim()
    };
    const idx = state.notices.findIndex((n) => n.id === id);
    if (idx >= 0) state.notices[idx] = item;
    else state.notices.push(item);

    saveState();
    renderNotices();
    renderAdminNotices();
    e.target.reset();
    document.getElementById("noticeId").value = "";
  });

  document.getElementById("btnResetNotice").addEventListener("click", () => {
    document.getElementById("noticeForm").reset();
    document.getElementById("noticeId").value = "";
  });

  document.getElementById("galleryFileInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    pendingGalleryDataUrl = await compressImageFile(file, 1000, 0.72);
  });

  document.getElementById("galleryForm").addEventListener("submit", (e) => {
    e.preventDefault();
    const id = document.getElementById("galleryId").value || `g_${Date.now()}`;
    const caption = document.getElementById("galleryCaption").value.trim();
    const srcInput = document.getElementById("gallerySrcInput").value.trim();
    const src = srcInput || pendingGalleryDataUrl;
    if (!src) {
      alert("Vui lòng nhập đường dẫn ảnh (ví dụ images/hoat-dong-06.jpg) hoặc chọn ảnh từ máy.");
      return;
    }
    const item = { id, caption, src };
    const idx = state.gallery.findIndex((g) => g.id === id);
    if (idx >= 0) state.gallery[idx] = item;
    else state.gallery.push(item);

    if (saveState()) {
      renderGallery();
      renderAdminGallery();
      e.target.reset();
      document.getElementById("galleryId").value = "";
      pendingGalleryDataUrl = "";
    }
  });

  document.getElementById("btnResetGallery").addEventListener("click", () => {
    document.getElementById("galleryForm").reset();
    document.getElementById("galleryId").value = "";
    pendingGalleryDataUrl = "";
  });

  document.getElementById("bannerBgInput").addEventListener("input", renderBannerPreview);

  document.getElementById("bannerBgFileInput").addEventListener("change", async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    pendingBannerDataUrl = await compressImageFile(file, 1100, 0.72);
    document.getElementById("bannerBgInput").value = "";
    renderBannerPreview();
  });

  document.getElementById("btnSaveBannerBg").addEventListener("click", () => {
    const pathInput = document.getElementById("bannerBgInput").value.trim();
    const prev = state.bannerLeftBg;
    if (pathInput) {
      state.bannerLeftBg = pathInput;
      pendingBannerDataUrl = "";
    } else if (pendingBannerDataUrl) {
      state.bannerLeftBg = pendingBannerDataUrl;
    } else {
      state.bannerLeftBg = "";
    }
    if (!saveState()) {
      state.bannerLeftBg = prev;
      return;
    }
    renderBanner();
    alert("Đã cập nhật ảnh nền khung trái.");
  });

  document.getElementById("btnClearBannerBg").addEventListener("click", () => {
    state.bannerLeftBg = "";
    pendingBannerDataUrl = "";
    document.getElementById("bannerBgInput").value = "";
    document.getElementById("bannerBgFileInput").value = "";
    saveState();
    renderBanner();
  });

  document.getElementById("btnExportJson").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "tdp7-data.json";
    a.click();
    URL.revokeObjectURL(url);
  });

  document.getElementById("btnResetDefault").addEventListener("click", () => {
    if (!confirm("Khôi phục toàn bộ dữ liệu mặc định?")) return;
    localStorage.removeItem(STORAGE_KEY);
    state = cloneDefault();
    pendingBannerDataUrl = "";
    pendingGalleryDataUrl = "";
    document.getElementById("bannerBgInput").value = state.bannerLeftBg;
    document.getElementById("bannerBgFileInput").value = "";
    renderAll();
    renderAdminNotices();
    renderAdminGallery();
    renderAdminLeaders();
  });
}

function renderAll() {
  renderBanner();
  renderNotices();
  renderGallery();
  renderLeaders();
  renderConnections();
}

bindEvents();
renderAll();
syncPublishedJson();
initVisitorCounter();

const STORAGE_KEY = "TDP7_DIENHONG_DATA_V2";
const ADMIN_PASS = "tdp7@2026"; // Đổi mật khẩu này trước khi phát hành chính thức

const DEFAULT_DATA = {
  unitLabel: "UBND PHƯỜNG DIÊN HỒNG, TỈNH GIA LAI",
  siteTitle: "CỔNG THÔNG TIN TỔ DÂN PHỐ 7",
  footerText: "Tổ dân phố 7 - Phường Diên Hồng, Tỉnh Gia Lai",
  bannerPhoto: "images/hoi-truong-tdp7.jpg",
  leaders: [
    {
      id: "bit-thu",
      role: "Bí thư Chi bộ TDP 7",
      name: "(Cập nhật họ và tên)",
      phone: "0900 000 001",
      photo: "images/bi-thu.PNG"
    },
    {
      id: "ctmt",
      role: "Trưởng ban CTMT Tổ dân phố 7",
      name: "(Cập nhật họ và tên)",
      phone: "0900 000 002",
      photo: "images/tbctmt.PNG"
    },
    {
      id: "to-truong",
      role: "Tổ trưởng Tổ dân phố 7",
      name: "(Cập nhật họ và tên)",
      phone: "0900 000 000",
      photo: "to-truong.PNG"
    }
  ],
  photos: [
    { id: "p1", src: "images/hoi-truong-tdp7.jpg", caption: "Hội trường Tổ dân phố 7 - Phường Diên Hồng" },
    { id: "p2", src: "images/hoi-truong-tdp7.jpg", caption: "Sinh hoạt cộng đồng & mừng thọ người cao tuổi" },
    { id: "p3", src: "images/hoi-truong-tdp7.jpg", caption: "Phong trào khuyến học & vệ sinh khu dân cư" }
  ],
  news: [
    {
      id: "n1",
      category: "hop",
      label: "Lịch họp",
      title: "Họp tổ dân phố định kỳ đầu năm 2027",
      summary: "Thời gian: 19h30 ngày 10/01/2027 tại Hội trường Tổ dân phố 7. Kính mời đại diện các hộ tham dự.",
      date: "27/12/2026"
    },
    {
      id: "n2",
      category: "an-sinh",
      label: "An sinh",
      title: "Rà soát danh sách mừng thọ Hội Người cao tuổi",
      summary: "Bà con kiểm tra thông tin các cụ tròn 70, 75, 80, 85, 90, 100 tuổi để Ban điều hành tổng hợp kịp thời.",
      date: "20/12/2026"
    },
    {
      id: "n3",
      category: "phuong",
      label: "Tin phường",
      title: "Thông báo lịch thu gom rác và giữ gìn vệ sinh tuyến hẻm",
      summary: "Đề nghị các hộ đưa rác đúng giờ quy định, giữ thông thoáng lối đi chung.",
      date: "15/12/2026"
    }
  ],
  legalDocs: [
    { id: "l1", title: "Quy ước Tổ dân phố 7 - Phường Diên Hồng", note: "Tài liệu phổ biến tại nhà sinh hoạt cộng đồng" },
    { id: "l2", title: "Hướng dẫn thực hiện nếp sống văn minh đô thị", note: "Cập nhật theo quy định địa phương" }
  ],
  forms: [
    { id: "f1", title: "Báo cáo thu - chi quỹ khu dân cư (mẫu)", note: "docs/bao-cao-quy-mau.txt" },
    { id: "f2", title: "Giấy đề nghị xác nhận (mẫu tham khảo)", note: "docs/giay-de-nghi-mau.txt" }
  ]
};

let state = loadState();
let isAdmin = false;
let activeFilter = "all";

function loadState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return structuredClone(DEFAULT_DATA);
    return { ...structuredClone(DEFAULT_DATA), ...JSON.parse(raw) };
  } catch {
    return structuredClone(DEFAULT_DATA);
  }
}

function saveState() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    alert("Dung lượng lưu trữ trình duyệt đã đầy (do ảnh lớn). Nên nén ảnh nhỏ hơn hoặc xuất JSON.");
  }
}

function placeholderSvg(label) {
  const safe = encodeURIComponent(label);
  return `data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='240' height='260'><rect width='100%25' height='100%25' fill='%23e2e8f0'/><text x='50%25' y='47%25' dominant-baseline='middle' text-anchor='middle' fill='%23000099' font-family='Arial' font-size='15' font-weight='bold'>ẢNH CHÂN DUNG</text><text x='50%25' y='60%25' dominant-baseline='middle' text-anchor='middle' fill='%23334155' font-family='Arial' font-size='13'>${safe}</text></svg>`;
}

function renderAll() {
  document.getElementById("unit-label").textContent = state.unitLabel;
  document.getElementById("site-title").textContent = state.siteTitle;
  document.getElementById("footer-text").textContent = state.footerText;
  document.getElementById("banner-photo").src = state.bannerPhoto || "images/hoi-truong-tdp7.jpg";

  const leaderCall = state.leaders[2]?.phone || "0900000000";
  const dockCall = document.getElementById("dock-call-link");
  if (dockCall) dockCall.href = "tel:" + leaderCall.replace(/\s+/g, "");

  renderLeaders();
  renderGallery();
  renderNews();
  renderDocs();
  toggleAdminControls();
}

function renderLeaders() {
  const stack = document.getElementById("leaders-stack");
  stack.innerHTML = state.leaders
    .map(
      (l) => `
      <div class="leader-pair">
        <div class="leader-photo-box">
          <img src="${l.photo || placeholderSvg(l.role)}" alt="${l.role}" />
        </div>
        <div class="leader-info-box">
          <div class="leader-role">${l.role}</div>
          <div class="leader-name">${l.name}</div>
          <div class="leader-phone"><a href="tel:${l.phone.replace(/\s+/g, "")}">${l.phone}</a></div>
        </div>
      </div>
    `
    )
    .join("");

  document.getElementById("org-full-list").innerHTML = state.leaders
    .map(
      (l) => `
      <div class="doc-item">
        <h3>${l.role} — ${l.name}</h3>
        <div class="news-meta">Điện thoại: ${l.phone}</div>
      </div>
    `
    )
    .join("");
}

function renderGallery() {
  const html = state.photos
    .slice(0, 6)
    .map(
      (p) => `
      <figure class="gallery-card" style="margin:0;">
        <img src="${p.src}" alt="${p.caption}" />
        <figcaption><p>${p.caption}</p></figcaption>
      </figure>
    `
    )
    .join("");
  document.getElementById("activity-gallery").innerHTML = html;
  document.getElementById("activity-detail-list").innerHTML = state.photos
    .map(
      (p) => `
      <figure class="gallery-card" style="margin:0;">
        <img src="${p.src}" alt="${p.caption}" />
        <figcaption><p>${p.caption}</p></figcaption>
      </figure>
    `
    )
    .join("");
}

function renderNews() {
  const q = (document.getElementById("news-search")?.value || "").trim().toLowerCase();
  const list = state.news.filter((n) => {
    const okCat = activeFilter === "all" || n.category === activeFilter;
    const okText = !q || n.title.toLowerCase().includes(q) || n.summary.toLowerCase().includes(q);
    return okCat && okText;
  });

  document.getElementById("news-list").innerHTML = list.length
    ? list
        .map(
          (n) => `
        <article class="news-item">
          <h3>${n.title}</h3>
          <p style="margin:0 0 6px;">${n.summary}</p>
          <div class="news-meta">[${n.label}] • Đăng ngày: ${n.date}</div>
        </article>
      `
        )
        .join("")
    : '<div class="news-item">Không có thông báo phù hợp.</div>';
}

function renderDocs() {
  document.getElementById("legal-docs-list").innerHTML = state.legalDocs
    .map(
      (d) => `
      <div class="doc-item">
        <h3>${d.title}</h3>
        <div class="news-meta">${d.note}</div>
      </div>
    `
    )
    .join("");

  document.getElementById("forms-list").innerHTML = state.forms
    .map(
      (f) => `
      <div class="doc-item">
        <h3>${f.title}</h3>
        <div class="news-meta"><a href="${f.note}" download>Tải biểu mẫu</a></div>
      </div>
    `
    )
    .join("");
}

// Chuyển tab điều hướng
function switchTab(tabName) {
  document.querySelectorAll(".nav-link").forEach((a) => a.classList.toggle("active", a.dataset.tab === tabName));
  document.querySelectorAll(".tab-view").forEach((v) => v.classList.toggle("active", v.id === "view-" + tabName));
  const titles = {
    "trang-chu": "THÔNG BÁO & THÔNG TIN TỔ DÂN PHỐ",
    "co-cau": "CƠ CẤU TỔ CHỨC TỔ DÂN PHỐ 7",
    "van-ban": "VĂN BẢN PHÁP QUY",
    "hoat-dong": "HOẠT ĐỘNG PHONG TRÀO",
    "bieu-mau": "BIỂU MẪU & CÔNG KHAI",
    "gop-y": "GÓP Ý & PHẢN ÁNH CỦA CƯ DÂN"
  };
  document.getElementById("panel-info-title").textContent = titles[tabName] || titles["trang-chu"];
}

document.querySelectorAll(".nav-link[data-tab], .mobile-dock a[data-tab]").forEach((el) => {
  el.addEventListener("click", (e) => {
    const tab = el.dataset.tab;
    if (!tab) return;
    e.preventDefault();
    switchTab(tab);
    document.getElementById("thong-tin").scrollIntoView({ behavior: "smooth" });
    document.getElementById("main-nav").classList.remove("open");
  });
});

document.getElementById("menu-toggle")?.addEventListener("click", () => {
  document.getElementById("main-nav").classList.toggle("open");
});

// Bộ lọc & tìm kiếm
document.querySelectorAll(".filter-chip").forEach((btn) => {
  btn.addEventListener("click", () => {
    document.querySelectorAll(".filter-chip").forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    activeFilter = btn.dataset.filter;
    renderNews();
  });
});
document.getElementById("news-search")?.addEventListener("input", renderNews);

// Cỡ chữ
let scale = 1;
const setScale = (v) => {
  scale = Math.min(1.25, Math.max(0.9, +v.toFixed(2)));
  document.documentElement.style.setProperty("--font-scale", String(scale));
};
document.getElementById("font-inc")?.addEventListener("click", () => setScale(scale + 0.08));
document.getElementById("font-dec")?.addEventListener("click", () => setScale(scale - 0.08));
document.getElementById("font-reset")?.addEventListener("click", () => setScale(1));

// Góp ý
function buildFeedback() {
  const name = document.getElementById("fb-name").value.trim() || "Ẩn danh";
  const topic = document.getElementById("fb-topic").value;
  const content = document.getElementById("fb-content").value.trim();
  return `[GÓP Ý TDP 7 - DIÊN HỒNG]\nNgười gửi: ${name}\nChủ đề: ${topic}\nNội dung: ${content}`;
}
document.getElementById("feedback-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  buildFeedback();
  document.getElementById("fb-status").textContent = "Đã tạo nội dung góp ý. Hãy bấm 'Sao chép nội dung' rồi dán vào Zalo.";
});
document.getElementById("fb-copy")?.addEventListener("click", async () => {
  const content = document.getElementById("fb-content").value.trim();
  if (!content) return;
  try {
    await navigator.clipboard.writeText(buildFeedback());
    document.getElementById("fb-status").textContent = "Đã sao chép nội dung góp ý.";
  } catch {
    document.getElementById("fb-status").textContent = "Vui lòng bôi đen để sao chép.";
  }
});

// Admin Auth & Panel
function toggleAdminControls() {
  document.querySelectorAll(".admin-only").forEach((el) => (el.hidden = !isAdmin));
  document.getElementById("admin-status").hidden = !isAdmin;
  document.getElementById("logout-admin-btn").hidden = !isAdmin;
  document.getElementById("open-admin-btn").textContent = isAdmin ? "Mở bảng Quản trị" : "Quản trị (Admin)";
}

function openAdminTab(tabId) {
  document.querySelectorAll(".admin-tab").forEach((t) => t.classList.toggle("active", t.dataset.atab === tabId));
  document.querySelectorAll(".admin-tab-body").forEach((b) => b.classList.toggle("active", b.id === tabId));
  renderAdminLists();
}

document.getElementById("open-admin-btn")?.addEventListener("click", () => {
  if (isAdmin) {
    document.getElementById("admin-panel-modal").hidden = false;
    openAdminTab("tab-news");
  } else {
    document.getElementById("login-error").textContent = "";
    document.getElementById("admin-login-modal").hidden = false;
  }
});
document.getElementById("close-login-modal")?.addEventListener("click", () => {
  document.getElementById("admin-login-modal").hidden = true;
});
document.getElementById("admin-login-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const pass = document.getElementById("admin-password").value;
  if (pass === ADMIN_PASS) {
    isAdmin = true;
    document.getElementById("admin-login-modal").hidden = true;
    document.getElementById("admin-password").value = "";
    toggleAdminControls();
    document.getElementById("admin-panel-modal").hidden = false;
    openAdminTab("tab-news");
  } else {
    document.getElementById("login-error").textContent = "Mật khẩu chưa đúng.";
  }
});
document.getElementById("logout-admin-btn")?.addEventListener("click", () => {
  isAdmin = false;
  document.getElementById("admin-panel-modal").hidden = true;
  toggleAdminControls();
});
document.getElementById("close-admin-panel")?.addEventListener("click", () => {
  document.getElementById("admin-panel-modal").hidden = true;
});

document.querySelectorAll(".admin-tab").forEach((t) => t.addEventListener("click", () => openAdminTab(t.dataset.atab)));
document.querySelectorAll("[data-admin-jump]").forEach((btn) => {
  btn.addEventListener("click", () => {
    if (!isAdmin) return;
    document.getElementById("admin-panel-modal").hidden = false;
    openAdminTab(btn.dataset.adminJump);
  });
});

function readFileAsDataUrl(file) {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => resolve(String(reader.result));
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

function renderAdminLists() {
  // Tin tức
  document.getElementById("admin-news-list").innerHTML = state.news
    .map(
      (n, idx) => `
      <div class="admin-item-row">
        <div><strong>${n.title}</strong> <span class="news-meta">(${n.date})</span></div>
        <button type="button" class="btn-danger" data-del-news="${idx}">Xóa</button>
      </div>
    `
    )
    .join("");
  document.querySelectorAll("[data-del-news]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.news.splice(Number(btn.dataset.delNews), 1);
      saveState();
      renderAll();
      renderAdminLists();
    });
  });

  // Ảnh hoạt động
  document.getElementById("admin-photo-list").innerHTML = state.photos
    .map(
      (p, idx) => `
      <div class="admin-item-row">
        <div><strong>${p.caption}</strong></div>
        <button type="button" class="btn-danger" data-del-photo="${idx}">Xóa</button>
      </div>
    `
    )
    .join("");
  document.querySelectorAll("[data-del-photo]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.photos.splice(Number(btn.dataset.delPhoto), 1);
      saveState();
      renderAll();
      renderAdminLists();
    });
  });

  // Cán bộ Tổ
  document.getElementById("admin-leaders-list").innerHTML = state.leaders
    .map(
      (l, idx) => `
      <div class="admin-form" style="border:1px solid #cbd5e1;padding:10px;">
        <strong>${l.role}</strong>
        <input type="text" value="${l.name}" data-leader-name="${idx}" placeholder="Họ và tên" />
        <input type="text" value="${l.phone}" data-leader-phone="${idx}" placeholder="Số điện thoại" />
        <label>Ảnh chân dung: <input type="file" accept="image/*" data-leader-photo="${idx}" /></label>
      </div>
    `
    )
    .join("");

  document.querySelectorAll("[data-leader-name]").forEach((inp) => {
    inp.addEventListener("input", () => {
      state.leaders[Number(inp.dataset.leaderName)].name = inp.value;
      saveState();
      renderLeaders();
    });
  });
  document.querySelectorAll("[data-leader-phone]").forEach((inp) => {
    inp.addEventListener("input", () => {
      state.leaders[Number(inp.dataset.leaderPhone)].phone = inp.value;
      saveState();
      renderLeaders();
    });
  });
  document.querySelectorAll("[data-leader-photo]").forEach((inp) => {
    inp.addEventListener("change", async () => {
      const f = inp.files?.[0];
      if (!f) return;
      state.leaders[Number(inp.dataset.leaderPhoto)].photo = await readFileAsDataUrl(f);
      saveState();
      renderLeaders();
    });
  });

  // Văn bản & Biểu mẫu
  const allDocs = [
    ...state.legalDocs.map((d, i) => ({ ...d, kind: "legal", i })),
    ...state.forms.map((d, i) => ({ ...d, kind: "form", i }))
  ];
  document.getElementById("admin-doc-list").innerHTML = allDocs
    .map(
      (d) => `
      <div class="admin-item-row">
        <div><strong>[${d.kind === "legal" ? "Văn bản" : "Biểu mẫu"}]</strong> ${d.title}</div>
        <button type="button" class="btn-danger" data-del-doc="${d.kind}:${d.i}">Xóa</button>
      </div>
    `
    )
    .join("");
  document.querySelectorAll("[data-del-doc]").forEach((btn) => {
    btn.addEventListener("click", () => {
      const [kind, idx] = btn.dataset.delDoc.split(":");
      if (kind === "legal") state.legalDocs.splice(Number(idx), 1);
      else state.forms.splice(Number(idx), 1);
      saveState();
      renderAll();
      renderAdminLists();
    });
  });
}

document.getElementById("add-news-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const cat = document.getElementById("news-category").value;
  const labels = { hop: "Lịch họp", phuong: "Tin phường", "an-sinh": "An sinh" };
  state.news.unshift({
    id: "n" + Date.now(),
    category: cat,
    label: labels[cat],
    title: document.getElementById("news-title").value.trim(),
    summary: document.getElementById("news-summary").value.trim(),
    date: new Date().toLocaleDateString("vi-VN")
  });
  saveState();
  e.target.reset();
  renderNews();
  renderAdminLists();
});

document.getElementById("add-photo-form")?.addEventListener("submit", async (e) => {
  e.preventDefault();
  const bannerFile = document.getElementById("banner-file-input").files?.[0];
  const photoFile = document.getElementById("photo-file-input").files?.[0];
  const caption = document.getElementById("photo-caption").value.trim() || "Ảnh hoạt động Tổ dân phố 7";

  if (bannerFile) {
    state.bannerPhoto = await readFileAsDataUrl(bannerFile);
  }
  if (photoFile) {
    state.photos.unshift({ id: "p" + Date.now(), src: await readFileAsDataUrl(photoFile), caption });
  }
  saveState();
  e.target.reset();
  renderAll();
  renderAdminLists();
});

document.getElementById("add-doc-form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const kind = document.getElementById("doc-type").value;
  const title = document.getElementById("doc-title").value.trim();
  const note = document.getElementById("doc-note").value.trim();
  if (kind === "legal") state.legalDocs.unshift({ id: "l" + Date.now(), title, note });
  else state.forms.unshift({ id: "f" + Date.now(), title, note });
  saveState();
  e.target.reset();
  renderDocs();
  renderAdminLists();
});

document.getElementById("export-json-btn")?.addEventListener("click", () => {
  const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = "data-to-dan-pho-7.json";
  a.click();
  URL.revokeObjectURL(url);
});

document.getElementById("import-json-input")?.addEventListener("change", async (e) => {
  const f = e.target.files?.[0];
  if (!f) return;
  try {
    const parsed = JSON.parse(await f.text());
    state = { ...structuredClone(DEFAULT_DATA), ...parsed };
    saveState();
    renderAll();
    renderAdminLists();
    alert("Đã nhập dữ liệu thành công.");
  } catch {
    alert("File JSON không hợp lệ.");
  }
});

document.getElementById("reset-default-btn")?.addEventListener("click", () => {
  if (!confirm("Khôi phục toàn bộ nội dung về mặc định?")) return;
  state = structuredClone(DEFAULT_DATA);
  saveState();
  renderAll();
  renderAdminLists();
});

renderAll();

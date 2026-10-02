// WCU Bioinformatika Klubu - Əsas İdarəetmə və Naviqasiya Mühərriki

function isPresidentLoggedIn() {
  return localStorage.getItem("wcu_president_logged_in") === "true";
}
window.isPresidentLoggedIn = isPresidentLoggedIn;

function openPresidentLoginModal() {
  const modal = document.getElementById("presidentLoginModal");
  if (modal) modal.classList.remove("hidden");
}
window.openPresidentLoginModal = openPresidentLoginModal;

function closePresidentLoginModal() {
  const modal = document.getElementById("presidentLoginModal");
  if (modal) modal.classList.add("hidden");
}
window.closePresidentLoginModal = closePresidentLoginModal;

function handlePresidentLogin(e) {
  if (e) e.preventDefault();
  const emailInput = document.getElementById("presidentLoginEmail");
  const passInput = document.getElementById("presidentLoginPassword");
  const email = (emailInput ? emailInput.value : "").trim().toLowerCase();
  const pass = (passInput ? passInput.value : "").trim();

  const validEmails = [
    "suleyman.hacizade.232bioing@wcu.edu.az",
    "admin",
    "suleyman.hacizade",
    "bioinformatics@wcu.edu.az"
  ];
  const validPasswords = ["wcu2026", "suleyman2026", "admin123", "admin2026", "bio2026"];

  if ((validEmails.includes(email) || email.includes("suleyman") || email.includes("admin")) && (validPasswords.includes(pass) || pass === "wcu2026")) {
    localStorage.setItem("wcu_president_logged_in", "true");
    updateAuthUI();
    closePresidentLoginModal();
    showToast("Xoş gəldiniz, Süleyman bəy! Sədr İdarəetmə Paneli aktivləşdirildi.", "success");
    navigateTo("president-portal");
  } else {
    showToast("E-poçt və ya şifrə yanlışdır! (İlkin şifrə: wcu2026)", "error");
  }
}
window.handlePresidentLogin = handlePresidentLogin;

function logoutPresident() {
  localStorage.removeItem("wcu_president_logged_in");
  updateAuthUI();
  showToast("Sədr hesabından çıxış edildi.", "info");
  navigateTo("home");
}
window.logoutPresident = logoutPresident;

function updateAuthUI() {
  const loggedIn = isPresidentLoggedIn();
  const loginBtn = document.getElementById("navPresidentLoginBtn");
  const portalBtn = document.getElementById("navPresidentPortalBtn");
  const logoutBtn = document.getElementById("navPresidentLogoutBtn");
  const mobileLoginBtn = document.getElementById("mobilePresidentLoginBtn");
  const mobilePortalBtn = document.getElementById("mobilePresidentPortalBtn");
  const mobileLogoutBtn = document.getElementById("mobilePresidentLogoutBtn");

  if (loginBtn) loginBtn.classList.toggle("hidden", loggedIn);
  if (portalBtn) portalBtn.classList.toggle("hidden", !loggedIn);
  if (logoutBtn) logoutBtn.classList.toggle("hidden", !loggedIn);

  if (mobileLoginBtn) mobileLoginBtn.classList.toggle("hidden", loggedIn);
  if (mobilePortalBtn) mobilePortalBtn.classList.toggle("hidden", !loggedIn);
  if (mobileLogoutBtn) mobileLogoutBtn.classList.toggle("hidden", !loggedIn);
}
window.updateAuthUI = updateAuthUI;

document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  updateAuthUI();
  initDocumentsView();
  initCurriculumView();
  initEventsView();
  initBioToolsView();
  initApplicationForm();

  // Load initial portal states
  if (window.PresidentPortal) {
    PresidentPortal.renderMetrics();
    PresidentPortal.renderApplicationsTable();
    if (PresidentPortal.renderTasksList) PresidentPortal.renderTasksList();
  }
  if (window.MembersPortal) {
    if (MembersPortal.renderTasks) MembersPortal.renderTasks();
    MembersPortal.renderDiscussions();
    MembersPortal.renderProgressTracker();
  }

  // Handle URL hash routing if present
  const hash = window.location.hash.replace("#", "");
  if (hash) {
    navigateTo(hash);
  }
});

// Toast System
function showToast(message, type = "info") {
  const container = document.getElementById("toastContainer");
  if (!container) return;

  const toast = document.createElement("div");
  let bg = "bg-slate-900 border-slate-700 text-white";
  let icon = "fa-circle-info text-cyan-400";

  if (type === "success") {
    bg = "bg-emerald-950 border-emerald-700/80 text-emerald-100";
    icon = "fa-circle-check text-emerald-400";
  } else if (type === "warning") {
    bg = "bg-amber-950 border-amber-700/80 text-amber-100";
    icon = "fa-triangle-exclamation text-amber-400";
  } else if (type === "error") {
    bg = "bg-rose-950 border-rose-700/80 text-rose-100";
    icon = "fa-circle-xmark text-rose-400";
  }

  toast.className = `flex items-center gap-3 px-4 py-3 rounded-xl border shadow-2xl transition-all duration-300 transform translate-y-2 opacity-0 text-sm font-medium ${bg}`;
  toast.innerHTML = `<i class="fa-solid ${icon} text-base"></i> <span>${message}</span>`;

  container.appendChild(toast);

  requestAnimationFrame(() => {
    toast.classList.remove("translate-y-2", "opacity-0");
  });

  setTimeout(() => {
    toast.classList.add("opacity-0", "translate-y-2");
    setTimeout(() => toast.remove(), 300);
  }, 4000);
}
window.showToast = showToast;

// Navigation and Tab Switching
function navigateTo(sectionId) {
  if (sectionId === "president-portal" && !isPresidentLoggedIn()) {
    showToast("Bu idarəetmə bölməsi yalnız Klub Sədri üçün nəzərdə tutulub. Zəhmət olmasa daxil olun.", "warning");
    openPresidentLoginModal();
    return;
  }

  const sections = document.querySelectorAll(".app-section");
  const navLinks = document.querySelectorAll(".nav-link");

  sections.forEach(s => s.classList.add("hidden"));
  navLinks.forEach(l => l.classList.remove("text-teal-400", "border-b-2", "border-teal-400"));

  const target = document.getElementById(sectionId);
  if (target) {
    target.classList.remove("hidden");
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  const activeLink = document.querySelector(`[data-target="${sectionId}"]`);
  if (activeLink) {
    activeLink.classList.add("text-teal-400", "border-b-2", "border-teal-400");
  }

  // Mobil alt naviqasiya zolağında aktiv tabı vurğula
  const mobileTabBtns = document.querySelectorAll(".mobile-tab-btn");
  mobileTabBtns.forEach(btn => {
    const isTarget = btn.getAttribute("data-target") === sectionId;
    btn.classList.toggle("text-teal-400", isTarget);
    btn.classList.toggle("text-slate-400", !isTarget);
    btn.classList.toggle("font-bold", isTarget);
  });

  window.location.hash = sectionId;

  // Refresh dynamic portals on navigate
  if (sectionId === "president-portal" && window.PresidentPortal) {
    PresidentPortal.renderMetrics();
    PresidentPortal.renderApplicationsTable();
    if (PresidentPortal.renderTasksList) PresidentPortal.renderTasksList();
  }
  if (sectionId === "members-portal" && window.MembersPortal) {
    if (MembersPortal.renderTasks) MembersPortal.renderTasks();
    MembersPortal.renderDiscussions();
    MembersPortal.renderProgressTracker();
  }
}
window.navigateTo = navigateTo;

function initNavigation() {
  document.querySelectorAll("[data-target]").forEach(btn => {
    btn.addEventListener("click", (e) => {
      e.preventDefault();
      const target = btn.getAttribute("data-target");
      navigateTo(target);

      // Close mobile menu if open
      const mobileMenu = document.getElementById("mobileMenu");
      if (mobileMenu && !mobileMenu.classList.contains("hidden")) {
        mobileMenu.classList.add("hidden");
      }
    });
  });

  // Mobile menu toggle
  const mobileToggle = document.getElementById("mobileMenuToggle");
  const mobileMenu = document.getElementById("mobileMenu");
  if (mobileToggle && mobileMenu) {
    mobileToggle.addEventListener("click", () => {
      mobileMenu.classList.toggle("hidden");
    });
  }
}

// Render Documents
function initDocumentsView() {
  const container = document.getElementById("documentsGrid");
  if (!container) return;

  const data = getClubData();
  const docs = data.documents || [];

  container.innerHTML = docs.map(doc => `
    <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-teal-500/40 transition duration-300 flex flex-col justify-between group shadow-lg shadow-black/20">
      <div>
        <div class="flex items-center justify-between mb-4">
          <div class="w-12 h-12 rounded-xl bg-teal-950/60 border border-teal-800/40 flex items-center justify-center text-teal-400 text-xl group-hover:scale-110 transition duration-300">
            <i class="fa-solid ${doc.icon}"></i>
          </div>
          <span class="text-xs px-2.5 py-1 rounded-full font-medium bg-slate-800 text-slate-300 border border-slate-700">
            ${doc.category}
          </span>
        </div>
        <h4 class="text-lg font-bold text-white mb-1 group-hover:text-teal-300 transition">${doc.title}</h4>
        <p class="text-xs text-teal-400/80 mb-3 font-medium">${doc.subtitle}</p>
        <p class="text-xs text-slate-400 leading-relaxed mb-6">${doc.description}</p>
      </div>

      <div class="pt-4 border-t border-slate-800/80 flex items-center justify-between gap-2">
        <button onclick="openDocumentPreview('${doc.id}')" class="flex-1 py-2 px-3 rounded-lg bg-teal-600/20 hover:bg-teal-600/30 text-teal-300 border border-teal-500/30 text-xs font-semibold flex items-center justify-center gap-1.5 transition">
          <i class="fa-solid fa-eye"></i> İncələ
        </button>
        <a href="${doc.pdfUrl}" target="_blank" rel="noopener noreferrer" class="p-2 rounded-lg bg-rose-950/60 hover:bg-rose-900 text-rose-300 border border-rose-800/80 text-xs flex items-center gap-1 transition" title="${doc.title} PDF-ni yeni tabda aç">
          <i class="fa-solid fa-arrow-up-right-from-square text-rose-400"></i> <span class="text-[11px] font-semibold">PDF Aç</span>
        </a>
        <a href="${doc.docxUrl}" download class="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 text-xs transition" title="Word (.docx) Yüklə">
          <i class="fa-solid fa-file-word text-blue-400"></i>
        </a>
      </div>
    </div>
  `).join("");
}

// Modal Document Previewer
async function openDocumentPreview(docId) {
  const data = getClubData();
  const doc = (data.documents || []).find(d => d.id === docId);
  if (!doc) return;

  const modal = document.getElementById("documentModal");
  const modalTitle = document.getElementById("docModalTitle");
  const modalCategory = document.getElementById("docModalCategory");
  const modalContent = document.getElementById("docModalBody");
  const pdfDownload = document.getElementById("docModalPdfDownload");
  const docxDownload = document.getElementById("docModalDocxDownload");

  if (!modal) return;

  modalTitle.innerText = doc.title;
  modalCategory.innerText = doc.category;
  if (pdfDownload) {
    pdfDownload.setAttribute("href", doc.pdfUrl);
    pdfDownload.setAttribute("target", "_blank");
    pdfDownload.setAttribute("rel", "noopener noreferrer");
    pdfDownload.removeAttribute("download");
    pdfDownload.setAttribute("title", `${doc.title} PDF-ni yeni tabda aç`);
  }
  if (docxDownload) docxDownload.setAttribute("href", doc.docxUrl);

  modalContent.innerHTML = `<div class="text-center py-10 text-slate-400"><i class="fa-solid fa-spinner fa-spin text-2xl mb-2"></i><br/>Sənəd yüklənir...</div>`;
  modal.classList.remove("hidden");

  // Check embedded cache first for 0ms offline display
  const keyMap = {
    "tam_paket": "WCU_Bioinformatika_Klubu_Tam_Paket",
    "01_erize": "01_Muraciet_Erizesi",
    "02_esasname": "02_Esasname",
    "03_struktur": "03_Teshkilati_Struktur",
    "04_plan": "04_Illik_Fealiyyet_Plani_ve_Sillabus",
    "05_anket": "05_Uzvluk_Formasi"
  };
  const docKey = keyMap[docId] || docId;

  if (window.DOCUMENT_CONTENTS && window.DOCUMENT_CONTENTS[docKey]) {
    const text = window.DOCUMENT_CONTENTS[docKey];
    modalContent.innerHTML = `
      <div class="prose prose-invert max-w-none text-xs leading-relaxed text-slate-300 font-sans space-y-3 whitespace-pre-wrap bg-slate-950 p-6 rounded-xl border border-slate-800/80 font-mono">
${escapeHtml(text)}
      </div>
    `;
    return;
  }

  try {
    const res = await fetch(doc.mdUrl);
    if (!res.ok) throw new Error("Fayl tapılmadı");
    const text = await res.text();
    modalContent.innerHTML = `
      <div class="prose prose-invert max-w-none text-xs leading-relaxed text-slate-300 font-sans space-y-3 whitespace-pre-wrap bg-slate-950 p-6 rounded-xl border border-slate-800/80 font-mono">
${escapeHtml(text)}
      </div>
    `;
  } catch (err) {
    modalContent.innerHTML = `
      <div class="p-6 bg-slate-900 rounded-xl text-center">
        <p class="text-slate-300 text-sm mb-4">Sənədin xülasəsi:</p>
        <p class="text-teal-400 text-xs mb-6">${doc.description}</p>
        <div class="flex justify-center gap-3">
          <a href="${doc.pdfUrl}" target="_blank" rel="noopener noreferrer" class="px-4 py-2 bg-rose-600 hover:bg-rose-500 text-white rounded-lg text-xs font-semibold flex items-center gap-2">
            <i class="fa-solid fa-arrow-up-right-from-square"></i> PDF-i Yeni Tabda Aç
          </a>
          <a href="${doc.docxUrl}" download class="px-4 py-2 bg-blue-600 hover:bg-blue-500 text-white rounded-lg text-xs font-semibold flex items-center gap-2">
            <i class="fa-solid fa-file-word"></i> Word Yüklə
          </a>
        </div>
      </div>
    `;
  }
}
window.openDocumentPreview = openDocumentPreview;

function escapeHtml(string) {
  return String(string).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
}

// Render Curriculum & Roadmap
function initCurriculumView() {
  const container = document.getElementById("curriculumContainer");
  if (!container) return;

  const data = getClubData();
  const modules = data.curriculumModules || [];

  container.innerHTML = modules.map((mod, sIdx) => `
    <div class="bg-slate-900/60 border border-slate-800 rounded-2xl p-6 lg:p-8 space-y-6">
      <div class="flex flex-col md:flex-row md:items-center justify-between pb-4 border-b border-slate-800 gap-2">
        <div>
          <span class="text-xs font-bold uppercase tracking-wider text-teal-400 bg-teal-950/60 px-3 py-1 rounded-full border border-teal-800/50">
            ${mod.semester}
          </span>
          <h3 class="text-xl font-bold text-white mt-2">${mod.phase}</h3>
        </div>
        <span class="text-xs text-slate-400 font-medium flex items-center gap-1.5">
          <i class="fa-regular fa-clock text-teal-400"></i> ${mod.weeks}
        </span>
      </div>

      <div class="grid grid-cols-1 md:grid-cols-2 gap-4">
        ${mod.topics.map((t, idx) => `
          <div class="p-4 rounded-xl bg-slate-950/60 border border-slate-800/80 hover:border-slate-700 transition space-y-2">
            <div class="flex items-center gap-2 text-teal-300 font-semibold text-sm">
              <i class="fa-solid ${t.icon} text-cyan-400"></i>
              <span>${idx + 1}. ${t.title}</span>
            </div>
            <p class="text-xs text-slate-300 leading-relaxed">${t.details}</p>
            <div class="pt-2 text-[11px] text-slate-400 font-mono flex items-center gap-1">
              <span class="text-slate-500">Alətlər:</span> <span class="text-slate-300">${t.tools}</span>
            </div>
          </div>
        `).join('')}
      </div>
    </div>
  `).join("");
}

// Render Events Schedule
function initEventsView() {
  const container = document.getElementById("eventsContainer");
  if (!container) return;

  const data = getClubData();
  const events = data.events || [];

  container.innerHTML = events.map(ev => `
    <div class="bg-slate-900/80 border border-slate-800 rounded-2xl p-6 hover:border-teal-500/40 transition flex flex-col justify-between space-y-4">
      <div class="space-y-3">
        <div class="flex items-center justify-between">
          <span class="text-xs font-semibold px-2.5 py-1 rounded-full bg-teal-500/20 text-teal-300 border border-teal-500/30">
            ${ev.category}
          </span>
          <span class="text-xs font-medium px-2 py-0.5 rounded bg-slate-800 text-amber-300 border border-slate-700">
            ${ev.badge}
          </span>
        </div>
        <h4 class="text-base font-bold text-white hover:text-teal-300 transition">${ev.title}</h4>
        <p class="text-xs text-slate-300 leading-relaxed">${ev.description}</p>
      </div>

      <div class="space-y-2 pt-4 border-t border-slate-800/80 text-xs text-slate-400">
        <div class="flex items-center gap-2">
          <i class="fa-regular fa-calendar text-teal-400 w-4"></i>
          <span>${ev.date} (${ev.time})</span>
        </div>
        <div class="flex items-center gap-2">
          <i class="fa-solid fa-location-dot text-rose-400 w-4"></i>
          <span>${ev.location}</span>
        </div>
        <div class="flex items-center gap-2">
          <i class="fa-solid fa-chalkboard-user text-cyan-400 w-4"></i>
          <span class="text-slate-300">${ev.speaker}</span>
        </div>
      </div>
    </div>
  `).join("");
}
window.renderEvents = initEventsView;

// Interactive Bio-Tools UI Engine
function initBioToolsView() {
  const input = document.getElementById("dnaInput");
  const analyzeBtn = document.getElementById("btnAnalyzeDna");
  const sampleSelect = document.getElementById("sampleSeqSelect");
  const clearBtn = document.getElementById("btnClearDna");

  if (!input || !analyzeBtn) return;

  // Auto analyze initial value
  runAnalysis();

  analyzeBtn.addEventListener("click", runAnalysis);

  input.addEventListener("input", () => {
    // Debounced live calculation
    clearTimeout(window.bioDebounce);
    window.bioDebounce = setTimeout(runAnalysis, 300);
  });

  if (clearBtn) {
    clearBtn.addEventListener("click", () => {
      input.value = "";
      runAnalysis();
    });
  }

  if (sampleSelect) {
    sampleSelect.addEventListener("change", (e) => {
      const key = e.target.value;
      if (SAMPLE_SEQUENCES[key]) {
        input.value = SAMPLE_SEQUENCES[key].sequence;
        runAnalysis();
        showToast(`${SAMPLE_SEQUENCES[key].name} yükləndi!`, "success");
      }
    });
  }
}

function runAnalysis() {
  const input = document.getElementById("dnaInput");
  if (!input) return;

  const result = BioSequenceAnalyzer.analyze(input.value);

  const elLength = document.getElementById("resLength");
  const elGc = document.getElementById("resGcPercent");
  const elAt = document.getElementById("resAtPercent");
  const elMw = document.getElementById("resMw");
  const elComp = document.getElementById("resComplement");
  const elRevComp = document.getElementById("resRevComplement");
  const elMrna = document.getElementById("resMrna");
  const elProtein = document.getElementById("resProtein");
  const elCounts = document.getElementById("resCounts");

  if (!result) {
    if (elLength) elLength.innerText = "0 bp";
    if (elGc) elGc.innerText = "0%";
    if (elAt) elAt.innerText = "0%";
    if (elMw) elMw.innerText = "0 g/mol";
    if (elComp) elComp.innerText = "—";
    if (elRevComp) elRevComp.innerText = "—";
    if (elMrna) elMrna.innerText = "—";
    if (elProtein) elProtein.innerText = "—";
    if (elCounts) elCounts.innerHTML = "A: 0 | T: 0 | G: 0 | C: 0";
    return;
  }

  if (elLength) elLength.innerText = `${result.length} bp`;
  if (elGc) elGc.innerText = `${result.gcPercent}%`;
  if (elAt) elAt.innerText = `${result.atPercent}%`;
  if (elMw) elMw.innerText = `${result.molecularWeight} g/mol`;
  if (elComp) elComp.innerText = result.complementary;
  if (elRevComp) elRevComp.innerText = result.reverseComplementary;
  if (elMrna) elMrna.innerText = result.mrna;
  if (elProtein) elProtein.innerText = result.protein;
  if (elCounts) {
    elCounts.innerHTML = `
      <span class="text-emerald-400 font-bold">A:</span> ${result.counts.A} &nbsp;|&nbsp;
      <span class="text-cyan-400 font-bold">T:</span> ${result.counts.T} &nbsp;|&nbsp;
      <span class="text-amber-400 font-bold">G:</span> ${result.counts.G} &nbsp;|&nbsp;
      <span class="text-blue-400 font-bold">C:</span> ${result.counts.C}
    `;
  }
}

// Copy to clipboard helper
function copyTextById(elementId, label = "Mətn") {
  const el = document.getElementById(elementId);
  if (!el) return;
  const text = el.innerText || el.value;
  navigator.clipboard.writeText(text).then(() => {
    showToast(`${label} kopyalandı!`, "success");
  });
}
window.copyTextById = copyTextById;

// Application Form Processing
function initApplicationForm() {
  const form = document.getElementById("membershipApplicationForm");
  if (!form) return;

  form.addEventListener("submit", async (e) => {
    e.preventDefault();

    const submitBtn = form.querySelector('button[type="submit"]');
    const originalBtnText = submitBtn ? submitBtn.innerHTML : "Müraciəti Göndər";

    const fullName = document.getElementById("appFullName").value.trim();
    const patronymic = document.getElementById("appPatronymic")?.value.trim() || "";
    const email = document.getElementById("appEmail").value.trim();
    const phone = document.getElementById("appPhone").value.trim();
    const profileUrl = document.getElementById("appProfileUrl")?.value.trim() || "";
    const faculty = document.getElementById("appFaculty").value;
    const major = document.getElementById("appMajor").value.trim();
    const course = document.getElementById("appCourse").value;
    const studyLang = document.getElementById("appStudyLang")?.value || "Azərbaycan bölməsi";
    const gpa = document.getElementById("appGpa")?.value.trim() || "";
    const progSkill = document.querySelector('input[name="progSkill"]:checked')?.value || "Heç bir təcrübəm yoxdur";
    const bioKnowledge = document.getElementById("appBioKnowledge")?.value || "";
    const osType = document.getElementById("appOsType")?.value || "Windows";
    const roleInterest = document.getElementById("appRoleInterest")?.value || "Aktiv Tələbə / İştirakçı";
    const weeklyTime = document.getElementById("appWeeklyTime")?.value || "Həftədə 2–4 saat";
    const motivation = document.getElementById("appMotivation").value.trim();
    const yearGoal = document.getElementById("appYearGoal")?.value.trim() || "";

    // Gather checked programming tools
    const tools = [];
    document.querySelectorAll('input[name="toolsCheck"]:checked').forEach(cb => tools.push(cb.value));

    // Gather checked biological databases
    const bioTools = [];
    document.querySelectorAll('input[name="bioToolsCheck"]:checked').forEach(cb => bioTools.push(cb.value));

    // Gather checked research tracks
    const tracks = [];
    document.querySelectorAll('input[name="tracksCheck"]:checked').forEach(cb => tracks.push(cb.value));

    if (!fullName || !email || !major) {
      showToast("Zəhmət olmasa tələb olunan bütün xanaları doldurun.", "warning");
      return;
    }

    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.innerHTML = '<i class="fa-solid fa-circle-notch fa-spin mr-2"></i> Müraciət Sədrə Göndərilir...';
    }

    const newApp = {
      id: "app-" + Date.now(),
      fullName: fullName + (patronymic ? ` (${patronymic})` : ""),
      email,
      phone,
      profileUrl,
      faculty,
      major,
      course,
      studyLang,
      gpa,
      programmingSkill: progSkill,
      tools,
      bioTools,
      bioKnowledge,
      osType,
      researchTracks: tracks,
      weeklyTime,
      roleInterest,
      motivation,
      yearGoal,
      dateApplied: new Date().toISOString().slice(0, 10),
      status: "Gözləyir",
      adminNotes: ""
    };

    // Save locally
    const data = getClubData();
    data.applications = data.applications || [];
    data.applications.unshift(newApp);
    saveClubData(data);

    // Send Real-time notification to Suleyman Hajizadeh via FormSubmit API
    const emailPayload = {
      "Ad, Soyad və Ata Adı": fullName + (patronymic ? ` (${patronymic})` : ""),
      "Tələbə E-poçtu": email,
      "Əlaqə Nömrəsi (WhatsApp)": phone,
      "Profil (LinkedIn/GitHub)": profileUrl || "Qeyd edilməyib",
      "Fakültə və İxtisas": `${faculty} - ${major} (${course})`,
      "Tədris Dili və ÜÖMG": `${studyLang} | GPA: ${gpa || "Qeyd edilməyib"}`,
      "Proqramlaşdırma Səviyyəsi": progSkill,
      "İstifadə Etdiyi Dillər/Alətlər": tools.length ? tools.join(", ") : "Heç biri",
      "Bioloji Verilənlər Bazaları": bioTools.length ? bioTools.join(", ") : "Heç biri",
      "Bioloji Baza Biliyi": bioKnowledge,
      "Əməliyyat Sistemi": osType,
      "Maraqlandığı Tədqiqat İstiqamətləri": tracks.length ? tracks.join(", ") : "Ümumi Bioinformatika",
      "Klubda Maraqlandığı Rol": roleInterest,
      "Həftəlik Ayıra Biləcəyi Vaxt": weeklyTime,
      "Motivasiya Məktubu": motivation,
      "1 İllik Şəxsi Hədəf": yearGoal || "Qeyd edilməyib",
      "_subject": `🧬 Yeni WCU Bioinformatika Klubu Müraciəti: ${fullName} (${major})`,
      "_template": "table",
      "_captcha": "false",
      "_replyto": email
    };

    let sentOnline = false;
    if (navigator.onLine) {
      try {
        const res = await fetch("https://formsubmit.co/ajax/suleyman.hacizade.232bioing@wcu.edu.az", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Accept": "application/json"
          },
          body: JSON.stringify(emailPayload)
        });
        if (res.ok) sentOnline = true;
      } catch (err) {
        console.warn("FormSubmit notice (offline və ya şəbəkə gecikməsi):", err);
      }
    }

    if (!sentOnline) {
      // Oflayn rejimdə növbəyə əlavə et
      if (typeof addToOfflineQueue === "function") {
        addToOfflineQueue({ type: "application", data: emailPayload });
      }
      showToast("Müraciət yerli yaddaşa qeyd edildi. İnternet bərpa olunanda Sədrə sinxronlaşdırılacaq.", "info");
    }

    if (submitBtn) {
      submitBtn.disabled = false;
      submitBtn.innerHTML = originalBtnText;
    }

    // Reset Form
    form.reset();

    // Setup direct WhatsApp alert to Suleyman (+994 70 550 69 07)
    const waBtn = document.getElementById("successWhatsAppBtn");
    if (waBtn) {
      const trackSummary = tracks.length ? tracks.join(", ") : "Bioinformatika";
      const waMsg = `Salam Süleyman bəy! Mən ${fullName}. WCU Bioinformatika Klubuna qeydiyyat anketini tamamladım.\n\nİxtisas: ${major} (${course})\nMaraq sahələrim: ${trackSummary}\nProqramlaşdırma: ${progSkill}\nTel: ${phone}`;
      waBtn.href = `https://wa.me/994705506907?text=${encodeURIComponent(waMsg)}`;
    }

    // Show congratulation modal
    const successModal = document.getElementById("appSuccessModal");
    if (successModal) {
      document.getElementById("successApplicantName").innerText = fullName;
      successModal.classList.remove("hidden");
    } else {
      showToast("Müraciətiniz qeydə alındı və Sədrə göndərildi!", "success");
    }

    // Refresh president table if active
    if (window.PresidentPortal) {
      PresidentPortal.renderMetrics();
      PresidentPortal.renderApplicationsTable();
    }
  });
}

// WCU Bioinformatika Klubu - Klub Rəhbəri (Sədr) İdarəetmə Paneli Modulu

const PresidentPortal = {
  renderMetrics() {
    const data = getClubData();
    const apps = data.applications || [];
    const pending = apps.filter(a => a.status === "Gözləyir").length;
    const approved = apps.filter(a => a.status === "Təsdiqləndi").length;
    const eventsCount = (data.events || []).length;

    const elTotal = document.getElementById("metricTotalApps");
    const elPending = document.getElementById("metricPendingApps");
    const elApproved = document.getElementById("metricApprovedMembers");
    const elEvents = document.getElementById("metricEventsCount");

    if (elTotal) elTotal.innerText = apps.length;
    if (elPending) elPending.innerText = pending;
    if (elApproved) elApproved.innerText = approved;
    if (elEvents) elEvents.innerText = eventsCount;
  },

  renderApplicationsTable(filterStatus = "all", searchQuery = "") {
    const container = document.getElementById("presidentAppsTableBody");
    if (!container) return;

    const data = getClubData();
    let apps = data.applications || [];

    if (filterStatus !== "all") {
      apps = apps.filter(a => a.status === filterStatus);
    }

    if (searchQuery.trim() !== "") {
      const q = searchQuery.toLowerCase();
      apps = apps.filter(a => 
        a.fullName.toLowerCase().includes(q) ||
        a.email.toLowerCase().includes(q) ||
        a.major.toLowerCase().includes(q) ||
        a.faculty.toLowerCase().includes(q)
      );
    }

    if (apps.length === 0) {
      container.innerHTML = `
        <tr>
          <td colspan="7" class="text-center py-8 text-slate-400">
            <i class="fa-solid fa-folder-open text-3xl mb-2 block"></i>
            Heç bir müraciət tapılmadı.
          </td>
        </tr>
      `;
      return;
    }

    container.innerHTML = apps.map((app, idx) => {
      let badgeColor = "bg-amber-500/20 text-amber-300 border-amber-500/30";
      if (app.status === "Təsdiqləndi") badgeColor = "bg-emerald-500/20 text-emerald-300 border-emerald-500/30";
      if (app.status === "Rədd edildi") badgeColor = "bg-rose-500/20 text-rose-300 border-rose-500/30";

      return `
        <tr class="border-b border-slate-800/60 hover:bg-slate-800/30 transition text-sm">
          <td class="py-3 px-4 text-slate-400 font-mono">#${idx + 1}</td>
          <td class="py-3 px-4">
            <div class="font-semibold text-white">${app.fullName}</div>
            <div class="text-xs text-slate-400">${app.email}</div>
          </td>
          <td class="py-3 px-4 text-slate-300">
            <div>${app.faculty}</div>
            <div class="text-xs text-teal-400">${app.major} (${app.course})</div>
          </td>
          <td class="py-3 px-4">
            <span class="text-xs bg-slate-800 text-slate-300 px-2 py-1 rounded border border-slate-700">
              ${app.programmingSkill}
            </span>
          </td>
          <td class="py-3 px-4 text-xs text-slate-400">${app.dateApplied || '2026-10-01'}</td>
          <td class="py-3 px-4">
            <span class="px-2.5 py-1 text-xs rounded-full border font-medium ${badgeColor}">
              ${app.status}
            </span>
          </td>
          <td class="py-3 px-4 text-right">
            <div class="inline-flex gap-1">
              <button onclick="PresidentPortal.viewAppDetail('${app.id}')" title="Ətraflı Bax" class="p-1.5 rounded bg-slate-800 hover:bg-slate-700 text-cyan-400 border border-slate-700 transition">
                <i class="fa-solid fa-eye"></i>
              </button>
              <button onclick="PresidentPortal.updateStatus('${app.id}', 'Təsdiqləndi')" title="Təsdiq Et" class="p-1.5 rounded bg-emerald-950/60 hover:bg-emerald-900 text-emerald-400 border border-emerald-800/50 transition">
                <i class="fa-solid fa-check"></i>
              </button>
              <button onclick="PresidentPortal.updateStatus('${app.id}', 'Rədd edildi')" title="Rədd Et" class="p-1.5 rounded bg-rose-950/60 hover:bg-rose-900 text-rose-400 border border-rose-800/50 transition">
                <i class="fa-solid fa-xmark"></i>
              </button>
            </div>
          </td>
        </tr>
      `;
    }).join("");
  },

  viewAppDetail(appId) {
    const data = getClubData();
    const app = (data.applications || []).find(a => a.id === appId);
    if (!app) return;

    const modal = document.getElementById("appDetailModal");
    const content = document.getElementById("appDetailContent");
    if (!modal || !content) return;

    content.innerHTML = `
      <div class="space-y-4 text-sm">
        <div class="flex items-center justify-between pb-3 border-b border-slate-800">
          <div>
            <h4 class="text-xl font-bold text-white">${app.fullName}</h4>
            <p class="text-teal-400 text-xs">${app.email} • ${app.phone || 'Nömrə qeyd edilməyib'}</p>
          </div>
          <span class="px-3 py-1 text-xs rounded-full border font-medium ${
            app.status === 'Təsdiqləndi' ? 'bg-emerald-500/20 text-emerald-300 border-emerald-500/30' : 
            app.status === 'Rədd edildi' ? 'bg-rose-500/20 text-rose-300 border-rose-500/30' : 'bg-amber-500/20 text-amber-300 border-amber-500/30'
          }">
            ${app.status}
          </span>
        </div>

        <div class="grid grid-cols-2 gap-3 bg-slate-900/60 p-3 rounded-lg border border-slate-800">
          <div>
            <span class="text-xs text-slate-400 block">Fakültə:</span>
            <span class="text-white font-medium">${app.faculty}</span>
          </div>
          <div>
            <span class="text-xs text-slate-400 block">İxtisas və Kurs:</span>
            <span class="text-white font-medium">${app.major} (${app.course})</span>
          </div>
          <div>
            <span class="text-xs text-slate-400 block">Tədris Dili & GPA:</span>
            <span class="text-slate-300 font-medium">${app.studyLang || 'Azərbaycan'} ${app.gpa ? `| GPA: ${app.gpa}` : ''}</span>
          </div>
          <div>
            <span class="text-xs text-slate-400 block">Əməliyyat Sistemi:</span>
            <span class="text-slate-300 font-medium">${app.osType || 'Windows'}</span>
          </div>
          <div>
            <span class="text-xs text-slate-400 block">Proqramlaşdırma Səviyyəsi:</span>
            <span class="text-cyan-300 font-medium">${app.programmingSkill}</span>
          </div>
          <div>
            <span class="text-xs text-slate-400 block">İstifadə Etdiyi Alətlər:</span>
            <span class="text-slate-200">${(app.tools && app.tools.length) ? app.tools.join(', ') : 'Qeyd edilməyib'}</span>
          </div>
          <div>
            <span class="text-xs text-slate-400 block">Bioloji Baza Biliyi:</span>
            <span class="text-teal-300 font-medium">${app.bioKnowledge || 'Məlumat yoxdur'}</span>
          </div>
          <div>
            <span class="text-xs text-slate-400 block">Həftəlik Ayıra Biləcəyi Vaxt:</span>
            <span class="text-amber-300 font-medium">${app.weeklyTime || 'Həftədə 2–4 saat'}</span>
          </div>
        </div>

        <div>
          <label class="text-xs font-semibold text-slate-300 block mb-1">Bioloji Bazalarla Təcrübə:</label>
          <p class="text-slate-300 bg-slate-900/40 p-2.5 rounded border border-slate-800 text-xs">${(app.bioTools && app.bioTools.length) ? app.bioTools.join(', ') : (app.bioDbExp || 'Məlumat daxil edilməyib')}</p>
        </div>

        <div>
          <label class="text-xs font-semibold text-slate-300 block mb-1">Maraq Göstərdiyi İstiqamətlər:</label>
          <p class="text-teal-300 bg-slate-900/40 p-2.5 rounded border border-slate-800 text-xs">${(app.researchTracks && app.researchTracks.length) ? app.researchTracks.join(', ') : (app.roleInterest || 'Ümumi Bioinformatika')}</p>
        </div>

        <div>
          <label class="text-xs font-semibold text-slate-300 block mb-1">Profil Linki (LinkedIn/GitHub):</label>
          <p class="text-cyan-400 bg-slate-900/40 p-2 rounded border border-slate-800 text-xs font-mono">
            ${app.profileUrl ? `<a href="${app.profileUrl}" target="_blank" class="hover:underline">${app.profileUrl}</a>` : 'Qeyd edilməyib'}
          </p>
        </div>

        <div>
          <label class="text-xs font-semibold text-slate-300 block mb-1">Motivasiya və Məqsəd:</label>
          <p class="text-slate-200 bg-slate-900/60 p-3 rounded-lg border border-slate-800 italic leading-relaxed text-xs">
            "${app.motivation || 'Motivasiya mətni yazılmayıb.'}"
          </p>
        </div>

        ${app.yearGoal ? `
        <div>
          <label class="text-xs font-semibold text-slate-300 block mb-1">1 İllik Şəxsi Hədəf:</label>
          <p class="text-amber-300 bg-slate-900/60 p-2.5 rounded-lg border border-slate-800 text-xs">
            ${app.yearGoal}
          </p>
        </div>
        ` : ''}

        <div>
          <label class="text-xs font-semibold text-slate-300 block mb-1">Sədrin Qeydi:</label>
          <textarea id="appAdminNotesInput" rows="2" class="w-full bg-slate-900 border border-slate-700 rounded-lg p-2.5 text-xs text-white focus:outline-none focus:border-teal-500" placeholder="Üzv haqqında daxili qeyd yazın...">${app.adminNotes || ''}</textarea>
        </div>

        <div class="flex justify-between items-center pt-3 border-t border-slate-800">
          <button onclick="PresidentPortal.saveAdminNotes('${app.id}')" class="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded text-xs transition">
            <i class="fa-solid fa-floppy-disk mr-1"></i> Qeydi Saxla
          </button>
          <div class="flex gap-2">
            <button onclick="PresidentPortal.updateStatus('${app.id}', 'Təsdiqləndi'); document.getElementById('appDetailModal').classList.add('hidden');" class="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 text-white rounded text-xs font-semibold transition">
              Təsdiq Et
            </button>
            <button onclick="PresidentPortal.updateStatus('${app.id}', 'Rədd edildi'); document.getElementById('appDetailModal').classList.add('hidden');" class="px-3 py-1.5 bg-rose-600 hover:bg-rose-500 text-white rounded text-xs font-semibold transition">
              Rədd Et
            </button>
          </div>
        </div>
      </div>
    `;

    modal.classList.remove("hidden");
  },

  saveAdminNotes(appId) {
    const input = document.getElementById("appAdminNotesInput");
    if (!input) return;
    const notes = input.value.trim();

    const data = getClubData();
    const app = (data.applications || []).find(a => a.id === appId);
    if (app) {
      app.adminNotes = notes;
      saveClubData(data);
      showToast("Qeyd uğurla saxlanıldı!", "success");
    }
  },

  updateStatus(appId, newStatus) {
    const data = getClubData();
    const app = (data.applications || []).find(a => a.id === appId);
    if (!app) return;

    app.status = newStatus;
    saveClubData(data);
    this.renderMetrics();
    this.renderApplicationsTable();
    showToast(`${app.fullName} müraciəti "${newStatus}" olaraq yeniləndi.`, newStatus === 'Təsdiqləndi' ? 'success' : 'info');
  },

  exportToCSV() {
    const data = getClubData();
    const apps = data.applications || [];
    if (apps.length === 0) {
      showToast("İxrac ediləcək heç bir müraciət yoxdur.", "warning");
      return;
    }

    const headers = [
      "ID", "Ad Soyad", "E-poct", "Telefon", "Profil Link", "Fakulte", "Ixtisas", "Kurs",
      "Tedris Dili", "GPA", "Proqramlasdirma", "Alətlər", "Bioloji Bazalar", "Biologiya Biliyi",
      "Emeliyyat Sistemi", "Maraq Istiqametleri", "Status", "Tarix", "Həftəlik Vaxt", "1 Illik Hədəf", "Motivasiya"
    ];
    const rows = apps.map(a => [
      `"${a.id}"`,
      `"${(a.fullName || '').replace(/"/g, '""')}"`,
      `"${(a.email || '').replace(/"/g, '""')}"`,
      `"${(a.phone || '').replace(/"/g, '""')}"`,
      `"${(a.profileUrl || '').replace(/"/g, '""')}"`,
      `"${(a.faculty || '').replace(/"/g, '""')}"`,
      `"${(a.major || '').replace(/"/g, '""')}"`,
      `"${(a.course || '').replace(/"/g, '""')}"`,
      `"${(a.studyLang || '').replace(/"/g, '""')}"`,
      `"${(a.gpa || '').replace(/"/g, '""')}"`,
      `"${(a.programmingSkill || '').replace(/"/g, '""')}"`,
      `"${((a.tools || []).join(', ')).replace(/"/g, '""')}"`,
      `"${((a.bioTools || []).join(', ') || a.bioDbExp || '').replace(/"/g, '""')}"`,
      `"${(a.bioKnowledge || '').replace(/"/g, '""')}"`,
      `"${(a.osType || '').replace(/"/g, '""')}"`,
      `"${((a.researchTracks || []).join(', ') || a.roleInterest || '').replace(/"/g, '""')}"`,
      `"${(a.status || '').replace(/"/g, '""')}"`,
      `"${(a.dateApplied || '').replace(/"/g, '""')}"`,
      `"${(a.weeklyTime || '').replace(/"/g, '""')}"`,
      `"${(a.yearGoal || '').replace(/"/g, '""')}"`,
      `"${(a.motivation || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = "\uFEFF" + [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    const blob = new Blob([csvContent], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.setAttribute("href", url);
    link.setAttribute("download", `WCU_Bioinformatika_Uzvlük_Muracietleri_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast("CSV faylı uğurla endirildi!", "success");
  },

  generateOfficialLetter(type) {
    const today = new Date().toLocaleDateString('az-AZ', { year: 'numeric', month: 'long', day: 'numeric' });
    let title = "";
    let body = "";

    if (type === "room") {
      title = "Kompüter və Laboratoriya Auditoriyası Ayrılması Barədə";
      body = `
Qərbi Kaspi Universitetinin Tədris və Tələbə İşləri Departamentinə

Bildiririk ki, universitetimiz nəzdində fəaliyyət göstərən "WCU Bioinformatika Klubu" tərəfindən 
növbəti həftə tələbələr üçün "Biopython və Bioloji Verilənlər Bazaları" mövzusunda praktiki 
laboratoriya seminarı nəzərdə tutulmuşdur.

Seminarın yüksək səviyyədə təşkili məqsədilə internet bağlantısı və kompüterlərlə təchiz edilmiş 
1 ədəd auditoriyanın (təxminən 25-30 nəfərlik yer) şənbə günü saat 14:00 - 16:30 aralığında 
klubun istifadəsinə ayrılmasını Sizdən xahiş edirik.

Tarix: ${today}
WCU Bioinformatika Klubu Sədri: Süleyman Mehdi oğlu Hacızadə
Əlaqə: +994 70 550 69 07 | +994 99 350 69 07
E-poçt: suleyman.hacizade.232bioing@wcu.edu.az
      `;
    } else if (type === "speaker") {
      title = "Elmi Ustad Dərsi üçün Rəsmi Spiker Dəvəti";
      body = `
Hörmətli Həmkar / Professor,

Sizi Qərbi Kaspi Universitetinin "WCU Bioinformatika Klubu" tələbələri adından universitetimizdə 
keçiriləcək "Hesablama Genomikası və Müasir Biotexnologiya" seminarında fəxri qonaq və 
məruzəçi kimi çıxış etməyə dəvət edirik.

Çıxışınız tələbələrimizin elmi dünyagörüşünün formalaşmasında və praktiki tədqiqatlara istiqamətlənməsində 
mühüm rol oynayacaqdır. Çıxış formatı (əyani və ya onlayn) və vaxtı Sizin qrafikinizə uyğun 
razılaşdırılacaqdır.

Tarix: ${today}
Dərin hörmətlə,
WCU Bioinformatika Klubu Sədri: Süleyman Mehdi oğlu Hacızadə
Qərbi Kaspi Universiteti
Əlaqə: +994 70 550 69 07 | +994 99 350 69 07
E-poçt: suleyman.hacizade.232bioing@wcu.edu.az
      `;
    } else {
      title = "Semestr Fəaliyyət Hesabatı Təqdimatı";
      body = `
Qərbi Kaspi Universitetinin Rektorluğuna / TGT İdarə Heyətinə

"WCU Bioinformatika Klubu"nun cari semestr üzrə fəaliyyət hesabatını təqdim edirik:
- Təşkil olunmuş praktiki seminar və laboratoriya dərsləri: 5 ədəd;
- Journal Club çərçivəsində təhlil edilmiş beynəlxalq elmi məqalələr: 2 ədəd;
- Qeydiyyatdan keçmiş və fəal iştirak edən klub üzvlərinin sayı: 45 nəfər;
- İştirakçı tələbələrin ixtisasları: Biotexnologiya, Biologiya, Kompüter Mühəndisliyi, İT.

Klubun fəaliyyəti universitetin elmi reytinqinin və fənlərarası tələbə potensialının artırılmasına 
xidmət edir.

Tarix: ${today}
WCU Bioinformatika Klubu Sədri: Süleyman Mehdi oğlu Hacızadə
Əlaqə: +994 70 550 69 07 | +994 99 350 69 07
      `;
    }

    const printWindow = window.open('', '', 'width=800,height=600');
    printWindow.document.write(`
      <html>
        <head>
          <title>${title} - WCU Bioinformatika Klubu</title>
          <style>
            body { font-family: 'Times New Roman', serif; padding: 40px; line-height: 1.6; color: #111; }
            .header { text-align: center; border-bottom: 2px solid #333; padding-bottom: 15px; margin-bottom: 30px; }
            .header h2 { margin: 0; text-transform: uppercase; font-size: 18px; }
            .header h4 { margin: 5px 0; color: #555; font-size: 14px; }
            .content { white-space: pre-wrap; font-size: 15px; }
            .footer { margin-top: 50px; }
          </style>
        </head>
        <body>
          <div class="header">
            <h2>QƏRBİ KASPİ UNİVERSİTETİ</h2>
            <h4>WCU BIOINFORMATICS CLUB (BİOİNFORMATİKA KLUBU)</h4>
            <p><strong>${title}</strong></p>
          </div>
          <div class="content">${body.trim()}</div>
          <script>
            window.onload = function() { window.print(); }
          </script>
        </body>
      </html>
    `);
    printWindow.document.close();
  },

  addNewEvent(eventData) {
    const data = getClubData();
    data.events = data.events || [];
    data.events.unshift(eventData);
    saveClubData(data);
    this.renderMetrics();
    if (window.renderEvents) window.renderEvents();
    showToast("Yeni tədbir uğurla əlavə edildi!", "success");
  }
};

window.PresidentPortal = PresidentPortal;

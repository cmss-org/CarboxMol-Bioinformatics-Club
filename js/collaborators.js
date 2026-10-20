// WCU Bioinformatika Klubu - Beynəlxalq Alimlər, Əməkdaşlar və Mentorlar Şəbəkəsi
// Tanınmış Bioinformatika, Struktur və Hesablama Biologiyası Alimləri ilə Əməkdaşlıq Sistemi

const INITIAL_COLLABORATORS = [
  {
    id: "garib-murshudov",
    name: "Prof. Qərib Mürşüdov (Garib Murshudov)",
    title: "Programme Leader (Group Leader), Computational Structural Biology Group",
    institution: "MRC Laboratory of Molecular Biology (LMB), Cambridge University",
    location: "Kembric, Böyük Britaniya (UK)",
    field: "Struktur Biologiyası",
    specialty: "Makromolekulyar Kristalloqrafiya, REFMAC5, Bayes Statistikası, Cryo-EM",
    badge: "Fəxri Qonaq Alim • Kembric",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/40",
    avatar: "assets/images/events/garib_murshudov_seminar_president.jpg",
    email: "garib@mrc-lmb.cam.ac.uk",
    labUrl: "https://www2.mrc-lmb.cam.ac.uk/group-leaders/m-to-o/g-murshudov/",
    scholarUrl: "https://scholar.google.com/citations?user=Y7qW4sEAAAAJ",
    clubStatus: "Aktiv Əməkdaşlıq (20 Oktyabr 2026-cı il seminarı keçirildi)",
    bio: "Kembric Universitetinin professoru, dünya şöhrətli azərbaycanlı alim. Zülal və RNT-lərin 3D atomar strukturunun təyini üçün REFMAC5 proqramının və Bayes statistikası alətlərinin müəllifidir.",
    cooperationAreas: [
      "Struktur biologiyası ustad dərsləri və seminarlar",
      "REFMAC5 və makromolekulyar zülal modelləşdirməsi",
      "Tələbələrin elmi məqalə və tədqiqat layihələrinə rəy"
    ]
  },
  {
    id: "david-baker",
    name: "Prof. David Baker (Nobel Laureatı 2024)",
    title: "Director of Institute for Protein Design (IPD), Professor of Biochemistry",
    institution: "University of Washington & Howard Hughes Medical Institute (HHMI)",
    location: "Sietl, ABŞ (USA)",
    field: "Struktur Biologiyası",
    specialty: "Hesablama Zülal Dizaynı, Rosetta, RoseTTAFold, De Novo Zülallar",
    badge: "Nobel Laureatı 2024",
    badgeColor: "bg-amber-500/20 text-amber-300 border-amber-500/40",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=davidbaker",
    email: "dabaker@uw.edu",
    labUrl: "https://www.bakerlab.org/",
    scholarUrl: "https://scholar.google.com/citations?user=aWn3h3sAAAAJ",
    clubStatus: "Tədris & Qlobal Əlaqə",
    bio: "2024-cü il Kimya üzrə Nobel Mükafatı laureatı. Təbiətdə mövcud olmayan tamamilə yeni zülalların kompüterdə dizaynı (Rosetta & RoseTTAFold) texnologiyasının banisi.",
    cooperationAreas: [
      "RoseTTAFold və de novo zülal dizaynı sillabusları",
      "Tələbələrin Rosetta commons tədris resurslarına inteqrasiyası",
      "Xərçəng və viruslara qarşı süni peptidlərin modelləşdirilməsi"
    ]
  },
  {
    id: "demis-john-deepmind",
    name: "Dr. Demis Hassabis & Dr. John Jumper (Nobel Laureatları 2024)",
    title: "CEO & Lead AI Scientist, AlphaFold Development Group",
    institution: "Google DeepMind",
    location: "London, Böyük Britaniya (UK)",
    field: "Süni İntellekt & AlphaFold",
    specialty: "Süni İntellekt, AlphaFold 2/3, 3D Zülal Qatlanması Proqnozu",
    badge: "Nobel Laureatı 2024 • AI",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=alphafolddeepmind",
    email: "alphafold@deepmind.com",
    labUrl: "https://deepmind.google/technologies/alphafold/",
    scholarUrl: "https://scholar.google.com/citations?user=2vGg6gUAAAAJ",
    clubStatus: "Texnoloji Resurs & Əməkdaşlıq",
    bio: "2024-cü il Kimya üzrə Nobel Mükafatı laureatları. 200 milyondan çox zülalın strukturunu proqnozlaşdıran AlphaFold AI modelinin yaradıcıları.",
    cooperationAreas: [
      "AlphaFold Database API inteqrasiyası və tədris",
      "AlphaFold 3 ilə zülal-DNT və zülal-liqand qarşılıqlı təsirləri",
      "Süni intellektin biotibbi kəşflərdə tətbiqi mühazirələri"
    ]
  },
  {
    id: "ewan-birney",
    name: "Prof. Ewan Birney (CBE, FRS)",
    title: "Deputy Director General of EMBL, Director of EMBL-EBI",
    institution: "European Bioinformatics Institute (EMBL-EBI)",
    location: "Kembric, Böyük Britaniya (UK)",
    field: "Genomika & NGS",
    specialty: "Hesablama Genomikası, ENCODE Layihəsi, Ensembl, Big Data",
    badge: "EMBL-EBI Rəhbəri",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/40",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=ewanbirney",
    email: "birney@ebi.ac.uk",
    labUrl: "https://www.ebi.ac.uk/about/people/ewan-birney",
    scholarUrl: "https://scholar.google.com/citations?user=G66b7o0AAAAJ",
    clubStatus: "Qlobal Əməkdaşlıq Dəvəti",
    bio: "Avropa Bioinformatika İnstitutunun (EMBL-EBI) direktoru və İnsan Genomu Layihəsi / ENCODE konsorsiumunun əsas memarlarından biri.",
    cooperationAreas: [
      "EMBL-EBI açıq təhsil resursları və laboratoriyaları",
      "Böyük genomik verilənlərin analizi və Ensembl REST API təlimləri",
      "Bioinformatika gənclər təşəbbüslərinə dəstək"
    ]
  },
  {
    id: "aviv-regev",
    name: "Prof. Aviv Regev (PhD)",
    title: "Head of Genentech Research, Core Member of Broad Institute of MIT & Harvard",
    institution: "Genentech & Broad Institute of MIT and Harvard",
    location: "Boston / San Fransisko, ABŞ",
    field: "Genomika & NGS",
    specialty: "Single-Cell RNA-seq, Hüceyrə Atlası (Human Cell Atlas), Tənzimləyici Şəbəkələr",
    badge: "Single-Cell Qabaqcılı",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/40",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=avivregev",
    email: "regev.aviv@gene.com",
    labUrl: "https://www.broadinstitute.org/bios/aviv-regev",
    scholarUrl: "https://scholar.google.com/citations?user=Y4hT7HAAAAAJ",
    clubStatus: "Elmi Şəbəkə",
    bio: "Tək-hüceyrəli genomika və Human Cell Atlas təşəbbüsünün həmsədri. Hüceyrələrarası gen ekspressiyası variasiyalarını aşkar edən metodların banisidir.",
    cooperationAreas: [
      "Single-cell RNA-seq (scRNA-seq) analiz metodologiyası",
      "Xərçəng mikromühitinin hesablama modelləri",
      "Tələbələr üçün genetik şəbəkələrin təhlili"
    ]
  },
  {
    id: "rafael-irizarry",
    name: "Prof. Rafael A. Irizarry",
    title: "Chair of Department of Data Science, Professor of Biostatistics",
    institution: "Harvard T.H. Chan School of Public Health & Dana-Farber Cancer Institute",
    location: "Boston, ABŞ (USA)",
    field: "Bioconductor & R",
    specialty: "Bioconductor Layihəsinin Banisi, Genomik Data Science, R Statistikası",
    badge: "Bioconductor Banisi",
    badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/40",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=rafaelirizarry",
    email: "rafa@jimmy.harvard.edu",
    labUrl: "https://rafalab.dfci.harvard.edu/",
    scholarUrl: "https://scholar.google.com/citations?user=b4V83VAAAAAJ",
    clubStatus: "Bioconductor Tədris Mentorluğu",
    bio: "Genomika üzrə ən məşhur açıq mənbəli platforma olan Bioconductor layihəsinin yaradıcılarından biri və Harvard Universitetinin biostatistika professoru.",
    cooperationAreas: [
      "WCU Bioconductor Hub-ın inkişafı və R dərsləri",
      "Genomik verilənlər elmi və statistik bioinformatika",
      "Genomik kütləvi verilənlərin normalizasiyası"
    ]
  },
  {
    id: "michael-love",
    name: "Prof. Michael Love",
    title: "Associate Professor of Biostatistics and Genetics",
    institution: "University of North Carolina (UNC) at Chapel Hill",
    location: "Çapel Hill, Şimali Karolina, ABŞ",
    field: "Bioconductor & R",
    specialty: "DESeq2 Baş Müəllifi, RNA-seq Kəmiyyət Analizi, Bioconductor",
    badge: "DESeq2 Müəllifi",
    badgeColor: "bg-sky-500/20 text-sky-300 border-sky-500/40",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=michaellove",
    email: "milove@email.unc.edu",
    labUrl: "https://mikelove.github.io/",
    scholarUrl: "https://scholar.google.com/citations?user=Y0j2_YcAAAAJ",
    clubStatus: "DESeq2 Alət Mentorluğu",
    bio: "Bütün dünyada yüz minlərlə tədqiqatçının istifadə etdiyi əsas RNA-seq diferensial analiz paketi olan DESeq2 alətinin rəhbər müəllifi.",
    cooperationAreas: [
      "DESeq2 və tximeta ilə dərin RNT-seq analizi ustad dərsi",
      "Bioconductor paketlərinin tərtibatı və nəşri",
      "Tələbələrin elmi layihələrinə texniki dəstək"
    ]
  },
  {
    id: "samir-mammadov",
    name: "Dr. Samir Məmmədov & ETN MBBİ Tədqiqat Qrupu",
    title: "Aparıcı Elmi İşçi, Hesablama Genomikası Qrupu",
    institution: "ETN Molekulyar Biologiya və Biotexnologiyalar İnstitutu (MBBİ)",
    location: "Bakı, Azərbaycan",
    field: "Genomika & NGS",
    specialty: "Yerli Biomüxtəliflik, Kənd Təsərrüfatı Genomikası, NGS Filogenetika",
    badge: "Milli Tərəfdaş",
    badgeColor: "bg-emerald-500/20 text-emerald-300 border-emerald-500/40",
    avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=samirmammadov",
    email: "info@imbb.science.az",
    labUrl: "http://www.imbb.science.az/",
    scholarUrl: "https://scholar.google.com/",
    clubStatus: "Aktiv Yerli Tərəfdaşlıq",
    bio: "Azərbaycan Respublikası Elm və Təhsil Nazirliyinin Molekulyar Biologiya və Biotexnologiyalar İnstitutunun qabaqcıl hesablama biologiyası qrupu.",
    cooperationAreas: [
      "Azərbaycan biomüxtəlifliyi üzrə birgə DNT sekvens analizi",
      "Tələbələrin elmi-tədqiqat institutunda təcrübə keçməsi",
      "Birgə elmi məqalə və qrant layihələri"
    ]
  }
];

// Collaborators Manager Engine
const CollaboratorsEngine = {
  currentFilter: "all",
  searchQuery: "",
  selectedCollaborator: null,

  init() {
    this.renderCollaborators();
    this.bindSearchAndFilter();
  },

  getCollaborators() {
    const data = getClubData();
    if (!data.collaborators || !Array.isArray(data.collaborators) || data.collaborators.length === 0) {
      data.collaborators = JSON.parse(JSON.stringify(INITIAL_COLLABORATORS));
      saveClubData(data);
    }
    return data.collaborators;
  },

  renderCollaborators() {
    const container = document.getElementById("collaboratorsGrid");
    if (!container) return;

    let list = this.getCollaborators();

    // Filter by field
    if (this.currentFilter !== "all") {
      list = list.filter(c => c.field === this.currentFilter);
    }

    // Search query
    if (this.searchQuery) {
      const q = this.searchQuery.toLowerCase();
      list = list.filter(c => 
        c.name.toLowerCase().includes(q) ||
        c.institution.toLowerCase().includes(q) ||
        c.specialty.toLowerCase().includes(q) ||
        c.field.toLowerCase().includes(q) ||
        c.location.toLowerCase().includes(q)
      );
    }

    const countEl = document.getElementById("collaboratorsCountBadge");
    if (countEl) countEl.innerText = `${list.length} Alim & Tədqiqatçı`;

    if (list.length === 0) {
      container.innerHTML = `
        <div class="col-span-full p-12 text-center bg-slate-900/60 rounded-3xl border border-slate-800 space-y-3">
          <i class="fa-solid fa-user-slash text-slate-500 text-3xl"></i>
          <h4 class="text-base font-bold text-white">Heç bir alim tapılmadı</h4>
          <p class="text-xs text-slate-400">Axtarış sözünü dəyişin və ya yeni alim təklif edin.</p>
        </div>
      `;
      return;
    }

    container.innerHTML = list.map(c => `
      <div class="glass-panel p-6 rounded-3xl border border-slate-800 hover:border-teal-500/50 transition-all duration-300 flex flex-col justify-between space-y-4 shadow-xl hover:shadow-2xl hover:shadow-teal-500/10 group relative overflow-hidden">
        <div class="space-y-4">
          
          <!-- Header: Avatar + Name + Badges -->
          <div class="flex items-start gap-4">
            <div class="w-14 h-14 rounded-2xl bg-slate-800 border border-teal-500/40 p-0.5 shrink-0 overflow-hidden shadow-lg group-hover:scale-105 transition-transform duration-300">
              <img src="${c.avatar}" alt="${c.name}" class="w-full h-full object-cover object-top rounded-[14px]" onerror="this.src='https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(c.name)}'" />
            </div>

            <div class="space-y-1 min-w-0 flex-1">
              <div class="flex flex-wrap items-center gap-1.5">
                <span class="px-2 py-0.5 rounded-full text-[10px] font-bold border ${c.badgeColor || 'bg-teal-500/20 text-teal-300 border-teal-500/30'}">
                  ${c.badge || c.field}
                </span>
                <span class="px-2 py-0.5 rounded-full text-[10px] font-semibold bg-slate-800 text-slate-300 border border-slate-700">
                  <i class="fa-solid fa-location-dot text-rose-400 mr-1"></i>${c.location}
                </span>
              </div>
              <h4 class="text-base font-extrabold text-white group-hover:text-teal-300 transition truncate">${c.name}</h4>
              <p class="text-xs text-teal-400 font-medium truncate">${c.title}</p>
              <p class="text-[11px] text-slate-400 truncate">${c.institution}</p>
            </div>
          </div>

          <!-- Specialty and Bio -->
          <div class="space-y-2 text-xs">
            <div class="p-2.5 rounded-xl bg-slate-950/80 border border-slate-800/80">
              <span class="text-[10px] uppercase font-bold text-slate-400 block mb-0.5">Tədqiqat Sahəsi & Metodlar:</span>
              <span class="text-slate-200 font-mono text-[11px] leading-relaxed">${c.specialty}</span>
            </div>
            <p class="text-slate-300 text-[11px] leading-relaxed line-clamp-3">${c.bio}</p>
          </div>

          <!-- Cooperation Areas -->
          ${c.cooperationAreas && c.cooperationAreas.length > 0 ? `
            <div class="space-y-1 pt-1">
              <span class="text-[10px] font-bold uppercase text-teal-400 flex items-center gap-1">
                <i class="fa-solid fa-handshake"></i> Klubla Əməkdaşlıq Sahələri:
              </span>
              <ul class="text-[11px] text-slate-300 space-y-0.5 pl-3 list-disc">
                ${c.cooperationAreas.slice(0, 2).map(area => `<li>${area}</li>`).join('')}
              </ul>
            </div>
          ` : ''}

        </div>

        <!-- Action Buttons -->
        <div class="pt-4 border-t border-slate-800/80 flex flex-wrap items-center justify-between gap-2">
          <div class="flex items-center gap-1.5">
            ${c.labUrl ? `
              <a href="${c.labUrl}" target="_blank" class="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white transition border border-slate-800 text-xs flex items-center gap-1" title="Laboratoriya Veb Səhifəsi">
                <i class="fa-solid fa-globe text-cyan-400"></i> <span class="hidden sm:inline text-[11px]">Vebsayt</span>
              </a>
            ` : ''}
            ${c.scholarUrl ? `
              <a href="${c.scholarUrl}" target="_blank" class="p-2 rounded-xl bg-slate-950 hover:bg-slate-800 text-slate-300 hover:text-white transition border border-slate-800 text-xs flex items-center gap-1" title="Google Scholar">
                <i class="fa-solid fa-graduation-cap text-amber-400"></i> <span class="hidden sm:inline text-[11px]">Məqalələr</span>
              </a>
            ` : ''}
          </div>

          <button onclick="CollaboratorsEngine.openInviteModal('${c.id}')" class="px-3.5 py-2 rounded-xl bg-gradient-to-r from-teal-500 to-emerald-500 hover:from-teal-400 hover:to-emerald-400 text-slate-950 font-bold text-xs flex items-center gap-1.5 shadow-md transition transform active:scale-95">
            <i class="fa-solid fa-paper-plane text-xs"></i> <span>Əlaqə & Dəvət</span>
          </button>
        </div>
      </div>
    `).join("");
  },

  setFilter(filterKey) {
    this.currentFilter = filterKey;
    document.querySelectorAll(".collab-filter-btn").forEach(btn => {
      const isMatch = btn.getAttribute("data-filter") === filterKey;
      btn.classList.toggle("bg-teal-500", isMatch);
      btn.classList.toggle("text-slate-950", isMatch);
      btn.classList.toggle("shadow-md", isMatch);
      btn.classList.toggle("bg-slate-800", !isMatch);
      btn.classList.toggle("text-slate-300", !isMatch);
    });
    this.renderCollaborators();
  },

  openInviteModal(collaboratorId) {
    const list = this.getCollaborators();
    const collab = list.find(c => c.id === collaboratorId);
    if (!collab) return;

    this.selectedCollaborator = collab;
    const modal = document.getElementById("collabInviteModal");
    if (!modal) return;

    const nameEl = document.getElementById("inviteCollabName");
    const instEl = document.getElementById("inviteCollabInst");
    const emailEl = document.getElementById("inviteCollabEmail");
    const avatarEl = document.getElementById("inviteCollabAvatar");
    const subjectEl = document.getElementById("inviteSubjectInput");
    const bodyEl = document.getElementById("inviteBodyTextarea");

    if (nameEl) nameEl.innerText = collab.name;
    if (instEl) instEl.innerText = `${collab.title} • ${collab.institution}`;
    if (emailEl) emailEl.innerText = collab.email || "Əlaqə vebsayt vasitəsilə";
    if (avatarEl) avatarEl.src = collab.avatar;

    // Default Academic Invitation Template
    const defaultSubject = `[WCU Bioinformatics Club] Scientific Collaboration & Guest Lecture Proposal`;
    const defaultBody = `Hörmətli ${collab.name},

Qərbi Kaspi Universiteti (Western Caspian University, Baku) Bioinformatika Klubu adından Sizi dərin hörmətlə salamlayırıq.

Sizin ${collab.specialty} sahəsində əldə etdiyiniz dünya səviyyəli elmi nailiyyətlərinizi və məqalələrinizi klubumuzun üzvləri və gənc tədqiqatçıları böyük maraq və fəxrlə izləyirlər.

Universitetimizin bioinformatika, struktur biologiyası və kompüter elmləri tələbələri üçün Sizinlə onlayn ustad dərsi (online guest seminar) və ya birgə elmi tədqiqat layihəsi çərçivəsində əməkdaşlıq etmək bizim üçün ən böyük şərəf olardı.

Tədbir formatı və tarixi Sizin üçün ən uyğun vaxta uyğunlaşdırıla bilər.

Əməkdaşlıq təklifimizi dəyərləndirdiyiniz üçün Sizə öncədən minnətdarlığımızı bildiririk.

Dərin hörmət və ehtiramla,
Süleyman Hacızadə
Qərbi Kaspi Universiteti Bioinformatika Klubunun Sədri
E-poçt: suleyman.hacizade.232bioing@wcu.edu.az
Vebsayt: https://wcu-bioinformatics-club.vercel.app/`;

    if (subjectEl) subjectEl.value = defaultSubject;
    if (bodyEl) bodyEl.value = defaultBody;

    modal.classList.remove("hidden");
  },

  closeInviteModal() {
    const modal = document.getElementById("collabInviteModal");
    if (modal) modal.classList.add("hidden");
  },

  copyInviteEmail() {
    if (!this.selectedCollaborator || !this.selectedCollaborator.email) {
      showToast("E-poçt ünvanı mövcud deyil.", "warning");
      return;
    }
    navigator.clipboard.writeText(this.selectedCollaborator.email).then(() => {
      showToast(`${this.selectedCollaborator.email} kopyalandı!`, "success");
    });
  },

  copyInviteBody() {
    const bodyEl = document.getElementById("inviteBodyTextarea");
    if (!bodyEl) return;
    navigator.clipboard.writeText(bodyEl.value).then(() => {
      showToast("Dəvət məktubu mətni kopyalandı!", "success");
    });
  },

  openMailClient() {
    if (!this.selectedCollaborator || !this.selectedCollaborator.email) {
      showToast("E-poçt ünvanı mövcud deyil.", "warning");
      return;
    }
    const subject = encodeURIComponent(document.getElementById("inviteSubjectInput")?.value || "");
    const body = encodeURIComponent(document.getElementById("inviteBodyTextarea")?.value || "");
    window.open(`mailto:${this.selectedCollaborator.email}?subject=${subject}&body=${body}`, "_blank");
  },

  // Propose New Collaborator
  openProposeModal() {
    const modal = document.getElementById("collabProposeModal");
    if (modal) modal.classList.remove("hidden");
  },

  closeProposeModal() {
    const modal = document.getElementById("collabProposeModal");
    if (modal) modal.classList.add("hidden");
  },

  submitNewCollaborator(e) {
    e.preventDefault();
    const name = document.getElementById("propCollabName")?.value.trim();
    const title = document.getElementById("propCollabTitle")?.value.trim();
    const institution = document.getElementById("propCollabInstitution")?.value.trim();
    const location = document.getElementById("propCollabLocation")?.value.trim();
    const field = document.getElementById("propCollabField")?.value;
    const specialty = document.getElementById("propCollabSpecialty")?.value.trim();
    const email = document.getElementById("propCollabEmail")?.value.trim();
    const website = document.getElementById("propCollabWebsite")?.value.trim();
    const bio = document.getElementById("propCollabBio")?.value.trim();

    if (!name || !institution || !specialty) {
      showToast("Zəhmət olmasa tələb olunan məlumatları doldurun.", "warning");
      return;
    }

    const newCollab = {
      id: `collab-${Date.now()}`,
      name: name,
      title: title || "Tədqiqatçı Alim",
      institution: institution,
      location: location || "Beynəlxalq",
      field: field || "Struktur Biologiyası",
      specialty: specialty,
      badge: "Yeni Əməkdaş Təklifi",
      badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30",
      avatar: `https://api.dicebear.com/7.x/bottts/svg?seed=${encodeURIComponent(name)}`,
      email: email || "",
      labUrl: website || "",
      scholarUrl: "",
      clubStatus: "Tələbə/Müəllim tərəfindən təklif edilib",
      bio: bio || `${institution} müəssisəsində ${specialty} üzrə çalışan mütəxəssis.`,
      cooperationAreas: ["Klub üzvləri ilə elmi görüş və mentorluq"]
    };

    const data = getClubData();
    if (!data.collaborators) data.collaborators = [];
    data.collaborators.unshift(newCollab);
    saveClubData(data);

    this.renderCollaborators();
    this.closeProposeModal();
    showToast(`${name} əməkdaşlar şəbəkəsinə uğurla əlavə edildi!`, "success");
    e.target.reset();
  },

  bindSearchAndFilter() {
    const searchInput = document.getElementById("collaboratorsSearchInput");
    if (searchInput) {
      searchInput.addEventListener("input", (e) => {
        this.searchQuery = e.target.value.trim();
        this.renderCollaborators();
      });
    }
  }
};

// Global Export
if (typeof window !== "undefined") {
  window.CollaboratorsEngine = CollaboratorsEngine;
  window.INITIAL_COLLABORATORS = INITIAL_COLLABORATORS;
}

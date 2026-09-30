// WCU Bioinformatika Klubu - İlkin Verilənlər Bazası (Local DB)

const INITIAL_DATA = {
  clubInfo: {
    name: "WCU Bioinformatika Klubu",
    englishName: "WCU Bioinformatics Club",
    university: "Qərbi Kaspi Universiteti (Western Caspian University)",
    year: "2026/2027",
    president: "Süleyman Mehdi oğlu Hacızadə",
    presidentTitle: "Təsisçi və Klub Sədri | Bioinformatika Mütəxəssisi",
    presidentBio: "Qərbi Kaspi Universiteti Biologiya (İngilis dili) IV kurs tələbəsi. Azərbaycan Elm və Təhsil Nazirliyi Molekulyar Biologiya və Biotexnologiyalar İnstitutunun (IMB) Hesablama Struktur Biologiyası Laboratoriyasında Bioinformatika Mütəxəssisi. Holberton School Azerbaijan Kompüter Elmləri məzunu.",
    phones: ["+994 70 550 69 07", "+994 99 350 69 07"],
    contactEmail: "suleyman.hacizade.232bioing@wcu.edu.az",
    githubRepo: "https://github.com/SuleimanHajizadeh/WCU-Bioinformatics-Club",
    meetingLocation: "Əhməd Rəcəbli korpusu, Kompüter və Bio-laboratoriya mərkəzi"
  },

  documents: [
    {
      id: "tam_paket",
      title: "Tam Sənədlər Paketi",
      subtitle: "Bütün rəsmi sənədlərin vahid toplusu",
      category: "Ümumi",
      pdfUrl: "docs/WCU_Bioinformatika_Klubu_Tam_Paket.pdf",
      docxUrl: "docs/WCU_Bioinformatika_Klubu_Tam_Paket.docx",
      mdUrl: "docs/WCU_Bioinformatika_Klubu_Tam_Paket.md",
      icon: "fa-folder-tree",
      description: "Rəsmi müraciət ərizəsi, Əsasnamə, Təşkilati struktur, İllik fəaliyyət planı və Qeydiyyat anketinin vahid toplusu."
    },
    {
      id: "01_erize",
      title: "Rəsmi Müraciət Ərizəsi",
      subtitle: "Rektorluq və TGT-yə təsis müraciəti",
      category: "Rəsmi",
      pdfUrl: "docs/01_Muraciet_Erizesi.pdf",
      docxUrl: "docs/01_Muraciet_Erizesi.docx",
      mdUrl: "docs/01_Muraciet_Erizesi.md",
      icon: "fa-file-signature",
      description: "Universitet rəhbərliyinə klubun rəsmi qeydiyyata alınması üçün təqdim edilən ərizə şablonu."
    },
    {
      id: "02_esasname",
      title: "Klubun Əsasnaməsi (Nizamnamə)",
      subtitle: "Hüquqi və fəaliyyət qaydaları",
      category: "Nizamnamə",
      pdfUrl: "docs/02_Esasname.pdf",
      docxUrl: "docs/02_Esasname.docx",
      mdUrl: "docs/02_Esasname.md",
      icon: "fa-scale-balanced",
      description: "Klubun məqsəd və vəzifələri, fəaliyyət növləri, üzvlük hüquq və öhdəliklərini tənzimləyən əsas hüquqi sənəd."
    },
    {
      id: "03_struktur",
      title: "Təşkilati Struktur",
      subtitle: "Klub Sədri və Klub Üzvləri vəzifə bölgüsü",
      category: "Struktur",
      pdfUrl: "docs/03_Teshkilati_Struktur.pdf",
      docxUrl: "docs/03_Teshkilati_Struktur.docx",
      mdUrl: "docs/03_Teshkilati_Struktur.md",
      icon: "fa-sitemap",
      description: "Çevik və sadə idarəetmə: Klub Sədri və Klub Üzvlərinin hüquq və öhdəliklərinin bölgüsü."
    },
    {
      id: "04_plan",
      title: "İllik Fəaliyyət Planı və Sillabus",
      subtitle: "2 semestrlik təlim və layihə təqvimi",
      category: "Tədris",
      pdfUrl: "docs/04_Illik_Fealiyyet_Plani_ve_Sillabus.pdf",
      docxUrl: "docs/04_Illik_Fealiyyet_Plani_ve_Sillabus.docx",
      mdUrl: "docs/04_Illik_Fealiyyet_Plani_ve_Sillabus.md",
      icon: "fa-calendar-check",
      description: "Payız və Yaz semestrləri üzrə vörkşoplar, Journal Club, Biopython, AlphaFold, R və Hakaton planı."
    },
    {
      id: "05_anket",
      title: "Üzvlük və Qeydiyyat Anketi",
      subtitle: "Tələbə qəbulu və seçim anketi",
      category: "Üzvlük",
      pdfUrl: "docs/05_Uzvluk_Formasi.pdf",
      docxUrl: "docs/05_Uzvluk_Formasi.docx",
      mdUrl: "docs/05_Uzvluk_Formasi.md",
      icon: "fa-clipboard-list",
      description: "Klub üzvlüyünə müraciət edən tələbələrin qeydiyyatı və təcrübə qiymətləndirilməsi üçün anket şablonu."
    }
  ],

  events: [
    {
      id: "ev-1",
      title: "Klubun Böyük Açılış Tədbiri və Info-Session",
      category: "Açıq Tədbir",
      date: "10 Oktyabr 2026",
      time: "15:00 - 16:30",
      location: "WCU Əsas Korpus, Konfrans Zalı",
      badge: "Tezliklə",
      description: "Klubun təqdimatı, 1 illik fəaliyyət planının elanı, tələbə qeydiyyatı və 'Bioinformatika: Gələcəyin Peşəsi' mövzusunda çıxış.",
      speaker: "Klub Sədri & Qonaq Professor",
      status: "upcoming"
    },
    {
      id: "ev-2",
      title: "Vörkşop #1: Bioloji Məlumat Bazaları (NCBI, UniProt, PDB)",
      category: "Praktiki Laboratoriya",
      date: "24 Oktyabr 2026",
      time: "14:00 - 16:00",
      location: "Kompüter Laboratoriyası #304",
      badge: "Qeydiyyat Açıqdır",
      description: "NCBI Entrez vasitəsilə gen axtarışı, FASTA formatlarının yüklənməsi, BLAST aləti ilə ardıcıllıq oxşarlıqlarının təyini.",
      speaker: "Bioinformatika Təlimçisi",
      status: "upcoming"
    },
    {
      id: "ev-3",
      title: "Hands-on Təlim: Python və Biopython ilə DNT Analizi",
      category: "Kodlaşdırma Vörkşopu",
      date: "07 Noyabr 2026",
      time: "14:00 - 16:30",
      location: "Online / Laboratoriya Hibrid",
      badge: "Praktiki Kod",
      description: "Biopython quraşdırılması, DNT -> mRNT transkripsiyası, zülal translyasiyası və GC nisbətinin hesablanması.",
      speaker: "Klubun Texniki Mentorları",
      status: "upcoming"
    },
    {
      id: "ev-4",
      title: "Journal Club #1: CRISPR və Süni İntellekt Gen Redaktəsində",
      category: "Elmi Müzakirə",
      date: "21 Noyabr 2026",
      time: "15:30 - 17:00",
      location: "WCU Kitabxanası / Coworking",
      badge: "Məqalə Müzakirəsi",
      description: "Nature jurnalında dərc olunmuş ən son CRISPR qrafik modelləri haqqında məqalənin qrup şəklində təhlili və debatı.",
      speaker: "Klub Üzvləri Komandası",
      status: "upcoming"
    },
    {
      id: "ev-5",
      title: "Zülal Modelləşdirməsi: PyMOL və AlphaFold Dərinliyi",
      category: "3D Modelləşdirmə",
      date: "05 Dekabr 2026",
      time: "14:00 - 16:00",
      location: "Laboratoriya #304",
      badge: "3D Strukturlar",
      description: "Zülalların kristalloqrafik məlumatlarının PDB-dən çəkilməsi, AlphaFold proqnozlarının 3D analizi və liqand birləşmə sahələri.",
      speaker: "Struktur Biologiyası Mütəxəssisi",
      status: "upcoming"
    }
  ],

  curriculumModules: [
    {
      semester: "I Semestr",
      phase: "Bünövrə və Təlim (Foundations)",
      weeks: "Oktyabr - Dekabr",
      topics: [
        {
          title: "Bioloji Verilənlər Bazaları",
          tools: "NCBI, GenBank, UniProt, Ensembl, PDB",
          details: "FASTA, GenBank və PDB fayl formatları ilə tanışlıq. Gen və zülal axtarışı, ardıcıllıq filtrləməsi.",
          icon: "fa-database"
        },
        {
          title: "Python və Biopython Əsasları",
          tools: "Python 3, Biopython, Google Colab",
          details: "DNT zəncirlərinin kəsilməsi, komplementar zəncir, translyasiya və ORF (Open Reading Frames) tapılması.",
          icon: "fa-code"
        },
        {
          title: "Ardıcıllıq Hizalanması (Alignment)",
          tools: "BLAST, Clustal Omega, Needleman-Wunsch",
          details: "Qlobal və lokal hizalama alqoritmləri, oxşarlıq matrisləri (PAM, BLOSUM62) və homoloq genlərin müəyyənləşdirilməsi.",
          icon: "fa-dna"
        },
        {
          title: "Zülal Struktur Biologiyası",
          tools: "AlphaFold DB, PyMOL, ChimeraX",
          details: "Zülalların ikinci və üçüncü dərəcəli strukturları, pLDDT etibarlılıq xalları və 3D vizuallaşdırma.",
          icon: "fa-cubes"
        }
      ]
    },
    {
      semester: "II Semestr",
      phase: "Tətbiqi Tədqiqatlar və Hakaton (Research & Applications)",
      weeks: "Fevral - May",
      topics: [
        {
          title: "R və Bioconductor ilə RNA-seq Analizi",
          tools: "RStudio, DESeq2, ggplot2, ComplexHeatmap",
          details: "Gen ifadə səviyyələrinin (Gene Expression) diferensial analizi, Volcano plots və istilik xəritələri.",
          icon: "fa-chart-simple"
        },
        {
          title: "Bioinformatikada Süni İntellekt və ML",
          tools: "Scikit-Learn, PyTorch, Random Forest",
          details: "Genomik data əsasında xərçəng növünün və ya patogen mutasiyaların maşın öyrənməsi ilə proqnozlaşdırılması.",
          icon: "fa-brain"
        },
        {
          title: "WCU Daxili Bio-Data Hakatonu",
          tools: "Komanda işi, Real Kliniki Datasetlər, GitHub",
          details: "2 həftəlik intensiv komanda layihəsi. Tələbələr real elmi datasetləri təhlil edib elmi poster hazırlayırlar.",
          icon: "fa-trophy"
        },
        {
          title: "Elmi Poster Sərgisi və Sertifikatlaşdırma",
          tools: "Elmi Məruzə, Universitet Konfransı",
          details: "Layihələrin universitet rəhbərliyi və dekanlıq qarşısında təqdimatı, ən yaxşı komandaların mükafatlandırılması.",
          icon: "fa-award"
        }
      ]
    }
  ],

  applications: [
    {
      id: "app-101",
      fullName: "Leyla Məmmədova",
      email: "l.mammadova@wcu.edu.az",
      phone: "+994 50 234 56 78",
      faculty: "Yüksək Texnologiyalar və Təbiət Elmləri",
      major: "Biotexnologiya",
      course: "3-cü kurs (Bakalavr)",
      programmingSkill: "Başlanğıc (Python təməl)",
      tools: ["Python"],
      bioDbExp: "Bəli (NCBI ilə işləyib)",
      roleInterest: "Elmi tədqiqat və layihə komandası",
      motivation: "Biotexnologiya ixtisası üzrə laboratoriya biliklərimi kompüter analizləri və Biopython ilə birləşdirmək istəyirəm.",
      dateApplied: "2026-09-28",
      status: "Təsdiqləndi",
      adminNotes: "Güclü biologiya bazası var, Python üzrə mentorluq ayrılacaq."
    },
    {
      id: "app-102",
      fullName: "Rəşad Əliyev",
      email: "r.aliyev@wcu.edu.az",
      phone: "+994 55 876 54 32",
      faculty: "Mühəndislik Məktəbi",
      major: "Kompüter Mühəndisliyi",
      course: "2-ci kurs (Bakalavr)",
      programmingSkill: "İrəli (Python, C++, Linux)",
      tools: ["Python", "Linux / Bash", "Git & GitHub"],
      bioDbExp: "Xeyr",
      roleInterest: "Texniki dəstək və layihə komandası",
      motivation: "Süni intellekt və alqoritm bacarıqlarımı biologiya və genom data analitikasında tətbiq etmək istəyirəm.",
      dateApplied: "2026-09-29",
      status: "Gözləyir",
      adminNotes: "Python və alqoritm səviyyəsi yüksəkdir, komanda layihələrində developer rolu üçün uyğundur."
    },
    {
      id: "app-103",
      fullName: "Aytən Quliyeva",
      email: "a.quliyeva@wcu.edu.az",
      phone: "+994 70 345 67 89",
      faculty: "Yüksək Texnologiyalar və Təbiət Elmləri",
      major: "Biologiya",
      course: "1-ci kurs (Bakalavr)",
      programmingSkill: "Heç biri (Sıfırdan öyrənmək istəyir)",
      tools: ["Heç biri"],
      bioDbExp: "Xeyr",
      roleInterest: "Təlim və vörkşoplarda iştirakçı kimi",
      motivation: "Bioinformatika sahəsinə böyük marağım var, sıfırdan proqramlaşdırma və data analizi öyrənmək arzusundayam.",
      dateApplied: "2026-09-30",
      status: "Gözləyir",
      adminNotes: "Təlim qrupuna daxil edilə bilər."
    },
    {
      id: "app-104",
      fullName: "Kamran Nəsirov",
      email: "k.nasirov@wcu.edu.az",
      phone: "+994 51 654 32 10",
      faculty: "Mühəndislik Məktəbi",
      major: "İnformasiya Texnologiyaları",
      course: "3-cü kurs (Bakalavr)",
      programmingSkill: "Orta (Python, R, Git)",
      tools: ["Python", "R", "Git & GitHub"],
      bioDbExp: "Bəli",
      roleInterest: "Layihə və Hakaton komandası",
      motivation: "Data Science və maşın öyrənməsi ilə xərçəng biomarkerlərini proqnozlaşdıran layihələrdə iştirak etmək istəyirəm.",
      dateApplied: "2026-10-01",
      status: "Gözləyir",
      adminNotes: ""
    }
  ],

  discussions: [
    {
      id: "disc-1",
      author: "Klub Sədri",
      role: "Sədr",
      avatar: "👑",
      date: "Dünən, 18:40",
      title: "Xoş Gəldiniz! İlk seminarımız üçün hazırlıq",
      content: "Hörmətli üzvlər! İlk dərsimizdə Google Colab üzərində Biopython mühitini test edəcəyik. Kompüterlərinizə Python və VS Code quraşdırmaqda çətinlik çəkənlər birbaşa bizə müraciət edə bilərlər.",
      replies: [
        {
          author: "Leyla Məmmədova",
          role: "Üzv",
          date: "Dünən, 20:15",
          text: "Mən artıq Google Colab-da Biopython test skriptini yoxladım, hər şey problemsiz işləyir!"
        }
      ]
    },
    {
      id: "disc-2",
      author: "Rəşad Əliyev",
      role: "Üzv",
      avatar: "💻",
      date: "Bu gün, 09:20",
      title: "AlphaFold 3 barədə yeni elmi məqalə",
      content: "Dostlar, DeepMind-in AlphaFold 3 modeli zülallarla yanaşı DNT, RNT və liqand qarşılıqlı təsirlərini də proqnozlaşdıra bilir. Journal Club-da bu məqaləni müzakirə edəkmi?",
      replies: [
        {
          author: "Klub Sədri",
          role: "Sədr",
          date: "Bu gün, 10:05",
          text: "Əla təklifdir! Noyabr ayındakı Journal Club gündəliyinə bu məqaləni daxil edirik."
        }
      ]
    }
  ]
};

// LocalStorage Helper
function getClubData() {
  const stored = localStorage.getItem("wcu_bioinfo_club_data");
  if (!stored) {
    localStorage.setItem("wcu_bioinfo_club_data", JSON.stringify(INITIAL_DATA));
    return INITIAL_DATA;
  }
  try {
    return JSON.parse(stored);
  } catch (e) {
    return INITIAL_DATA;
  }
}

function saveClubData(data) {
  localStorage.setItem("wcu_bioinfo_club_data", JSON.stringify(data));
}

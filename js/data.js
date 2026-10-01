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
      subtitle: "2 semestr (28 həftəlik) dərinləşdirilmiş akademik sillabus",
      category: "Tədris",
      pdfUrl: "docs/04_Illik_Fealiyyet_Plani_ve_Sillabus.pdf",
      docxUrl: "docs/04_Illik_Fealiyyet_Plani_ve_Sillabus.docx",
      mdUrl: "docs/04_Illik_Fealiyyet_Plani_ve_Sillabus.md",
      icon: "fa-calendar-check",
      description: "Payız və Yaz semestrləri (28 həftə): Linux/Bash, Python, Biopython, BLAST, AlphaFold, R/Bioconductor, RNA-seq, ML və WCU Hakaton planı."
    },
    {
      id: "05_anket",
      title: "Üzvlük və Qeydiyyat Anketi",
      subtitle: "Tələbə qəbulu, səriştə diaqnostikası və ixtisaslaşma anketi",
      category: "Üzvlük",
      pdfUrl: "docs/05_Uzvluk_Formasi.pdf",
      docxUrl: "docs/05_Uzvluk_Formasi.docx",
      mdUrl: "docs/05_Uzvluk_Formasi.md",
      icon: "fa-clipboard-list",
      description: "7 bölməli ətraflı anket: Şəxsi məlumatlar, akademik status, proqramlaşdırma və biologiya səviyyəsinin diaqnostikası, tədqiqat maraqları və motivasiya."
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
      semester: "I Semestr (Hissə A)",
      phase: "Bünövrə, Linux & Python Əsasları (Həftə 1–7)",
      weeks: "Oktyabr – Noyabr (7 Həftə)",
      topics: [
        {
          title: "Giriş və Orientasiya: Rəqəmsal Biologiya",
          tools: "Google Colab, GitHub, VS Code",
          details: "Mərkəzi Doqmanın rəqəmsal kodu, bioinformatikanın müasir səhiyyədə və fərdiləşdirilmiş tibbdə rolu.",
          icon: "fa-compass"
        },
        {
          title: "Linux Terminal & Bash Scripting",
          tools: "Bash, grep, awk, sed, cut, sort",
          details: "Böyük genom fayllarının süzülməsi, boru (pipe) xətləri və avtomatlaşdırılmış məlumat axınları.",
          icon: "fa-terminal"
        },
        {
          title: "Bioloji Bazalar və Fayl Formatları",
          tools: "NCBI Entrez, UniProt, FASTA, FASTQ, PDB, VCF",
          details: "Gen və zülal sekvenslərinin axtarışı, format konvertasiyası və annotasiyaların çıxarılması.",
          icon: "fa-database"
        },
        {
          title: "Python ilə Bioinformatikaya Giriş",
          tools: "Python 3, Lists, Dicts, Functions",
          details: "DNT ardıcıllığının uzunluğu, GC faizinin hesablanması, transkripsiya və fərdi skriptlər.",
          icon: "fa-code"
        },
        {
          title: "Biopython: Seq və SeqRecord Obyektləri",
          tools: "Biopython (Bio.Seq)",
          details: "Komplementar zəncir, kodon cədvəli əsasında translyasiya və açıq oxu çərçivələrinin (ORF) tapılması.",
          icon: "fa-dna"
        },
        {
          title: "Böyük Genom Fayllarının Emalı (SeqIO)",
          tools: "Biopython (Bio.SeqIO), Phred Scores",
          details: "Minlərlə sekvensi olan FASTQ fayllarının keyfiyyət süzgəcindən keçirilməsi və çeşidlənməsi.",
          icon: "fa-file-code"
        },
        {
          title: "Ardıcıllıq Hizalanması (Sequence Alignment)",
          tools: "Needleman-Wunsch, Smith-Waterman, BLOSUM62",
          details: "Dinamik proqramlaşdırma matrisləri, qlobal və lokal hizalama, mutasiyaların cütləşdirilməsi.",
          icon: "fa-align-left"
        }
      ]
    },
    {
      semester: "I Semestr (Hissə B)",
      phase: "BLAST, AlphaFold & 3D Struktur Biologiyası (Həftə 8–14)",
      weeks: "Noyabr – Dekabr (7 Həftə)",
      topics: [
        {
          title: "BLAST Alqoritmi və Hevristik Axtarış",
          tools: "NCBI BLAST+, blastn, blastp, E-value",
          details: "Statistik E-dəyəri, naməlum genlərin verilənlər bazasında ən yaxın homoloqlarının aşkarlanması.",
          icon: "fa-magnifying-glass"
        },
        {
          title: "Journal Club #1: CRISPR və Gen Redaktəsi",
          tools: "Nature Məqaləsi, Elmi Təqdimat",
          details: "CRISPR-Cas9 kompüter bələdçi RNT dizaynı və off-target mutasiya təhlili üzrə beynəlxalq müzakirə.",
          icon: "fa-newspaper"
        },
        {
          title: "Struktur Bioinformatikası: Zülal Mühəndisliyi",
          tools: "RCSB PDB, Bio.PDB, Ramachandran Plot",
          details: "Zülalların 1-ci, 2-ci və 3-cü dərəcəli konformasiyaları, hidrogen rabitələri və atom koordinatları.",
          icon: "fa-cubes"
        },
        {
          title: "3D Vizuallaşdırma və PyMOL Laboratoriyası",
          tools: "PyMOL, UCSF ChimeraX",
          details: "Spike zülalı və ya İnsulinin 3D səth modelləri, elektrostatik potensial və aktiv mərkəz cəlb edilməsi.",
          icon: "fa-cube"
        },
        {
          title: "AlphaFold & ESMFold AI Struktur İnqilabı",
          tools: "AlphaFold DB, ColabFold, pLDDT, PAE",
          details: "Dərin neyron şəbəkələri ilə zülalların 3D bükülməsinin proqnozlaşdırılması və etibarlılıq analizi.",
          icon: "fa-brain"
        },
        {
          title: "Filogenetika və Təkamül Ağacları",
          tools: "Clustal Omega, MEGA, Neighbor-Joining",
          details: "Çoxsaylı hizalama (MSA), filogenetik ağacların qurulması və növlərarası təkamülün modelləşdirilməsi.",
          icon: "fa-sitemap"
        },
        {
          title: "I Semestr Yekun Qiymətləndirməsi & Bio-Quiz",
          tools: "Bio-Quiz Platforması, Layihə Nümayişi",
          details: "Komanda miniproektlərinin təqdimatı, interaktiv bilik yarışması və fəal üzvlərin təltif edilməsi.",
          icon: "fa-trophy"
        }
      ]
    },
    {
      semester: "Qış Düşərgəsi",
      phase: "Genomics & Python Winter Bootcamp (İntensiv)",
      weeks: "Yanvar (3 Günlük İntensiv Marafon)",
      topics: [
        {
          title: "Rosalind Alqoritmik Həllər Marafonu",
          tools: "Rosalind.info, Python 3, GitHub",
          details: "Mürəkkəb bioinformatika proqramlaşdırma məsələlərinin canlı laboratoriya həlli və kod optimallaşdırması.",
          icon: "fa-laptop-code"
        },
        {
          title: "Komanda Git Repositoriyası İdarəçiliyi",
          tools: "Git branches, Pull Requests, Code Review",
          details: "Açıq mənbəli elmi kodların komanda halında GitHub üzərindən koordinasiyası və sınaqdan keçirilməsi.",
          icon: "fa-code-branch"
        }
      ]
    },
    {
      semester: "II Semestr (Hissə A)",
      phase: "R, Bioconductor & RNA-Seq Transkriptomika (Həftə 15–21)",
      weeks: "Fevral – Mart (7 Həftə)",
      topics: [
        {
          title: "R Dili və RStudio Ekosisteminə Giriş",
          tools: "RStudio, Tidyverse, dplyr, tidyr",
          details: "Vektorlaşdırılmış hesablama, böyük biologiya cədvəllərinin təmizlənməsi və statistik xülasəsi.",
          icon: "fa-r"
        },
        {
          title: "ggplot2 ilə Nəşr Səviyyəli Elmi Qrafiklər",
          tools: "ggplot2, Boxplot, PCA, Scatterplot",
          details: "Bioloji paylanmaların, gen ekspressiya dispersiyalarının yüksək dəqiqlikli vizuallaşdırılması.",
          icon: "fa-chart-simple"
        },
        {
          title: "Bioconductor və Genom Koordinatları",
          tools: "Bioconductor, GenomicRanges, GRanges",
          details: "Genom intervalları ilə iş, ekzon kəsişmələri və transkript annotasiyalarının avtomatlaşdırılması.",
          icon: "fa-diagram-project"
        },
        {
          title: "NGS Texnologiyaları & Keyfiyyət Nəzarəti",
          tools: "FastQC, Trimmomatic, MultiQC",
          details: "Next-Generation Sequencing ilkin xam oxunuşlarının adapterlərdən təmizlənməsi və keyfiyyət filtrləri.",
          icon: "fa-filter"
        },
        {
          title: "RNA-Seq: Oxunuşların Genoma Uyğunlaşdırılması",
          tools: "HISAT2, STAR, Samtools, BAM",
          details: "DNT/RNT oxunuşlarının insan referans genomuna (GRCh38) xəritələnməsi və sayım cədvəlləri.",
          icon: "fa-microchip"
        },
        {
          title: "Diferensial Gen İfadəsi (DGE Analizi)",
          tools: "DESeq2, edgeR, Read Counts",
          details: "Normal və xərçəng toxumaları arasında statistik əhəmiyyətli dərəcədə fərqlənən genlərin aşkarlanması.",
          icon: "fa-chart-line"
        },
        {
          title: "Qabaqcıl RNA-Seq: Volcano & Heatmap",
          tools: "EnhancedVolcano, ComplexHeatmap, pheatmap",
          details: "Volcano qrafiki ilə əsas genlərin vurğulanması və çoxsaylı nümunələrin klasterləşdirilmiş istilik xəritəsi.",
          icon: "fa-fire"
        }
      ]
    },
    {
      semester: "II Semestr (Hissə B)",
      phase: "Süni İntellekt, Dərman Dokinqi & WCU Hakaton (Həftə 22–28)",
      weeks: "Aprel – May (7 Həftə)",
      topics: [
        {
          title: "Funksional Zənginləşdirmə: GO & KEGG",
          tools: "clusterProfiler, STRING-DB, Pathway Analysis",
          details: "Fərqlənən genlərin hüceyrəvi prosesləri və biokimyəvi siqnal yolları üzrə statistik testləri (GSEA).",
          icon: "fa-network-wired"
        },
        {
          title: "Journal Club #2: Dəqiq Onkologiya",
          tools: "Cell / Nature Reviews Genetics Müzakirəsi",
          details: "Şəxsiləşdirilmiş xərçəng müalicəsində mutasiya profilləri və immunoterapiya biomarkerlərinin təhlili.",
          icon: "fa-book-open"
        },
        {
          title: "Molekulyar Dokinq və Kompüter Dərman Dizaynı",
          tools: "AutoDock Vina, PyMOL, Discovery Studio",
          details: "Xərçəng hədəf zülalının aktiv cibi ilə kiçik molekullu dərman namizədinin virtual bağlanma enerjisi (ΔG).",
          icon: "fa-capsules"
        },
        {
          title: "Bioinformatikada Maşın Öyrənməsi (ML)",
          tools: "Scikit-Learn, Random Forest, SVM",
          details: "Xəstəliklərin klinik və genomik göstəriciləri əsasında diaqnostik təsnifat modellərinin qurulması.",
          icon: "fa-robot"
        },
        {
          title: "WCU Bio-Data Hakatonu: Başlanğıc & Datasetlər",
          tools: "Kaggle, Real Klinik Datasetlər, GitHub",
          details: "Hakaton elanı: Tələbə komandalarına real anonimləşdirilmiş xəstəlik verilənlərinin təqdimi və hipotezlər.",
          icon: "fa-flag-checkered"
        },
        {
          title: "Hakaton: Komanda Tədqiqatı və Mentorluq",
          tools: "Mentor Dəstəyi, Kod Yoxlanışı",
          details: "Komandaların bioinformatik analizlərinin yekunlaşdırılması, elmi posterlərin və nəticələrin tərtibi.",
          icon: "fa-users"
        },
        {
          title: "İllik Elmi Sərgi, Konfrans & Sertifikatlaşdırma",
          tools: "WCU Böyük Konfrans Zalı, Poster Müdafiəsi",
          details: "Rektorluq və dəvət olunmuş alimlər qarşısında layihə müdafiəsi, qalib komandaların və məzunların mükafatlandırılması.",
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

// WCU Bioinformatika Klubu - İlkin Verilənlər Bazası (Local DB)

const INITIAL_DATA = {
  clubInfo: {
    name: "WCU Bioinformatika Klubu",
    englishName: "WCU Bioinformatics Club",
    university: "Qərbi Kaspi Universiteti (Western Caspian University)",
    year: "2026/2027",
    president: "Süleyman Mehdi oğlu Hacızadə",
    presidentTitle: "Təsisçi və Klub Sədri | Bioinformatika Mütəxəssisi",
    presidentEducation: "Western Caspian University, Biologiya (İngilis dili), 2021–2026",
    presidentBio: "Qərbi Kaspi Universiteti Biologiya (İngilis dili) 2021–2026 (V kurs tələbəsi). Azərbaycan Elm və Təhsil Nazirliyi Molekulyar Biologiya İnstitutunun (IMB) Hesablama Struktur Biologiyası Laboratoriyasında Bioinformatika Mütəxəssisi. Holberton School Azerbaijan Kompüter Elmləri məzunu.",
    presidentPhoto: "assets/images/president.jpg",
    presidentGithub: "https://github.com/SuleimanHajizadeh",
    phones: ["+994 70 550 69 07", "+994 99 350 69 07"],
    contactEmail: "suleyman.hacizade.232bioing@wcu.edu.az",
    githubRepo: "https://github.com/SuleimanHajizadeh",
    meetingLocation: "Əhməd Rəcəbli korpusu, Kompüter və Bio-laboratoriya mərkəzi",
    registrationVideo: {
      title: "Kluba Üzvlük Qeydiyyatı Video Bələdçisi",
      duration: "00:36",
      quality: "360p",
      description: "Qeydiyyat anketini düzgün və səhvsiz doldurmaq üçün addım-addım 36 saniyəlik səsli video təlimat.",
      videoUrl: "https://www.youtube.com/watch?v=1O_b3W_6V-w",
      videoEmbed: "https://www.youtube.com/embed/1O_b3W_6V-w"
    }
  },

  documents: [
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
    }
  ],

  events: [
    {
      id: "ev-1",
      title: "Klubun Böyük Açılış Tədbiri və Info-Session",
      category: "Açıq Tədbir",
      date: "20 Oktyabr 2026",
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

  tasks: [
    {
      id: "task-101",
      title: "Laboratoriya #1: Biopython ilə DNT Transkripsiyası və ORF Axtarışı",
      category: "Biopython & Kodlaşdırma",
      difficulty: "Başlanğıc / Orta",
      deadline: "15 Noyabr 2026",
      targetGroup: "Bütün Klub Üzvləri",
      status: "Aktiv",
      summary: "SARS-CoV-2 genomunun FASTA faylını oxuyaraq mRNT transkripsiyası, aminturşu translyasiyası və GC nisbətini hesablayan Biopython skripti hazırlayın.",
      imageUrl: "https://images.unsplash.com/photo-1530497610245-94d3c16cda28?auto=format&fit=crop&w=1200&q=80",
      imageCaption: "DNT ikili heliks modeli, translyasiya və hesablama biologiyası ardıcıllıq analizi",
      videoUrl: "https://www.youtube.com/watch?v=1O_b3W_6V-w",
      videoEmbed: "https://www.youtube.com/embed/1O_b3W_6V-w",
      videoTitle: "Biopython ilə DNT Analizi və FASTA Oxunması (360p İzahlı Dərslik)",
      videoDuration: "04:30",
      videoQuality: "360p",
      document: {
        name: "SARS_CoV_2_Spike_Reference.fasta",
        type: "fasta",
        size: "14.2 KB",
        url: "",
        rawContent: `>NC_045512.2_Spike_Glycoprotein_Region Severe acute respiratory syndrome coronavirus 2
ATGTTTGTTTTTCTTGTTTTATTGCCACTAGTCTCTAGTCAGTGTGTTAATCTTACAACCAGAACTCAATTACCCCCTGCATACACTAATTCTTTCACACGTGGTGTTTATTACCCTGACAAAGTTTTCAGATCCTCAGTTTTACATTCAACTCAGGACTTGTTCTTACCTTTCTTTTCCAATGTTACTTGGTTCCATGCTATACATGTCTCTGGGACCAATGGTACTAAGAGGTTTGATAACCCTGTCCTACCATTTAATGATGGTGTTTATTTTGCTTCCACTGAGAAGTCTAACATAATAAGAGGCTGGATTTTTGGTACTACTTTAGATTCGAAGACCCAGTCCCTACTTATTGTTAATAACGCTACTAATGTTGTTATTAAAGTCTGTGAATTTCAATTTTGTAATGATCCATTTTTGGGTGTTTATTACCACAAAAACAACAAAAGTTGGATGGAAAGTGAGTTCAGAGTTTATTCTAGTGCGAATAATTGCACTTTTGAATATGTCTCTCAGCCTTTTCTTATGGACCTTGAAGGAAAACAGGGTAATTTCAAAAATCTTAGGGAATTTGTGTTTAAGAATATTGATGGTTATTTTAAAATATATTCTAAGCACACGCCTATTAATTTAGTGCGTGATCTCCCTCAGGGTTTTTCGGCTTTAGAACCATTGGTAGATTTGCCAATAGGTATTAACATCACTAGGTTTCAAACTTTACTTGCTTTACATAGAAGTTATTTGACTCCTGGTGATTCTTCTTCAGGTTGGACAGCTGGTGCTGCAGCTTATTATGTGGGTTATCTTCAACCTAGGACTTTTCTATTAAAATATAATGAAAATGGAACCATTACAGATGCTGTAGACTGTGCACTTGACCCTCTCTCAGAAACAAAGTGTACGTTGAAATCCTTCACTGTAGAAAAAGGAATCTATCAAACTTCTAACTTTAGAGTCCAACCAACAGAATCTATTGTTAGATTTCCTAATATTACAAACTTGTGCCCTTTTGGTGAAGTTTTTAACGCCACCAGATTTGCATCTGTTTATGCTTGGAACAGGAAGAGAATCAGCAACTGTGTTGCTGATTATTCTGTCCTATATAATTCCGCATCATTTTCCACTTTTAAGTGTTATGGAGTGTCTCCTACTAAATTAAATGATCTCTGCTTTACTAATGTCTATGCAGATTCATTTGTAATTAGAGGTGATGAAGTCAGACAAATCGCTCCAGGGCAAACTGGAAAGATTGCTGATTATAATTATAAATTACCAGATGATTTTACAGGCTGCGTTATAGCTTGGAATTCTAACAATCTTGATTCTAAGGTTGGTGGTAATTATAATTACCTGTATAGATTGTTTAGGAAGTCTAATCTCAAACCTTTTGAGAGAGATATTTCAACTGAAATCTATCAGGCCGGTAGCACACCTTGTAATGGTGTTGAAGGTTTTAATTGTTACTTTCCTTTACAATCATATGGTTTCCAACCCACTAATGGTGTTGGTTACCAACCATACAGAGTAGTAGTACTTTCTTTTGAACTTCTACATGCACCAGCAACTGTTTGTGGACCTAAAAAGTCTACTAATTTGGTTAAAAACAAATGTGTCAATTTCAACTTCAATGGTTTAACAGGCACAGGTGTTCTTACTGAGTCTAACAAAAAGTTTCTGCCTTTCCAACAATTTGGCAGAGACATTGCTGACACTACTGATGCTGTCCGTGATCCACAGACACTTGAGATTCTTGACATTACACCATGTTCTTTTGGTGGTGTCAGTGTTATAACACCAGGAACAAATACTTCTAACCAGGTTGCTGTTCTTTATCAGGATGTTAACTGCACAGAAGTCCCTGTTGCTATTCATGCAGATCAACTTACTCCTACTTGGCGTGTTTATTCTACAGGTTCTAATGTTTTTCAAACACGTGCAGGCTGTTTAATAGGGGCTGAACATGTCAACAACTCATATGAGTGTGACATACCCATTGGTGCAGGTATATGCGCTAGTTATCAGACTCAGACTAATTCTCCTCGGCGGGCACGTAGTGTAGCTAGTCAATCCATCATTGCCTACACTATGTCACTTGGTGCAGAAAATTCAGTTGCTTACTCTAATAACTCTATTGCCATACCCACAAATTTTACTATTAGTGTTACCACAGAAATTCTACCAGTGTCTATGACCAAGACATCAGTAGATTGTACAATGTACATTTGTGGTGATTCAACTGAATGCAGCAATCTTTTGTTGCAATATGGCAGTTTTTGTACACAATTAAACCGTGCTTTAACTGGAATAGCTGTTGAACAAGACAAAAACACCCAAGAAGTTTTTGCACAAGTCAAACAAATTTACAAAACACCACCAATTAAAGATTTTGGTGGTTTTAATTTTTCACAAATATTACCAGATCCATCAAAACCAAGCAAGAGGTCATTTATTGAAGATCTACTTTTCAACAAAGTGACACTTGCAGATGCTGGCTTCATCAAACAATATGGTGATTGCCTTGGTGATATTGCTGCTAGAGACCTCATTTGTGCACAAAAGTTTAACGGCCTTACTGTTTTGCCACCTTTGCTCACAGATGAAATGATTGCTCAATACACTTCTGCACTGTTAGCGGGTACAATCACTTCTGGTTGGACCTTTGGTGCAGGTGCTGCATTACAAATACCATTTGCTATGCAAATGGCTTATAGGTTTAATGGTATTGGAGTTACACAGAATGTTCTCTATGAGAACCAAAAATTGATTGCCAACCAATTTAATAGTGCTATTGGCAAAATTCAAGACTCACTTTCTTCCACAGCAAGTGCACTTGGAAAACTTCAAGATGTGGTCAACCAAAATGCACAAGCTTTAAACACGCTTGTTAAACAACTTAGCTCCAATTTTGGTGCAATTTCAAGTGTTTTAAATGATATCCTTTCACGTCTTGACAAAGTTGAGGCTGAAGTGCAAATTGATAGGTTGATCACAGGCAGACTTCAAAGTTTGCAGACATATGTGACTCAACAATTAATTAGAGCTGCAGAAATCAGAGCTTCTGCTAATCTTGCTGCTACTAAAATGTCAGAGTGTGTACTTGGACAATCAAAAAGAGTTGATTTTTGTGGAAAGGGCTATCATCTTATGTCCTTCCCTCAGTCAGCACCTCATGGTGTAGTCTTCTTGCATGTGACTTATGTCCCTGCACAAGAAAAGAACTTCACAACTGCTCCTGCCATTTGTCATGATGGAAAAGCACACTTTCCTCGTGAAGGTGTCTTTGTTTCAAATGGCACACACTGGTTTGTAACACAAAGGAATTTTTATGAACCACAAATCATTACTACAGACAACACATTTGTGTCTGGTAACTGTGATGTTGTAATAGGAATTGTCAACAACACAGTTTATGATCCTTTGCAACCTGAATTAGACTCATTCAAGGAGGAGTTAGATAAATATTTTAAGAATCATACATCACCAGATGTTGATTTAGGTGACATCTCTGGCATTAATGCTTCAGTTGTAAACATTCAAAAAGAAATTGACCGCCTCAATGAGGTCGCCAAGAATTTAAATGAATCTCTCATCGATCTCCAAGAACTTGGAAAGTATGAGCAGTATATAAAATGGCCATGGTACATTTGGCTAGGTTTTATAGCTGGCTTGATTGCCATAGTAATGGTGACAATTATGCTTTGCTGTATGACCAGTTGCTGTAGTTGTCTCAAGGGCTGTTGTTCTTGTGGATCCTGCTGCAAATTTGATGAAGACGACTCTGAGCCAGTGCTCAAAGGAGTCAAATTACATTACACATAA`
      },
      instructions: `1. NCBI GenBank bazasından SARS-CoV-2 (Accession: NC_045512.2) FASTA sekvensini əldə edin və ya yuxarıdakı sənədi yükləmədən birbaşa tətbiq daxilində oxuyun.
2. Seq obyekti üzərində uzunluq, GC faizi və kodon tezliyini təyin edən funksiya yazın.
3. DNT zəncirini mRNT-yə transkripsiya edin və 6 mümkün oxu çərçivəsində (Open Reading Frame - ORF) zülallara translyasiya edin.
4. Spike (S) zülalına uyğun gələn ən uzun zülal seqmentini seçib nəticələrinizi Google Colab və ya GitHub repozitoriyasında saxlayaraq linki təhvil verin.`,
      starterCode: `# Biopython ilə Başlanğıc Nümunəsi
from Bio.Seq import Seq
from Bio import SeqIO

# Nümunə DNT ardıcıllığı
dna = Seq("ATGGCCATTGTAATGGGCCGCTGAAAGGGTGCCCGATAG")
print("Orijinal DNT:", dna)
print("Komplementar zəncir:", dna.complement())
print("mRNT transkripsiyası:", dna.transcribe())
print("Zülal translyasiyası:", dna.translate())

# GC faizinin hesablanması
gc_content = 100 * float(dna.count("G") + dna.count("C")) / len(dna)
print(f"GC nisbəti: {gc_content:.2f}%")`,
      resourceLink: "https://colab.research.google.com",
      resourceName: "Google Colab-da Başla",
      submissions: []
    },
    {
      id: "task-102",
      title: "Laboratoriya #2: PyMOL və AlphaFold ilə 3D Zülal Strukturu Analizi",
      category: "Struktur Biologiyası",
      difficulty: "Orta / İrəli",
      deadline: "28 Noyabr 2026",
      targetGroup: "Bütün Klub Üzvləri & Tədqiqat Komandası",
      status: "Aktiv",
      summary: "RCSB PDB bazasından Spike qlikoprotein (PDB ID: 6VXX) strukturunu yükləyərək PyMOL-da ikincili strukturları rəngləndirin və AlphaFold proqnozu ilə müqayisə edin.",
      imageUrl: "https://images.unsplash.com/photo-1532187863486-abf9dbad1b69?auto=format&fit=crop&w=1200&q=80",
      imageCaption: "PyMOL ilə 3D zülal kristalloqrafik modeli və alfa-spiral zəncirləri",
      videoUrl: "https://www.youtube.com/watch?v=FqB8Y_Qx4lI",
      videoEmbed: "https://www.youtube.com/embed/FqB8Y_Qx4lI",
      videoTitle: "PyMOL ilə 3D Zülal Vizuallaşdırması və Liqand Analizi (360p Dərslik)",
      videoDuration: "03:45",
      videoQuality: "360p",
      document: {
        name: "PyMOL_3D_Modeling_Protokol.md",
        type: "markdown",
        size: "6.8 KB",
        url: "",
        rawContent: `# PyMOL və AlphaFold ilə 3D Zülal Strukturu Analiz Protokolu
## Məqsəd və Elmi Tələblər:
RCSB PDB bazasından Spike qlikoprotein (6VXX) strukturunun yüklənməsi, liqand sahələrinin seçilməsi və AlphaFold DB proqnozu ilə müqayisəli qiymətləndirilməsi.

### 1. PyMOL Terminal Əmrləri:
\`\`\`bash
fetch 6VXX
remove solvent
show cartoon, chain A
color cyan, ss h
color orange, ss s
select rbd, chain A and resi 319-541
show surface, rbd
color yellow, rbd
set ray_opaque_background, 0
png spike_rbd_render.png, dpi=300
\`\`\`

### 2. AlphaFold pLDDT Təhlili:
- **pLDDT > 90**: Yüksək dəqiqlikli sahələr (Mavi)
- **70 < pLDDT < 90**: Yaxşı etibarlılıq (Açıq mavi)
- **50 < pLDDT < 70**: Aşağı etibarlılıq (Sarı)
- **pLDDT < 50**: Qeyri-müəyyən və ya nizamsız konformasiya (Narıncı/Qırmızı)`
      },
      instructions: `1. RCSB PDB-dən 6VXX strukturunu PyMOL daxilində 'fetch 6VXX' əmri ilə yükləyin.
2. Su molekullarını (remove solvent) və lazımsız heterogen atomları təmizləyin.
3. Zülalı 'cartoon' rejimində göstərib ikincili strukturlara görə rəngləndirin (alfa-spirallar: firuzəyi, beta-qatlar: narıncı).
4. Reseptor birləşmə domenini (RBD: Chain A, 319-541 aminturşuları) seçərək 'surface' formatında göstərin və yüksək keyfiyyətli skrinşot çəkin.
5. AlphaFold Database-dən (AF-P0DTC2-F1) pLDDT etibarlılıq xəritəsini çıxararaq müqayisəli qeyd yazın.`,
      starterCode: `# PyMOL Terminal Skripti
fetch 6VXX
hide everything
show cartoon, chain A
color cyan, ss h
color orange, ss s
select rbd, chain A and resi 319-541
show surface, rbd
color yellow, rbd
set ray_opaque_background, 0
png spike_rbd_render.png, dpi=300`,
      resourceLink: "https://www.rcsb.org/structure/6VXX",
      resourceName: "RCSB PDB 6VXX Səhifəsi",
      submissions: []
    },
    {
      id: "task-103",
      title: "Laboratoriya #3: NCBI BLAST ilə Naməlum Sekvensin Təyini",
      category: "Genomika & Bazalar",
      difficulty: "Başlanğıc",
      deadline: "10 Dekabr 2026",
      targetGroup: "Bütün Klub Üzvləri",
      status: "Aktiv",
      summary: "Təqdim olunan naməlum DNT sekvensini NCBI Nucleotide BLAST (blastn) ilə axtararaq növü, gen ailəsini və E-value göstəricisini təyin edin.",
      imageUrl: "https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=1200&q=80",
      imageCaption: "NCBI GenBank və BLAST ardıcıllıq uyğunlaşdırma matrisi",
      videoUrl: "https://www.youtube.com/watch?v=jW_o3bZ8FmE",
      videoEmbed: "https://www.youtube.com/embed/jW_o3bZ8FmE",
      videoTitle: "NCBI BLAST İstifadə Qaydaları və Nəticələrin Təhlili (360p)",
      videoDuration: "04:50",
      videoQuality: "360p",
      document: {
        name: "Unknown_Sample_Query.fasta",
        type: "fasta",
        size: "1.8 KB",
        url: "",
        rawContent: `>Unknown_WCU_Sample_2026_Calmodulin_Like_Gene
ATGGCTGATCAACTGACTGAGGAGCAGATTGCAGAATTCAAGGAAGCATTCTCCCTATTT
GACAAGGATGGGGACGGCACTATCACAACAAAGGAGCTGGGCACTGTGATGCGGTCCCTG
GGACAGAACCCTACAGAAGCAGAGCTACAGGACATGATTAATGAAGTGGATGCTGATGGA
AATGGCACCATTGACTTCCCCGAATTTTTGACTATGATGGCTAGAAAAATGAAAGACACA
GACAGTGAAGAAGAAATTAGAGAAGCGTTCCGTGTGTTTGATAAGGATGGCAATGGCTAC`
      },
      instructions: `1. Aşağıdakı starter kod blokundakı naməlum FASTA ardıcıllığını kopyalayın və ya sənədi tətbiqdaxili baxışda incələyin.
2. NCBI BLAST (blastn) rəsmi platformasına daxil olaraq ardıcıllığı daxil edin və standart nr/nt bazası üzrə axtarış başladın.
3. Ən yüksək identiklik (Percent Identity) və 0-a yaxın E-value göstəricisinə malik ilk 3 nəticəni qeyd edin.
4. Bu genin canlı orqanizmdə hansı bioloji və fizioloji rola malik olduğunu 3-4 cümlə ilə izah edərək təhvil verin.`,
      starterCode: `>Unknown_WCU_Sample_2026
ATGGCTGATCAACTGACTGAGGAGCAGATTGCAGAATTCAAGGAAGCATTCTCCCTATTT
GACAAGGATGGGGACGGCACTATCACAACAAAGGAGCTGGGCACTGTGATGCGGTCCCTG
GGACAGAACCCTACAGAAGCAGAGCTACAGGACATGATTAATGAAGTGGATGCTGATGGA
AATGGCACCATTGACTTCCCCGAATTTTTGACTATGATGGCTAGAAAAATGAAAGACACA
GACAGTGAAGAAGAAATTAGAGAAGCGTTCCGTGTGTTTGATAAGGATGGCAATGGCTAC`,
      resourceLink: "https://blast.ncbi.nlm.nih.gov/Blast.cgi",
      resourceName: "NCBI BLAST Aləti",
      submissions: []
    }
  ],

  members: [
    {
      "id": "mem-fatima-01",
      "fullName": "Fatimə Piriyeva",
      "username": "fatimapirieva",
      "email": "fatimapirieva700@gmail.com",
      "phone": "+994 99 730 66 03",
      "password": "fatime2009",
      "role": "Klub Üzvü",
      "university": "Xəzər Universiteti",
      "faculty": "Xəzər Universiteti - Təbiət Elmləri",
      "major": "Biologiya müəllimliyi",
      "course": "II Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=fatimapirieva",
      "photo": "",
      "skills": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Süni İntellekt və Biotibb ML"
      ],
      "motivation": "Bioinformatika sahəsində yeni bilik və bacarıqlara yiyələnmək istəyirəm.",
      "yearGoal": "Sərbəst şəkildə şəxsi elmi məqaləmi yazmaq.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-zehra-01",
      "fullName": "Zəhra Mehralizadə",
      "username": "zehra_mehralizade",
      "email": "zehramehralizade19@gmail.com",
      "phone": "+994 55 352 72 23",
      "password": "19122007Z",
      "role": "Klub Üzvü",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Biologiya",
      "course": "II Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=zehra_mehralizade",
      "photo": "",
      "skills": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Süni İntellekt və Biotibb ML"
      ],
      "motivation": "Texniki məlumatlarımı daha üst səviyyəyə qaldırıb biologiya ilə inteqrasiya etmək istəyirəm. WCU Bioinformatika klubunun müasir standartları ilə özümü inkişaf etdirmək arzusundayam.",
      "yearGoal": "Şəxsi elmi məqaləmi hazırlamaq və beynəlxalq layihələrdə iştirak etmək.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-melek-01",
      "fullName": "Mələk Orucova",
      "username": "melek_08",
      "email": "melek.orucova@wcu.edu.az",
      "phone": "+994 50 712 34 56",
      "password": "MelekBio2026!",
      "role": "Klub Üzvü",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya (Biotexnologiya)",
      "course": "III Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=melek_08",
      "photo": "",
      "skills": [
        "Python",
        "Bioinformatika",
        "DNT Analizi",
        "NCBI"
      ],
      "motivation": "Biotexnologiya və molekulyar biologiya sahəsində nəzəri biliklərimi bioinformatika və DNT analizi ilə birləşdirmək.",
      "yearGoal": "Bioloji böyük verilənlər üzərində işləyərək mutasiyaların xəritələnməsi və zülal qarşılıqlı təsirlərini öyrənmək.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-nazryn-01",
      "fullName": "Nəzrin Məlikova",
      "username": "nazryn",
      "email": "nazryn.melikova@wcu.edu.az",
      "phone": "+994 50 445 12 34",
      "password": "NazrynBio2026!",
      "role": "Klub Üzvü",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya",
      "course": "II Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=nazryn",
      "photo": "",
      "skills": [
        "Python",
        "Biologiya",
        "Genom Analizi",
        "NCBI"
      ],
      "motivation": "Bioinformatika və genom analizlərində praktiki təcrübə qazanmaq və laboratoriya seminarlarında fəal iştirak etmək.",
      "yearGoal": "Genom sekvenslərinin analizi və Biopython ilə praktiki kodlaşdırma bacarığı qazanmaq.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-xadica-01",
      "fullName": "Xədicə Piriyeva",
      "username": "xadicapiriyeva",
      "email": "xadica.piriyeva2025@khazar.org",
      "phone": "+994 77 315 03 08",
      "password": "Doctor2025",
      "role": "Klub Üzvü",
      "university": "Xəzər Universiteti",
      "faculty": "Xəzər Universiteti - Həyat Elmləri",
      "major": "Biotexnologiya",
      "course": "II Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=xadicapiriyeva",
      "photo": "",
      "skills": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı"
      ],
      "motivation": "Bioinformatika öyrənmək, bu sahədə özümü təkmilləşdirmək istəyirəm.",
      "yearGoal": "Şəxsi elmi məqaləmdə bioinformatikanın yeniliklərindən faydalanaraq daha düzgün rəqəmlərlə iş hazırlamaq.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-sedef-01",
      "fullName": "Sədəf Süleyman",
      "username": "sedef",
      "email": "sedef.suleyman@wcu.edu.az",
      "phone": "+994 55 612 34 78",
      "password": "SedefBio2026!",
      "role": "Klub Üzvü",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya",
      "course": "III Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=sedef",
      "photo": "",
      "skills": [
        "Genomika",
        "Bioinformatika",
        "DNT Analizi",
        "Python"
      ],
      "motivation": "Bioinformatika və molekulyar biologiya sahəsində elmi layihələrdə və laboratoriya tədqiqatlarında iştirak etmək.",
      "yearGoal": "Genom verilənlərinin emalı və BLAST alətləri ilə gen annotasiyası aparmaq.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-sebnem-01",
      "fullName": "Şəbnəm Kərimova",
      "username": "sebnemkerim",
      "email": "sebnemkerim@gmail.com",
      "phone": "+994 70 821 54 90",
      "password": "SebnemBio2026!",
      "role": "Klub Üzvü",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya",
      "course": "II Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=sebnemkerim",
      "photo": "",
      "skills": [
        "Biotexnologiya",
        "Python",
        "Bioinformatika"
      ],
      "motivation": "Müasir bioinformatika texnologiyalarını mənimsəmək və elmi məqalələrin təhlilində ixtisaslaşmaq.",
      "yearGoal": "Python ilə bioloji məlumatların avtomatlaşdırılmış emalı və vizuallaşdırılması bacarıqlarını əldə etmək.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-gulshan-01",
      "fullName": "Gülşən Məhərrəmova",
      "username": "gulshan_bio",
      "email": "gulshan.maharramova@bdu.edu.az",
      "phone": "+994 51 987 65 43",
      "password": "GulshanBio2026!",
      "role": "Klub Üzvü",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Biologiya",
      "course": "III Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=gulshan_bio",
      "photo": "",
      "skills": [
        "Genomika",
        "Struktur Biologiyası",
        "NCBI",
        "BLAST"
      ],
      "motivation": "Molekulyar biologiya və bioinformatikanın kəsişməsində innovativ layihələrdə çalışmaq.",
      "yearGoal": "3D zülal modelləşdirməsi və PyMOL vasitəsilə zülal-liqand qarşılıqlı təsirlərini öyrənmək.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-xaqan-01",
      "fullName": "Xaqan Əliyev",
      "username": "xaqan",
      "email": "xaqan.aliyev@wcu.edu.az",
      "phone": "+994 50 334 56 78",
      "password": "XaqanWCU2026!",
      "role": "Klub Üzvü",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Mühəndislik Məktəbi",
      "major": "Kompüter Mühəndisliyi",
      "course": "II Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=xaqan",
      "photo": "",
      "skills": [
        "Python",
        "Linux / Bash",
        "C++",
        "Alqoritmlər"
      ],
      "motivation": "Hesablama alqoritmlərini və proqramlaşdırma vərdişlərini bioloji məlumatların analizinə yönəltmək.",
      "yearGoal": "DNT hizalanması alqoritmlərinin (Needleman-Wunsch) tətbiqi və optimallaşdırılması.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-anar-01",
      "fullName": "Anar Mirzəyev",
      "username": "themirzaew",
      "email": "themirzaew@gmail.com",
      "phone": "+994 55 901 23 45",
      "password": "MirzaewBio2026!",
      "role": "Klub Üzvü",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biotexnologiya",
      "course": "III Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=themirzaew",
      "photo": "",
      "skills": [
        "Python",
        "Git/GitHub",
        "Genom Analizi",
        "Biotexnologiya"
      ],
      "motivation": "Biotexnoloji proseslərin bioinformatik modelləşdirilməsi və klubun elmi tədqiqatlarında iştirak.",
      "yearGoal": "Böyük genom verilənləri üzərində hesablama analizləri aparmaq və elmi məqalə hazırlamaq.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-zaur-01",
      "fullName": "Zaur Əhmədov",
      "username": "zaur",
      "email": "zaur.ahmedov@bdu.edu.az",
      "phone": "+994 77 456 78 90",
      "password": "ZaurBio2026!",
      "role": "Klub Üzvü",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Biologiya",
      "course": "II Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=zaur",
      "photo": "",
      "skills": [
        "Genomika",
        "Bioinformatika",
        "NCBI",
        "Python"
      ],
      "motivation": "Bioinformatika alətlərini öyrənmək, genetik xəstəliklərin molekulyar əsaslarını araşdırmaq.",
      "yearGoal": "NGS sekvens analizləri və mutasiyaların müəyyənləşdirilməsi metodologiyasını dərindən öyrənmək.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-farzaliyev-01",
      "fullName": "Fərzəliyev",
      "username": "rachemfrz",
      "email": "rachemfrz@gmail.com",
      "phone": "+994 50 678 19 02",
      "password": "RachemFrz2026!",
      "role": "Klub Üzvü",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biotexnologiya",
      "course": "II Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=rachemfrz",
      "photo": "",
      "skills": [
        "Python",
        "Biopython",
        "Linux Bash",
        "BLAST"
      ],
      "motivation": "Linux terminalı və Biopython ilə böyük bioloji faylların süzülməsi və emalı boru xətlərini qurmaq.",
      "yearGoal": "Biotexnoloji laboratoriya nəticələrinin hesablama bioinformatikası ilə birgə analizi.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-sakina-01",
      "fullName": "Səkinə Rüstəmova",
      "username": "sakina_rustamova",
      "email": "sakina.rustamova@wcu.edu.az",
      "phone": "+994 77 345 90 12",
      "password": "SakinaR2026!",
      "role": "Klub Üzvü",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya (İngilis dili)",
      "course": "III Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=sakina_rustamova",
      "photo": "",
      "skills": [
        "PyMOL",
        "AlphaFold",
        "3D Zülal Modelləşdirməsi",
        "Python"
      ],
      "motivation": "AlphaFold və PyMOL vasitəsilə 3D zülal modelləşdirməsi və struktur bioinformatikası üzrə tədqiqatlar aparmaq.",
      "yearGoal": "Zülalların 3D strukturlarının təhlili və zülal-liqand qarşılıqlı təsirlərinin modelləşdirilməsi.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem-zeyn66632-01",
      "fullName": "Zeynəb Rzayeva",
      "username": "zeyn66632",
      "email": "zeynab.rzayeva@wcu.edu.az",
      "phone": "+994 55 412 88 34",
      "password": "Zeyn66632!",
      "role": "Klub Üzvü",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya",
      "course": "III Kurs",
      "joinDate": "11.10.2026",
      "registeredAt": "2026-10-11",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=zeyn66632",
      "photo": "",
      "skills": [
        "Python",
        "Git/GitHub",
        "Genom Analizi",
        "DNT Analizi"
      ],
      "motivation": "Genetik xəstəliklərin DNT sekvenslərində mutasiyalarını Python və bioinformatika alətləri ilə araşdırmaq.",
      "yearGoal": "DNT və RNT sekvenslərinin qlobal və lokal hizalanmasını dərindən öyrənmək.",
      "customTasks": [],
      "notes": []
    },
    {
      "id": "mem_sefanya_01",
      "fullName": "Sefanya Hacızadə",
      "username": "sefanyahajizadeh",
      "email": "sefanyahajizadeh@gmail.com",
      "phone": "+994 99 350 69 07",
      "password": "Sefanya993506907",
      "role": "Klub Üzvü",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya (İngilis dili)",
      "course": "III Kurs",
      "joinDate": "09.10.2026",
      "registeredAt": "2026-10-09",
      "status": "Aktiv",
      "avatar": "https://api.dicebear.com/7.x/bottts/svg?seed=sefanyahajizadeh",
      "photo": "",
      "skills": [
        "Python",
        "Genomika",
        "Bioinformatika",
        "DNT Analizi"
      ],
      "motivation": "Bioinformatika və genomika sahəsində praktiki təcrübə qazanmaq və laboratoriya layihələrində fəal iştirak etmək.",
      "yearGoal": "Python və Biopython ilə genom ardıcıllıqlarının avtomatlaşdırılmış analizi və NCBI bazaları ilə iş bacarığı qazanmaq.",
      "customTasks": [],
      "notes": []
    }
  ],

  applications: [
    {
      "id": "app-fatima-01",
      "memberId": "mem-fatima-01",
      "fullName": "Fatimə Piriyeva",
      "email": "fatimapirieva700@gmail.com",
      "phone": "+994 99 730 66 03",
      "username": "fatimapirieva",
      "password": "fatime2009",
      "university": "Xəzər Universiteti",
      "faculty": "Xəzər Universiteti - Təbiət Elmləri",
      "major": "Biologiya müəllimliyi",
      "course": "II Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "programmingSkill": "Baza səviyyə",
      "tools": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Süni İntellekt və Biotibb ML"
      ],
      "bioTools": [
        "NCBI",
        "UniProt"
      ],
      "researchTracks": [
        "Genomika",
        "Biotibb"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 2–4 saat",
      "motivation": "Bioinformatika sahəsində yeni bilik və bacarıqlara yiyələnmək istəyirəm.",
      "yearGoal": "Sərbəst şəkildə şəxsi elmi məqaləmi yazmaq.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-zehra-01",
      "memberId": "mem-zehra-01",
      "fullName": "Zəhra Mehralizadə",
      "email": "zehramehralizade19@gmail.com",
      "phone": "+994 55 352 72 23",
      "username": "zehra_mehralizade",
      "password": "19122007Z",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Biologiya",
      "course": "II Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "gpa": "85.4",
      "programmingSkill": "Baza səviyyə",
      "tools": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Süni İntellekt və Biotibb ML"
      ],
      "bioTools": [
        "NCBI",
        "PDB"
      ],
      "researchTracks": [
        "Genomika",
        "Struktur Biologiyası"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Texniki məlumatlarımı daha üst səviyyəyə qaldırıb biologiya ilə inteqrasiya etmək istəyirəm.",
      "yearGoal": "Şəxsi elmi məqaləmi hazırlamaq və beynəlxalq layihələrdə iştirak etmək.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-melek-01",
      "memberId": "mem-melek-01",
      "fullName": "Mələk Orucova",
      "email": "melek.orucova@wcu.edu.az",
      "phone": "+994 50 712 34 56",
      "username": "melek_08",
      "password": "MelekBio2026!",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya (Biotexnologiya)",
      "course": "III Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "gpa": "89.5",
      "programmingSkill": "Orta səviyyə (Python)",
      "tools": [
        "Python",
        "Biopython",
        "Git/GitHub"
      ],
      "bioTools": [
        "NCBI",
        "UniProt",
        "Ensembl"
      ],
      "researchTracks": [
        "Genom Analizi",
        "Molekulyar Biotexnologiya"
      ],
      "roleInterest": "Aktiv Tələbə / Tədqiqatçı",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Biotexnologiya və molekulyar biologiya sahəsində nəzəri biliklərimi bioinformatika və DNT analizi ilə birləşdirmək.",
      "yearGoal": "Bioloji böyük verilənlər üzərində işləyərək mutasiyaların xəritələnməsi və zülal qarşılıqlı təsirlərini öyrənmək.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-nazryn-01",
      "memberId": "mem-nazryn-01",
      "fullName": "Nəzrin Məlikova",
      "email": "nazryn.melikova@wcu.edu.az",
      "phone": "+994 50 445 12 34",
      "username": "nazryn",
      "password": "NazrynBio2026!",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya",
      "course": "II Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "programmingSkill": "Baza səviyyə (Python)",
      "tools": [
        "Python",
        "Biologiya",
        "Genom Analizi"
      ],
      "bioTools": [
        "NCBI",
        "UniProt"
      ],
      "researchTracks": [
        "Genom Analizi"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Bioinformatika və genom analizlərində praktiki təcrübə qazanmaq və laboratoriya seminarlarında fəal iştirak etmək.",
      "yearGoal": "Genom sekvenslərinin analizi və Biopython ilə praktiki kodlaşdırma bacarığı qazanmaq.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-xadica-01",
      "memberId": "mem-xadica-01",
      "fullName": "Xədicə Piriyeva",
      "email": "xadica.piriyeva2025@khazar.org",
      "phone": "+994 77 315 03 08",
      "username": "xadicapiriyeva",
      "password": "Doctor2025",
      "university": "Xəzər Universiteti",
      "faculty": "Xəzər Universiteti - Həyat Elmləri",
      "major": "Biotexnologiya",
      "course": "II Kurs",
      "studyLang": "İngilis bölməsi",
      "gpa": "87.42",
      "programmingSkill": "Baza səviyyə",
      "tools": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı"
      ],
      "bioTools": [
        "NCBI",
        "PDB"
      ],
      "researchTracks": [
        "Genomika",
        "Struktur Biologiyası"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 2–4 saat",
      "motivation": "Bioinformatika öyrənmək, bu sahədə özümü təkmilləşdirmək istəyirəm.",
      "yearGoal": "Şəxsi elmi məqaləmdə bioinformatikanın yeniliklərindən faydalanaraq daha düzgün rəqəmlərlə iş hazırlamaq.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-sedef-01",
      "memberId": "mem-sedef-01",
      "fullName": "Sədəf Süleyman",
      "email": "sedef.suleyman@wcu.edu.az",
      "phone": "+994 55 612 34 78",
      "username": "sedef",
      "password": "SedefBio2026!",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya",
      "course": "III Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "programmingSkill": "Orta səviyyə (Python)",
      "tools": [
        "Genomika",
        "Bioinformatika",
        "DNT Analizi",
        "Python"
      ],
      "bioTools": [
        "NCBI",
        "BLAST"
      ],
      "researchTracks": [
        "Genomika",
        "Bioinformatika"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Bioinformatika və molekulyar biologiya sahəsində elmi layihələrdə və laboratoriya tədqiqatlarında iştirak etmək.",
      "yearGoal": "Genom verilənlərinin emalı və BLAST alətləri ilə gen annotasiyası aparmaq.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-sebnem-01",
      "memberId": "mem-sebnem-01",
      "fullName": "Şəbnəm Kərimova",
      "email": "sebnemkerim@gmail.com",
      "phone": "+994 70 821 54 90",
      "username": "sebnemkerim",
      "password": "SebnemBio2026!",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya",
      "course": "II Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "programmingSkill": "Baza səviyyə (Python)",
      "tools": [
        "Biotexnologiya",
        "Python",
        "Bioinformatika"
      ],
      "bioTools": [
        "NCBI",
        "UniProt"
      ],
      "researchTracks": [
        "Biotexnologiya"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Müasir bioinformatika texnologiyalarını mənimsəmək və elmi məqalələrin təhlilində ixtisaslaşmaq.",
      "yearGoal": "Python ilə bioloji məlumatların avtomatlaşdırılmış emalı və vizuallaşdırılması bacarıqlarını əldə etmək.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-gulshan-01",
      "memberId": "mem-gulshan-01",
      "fullName": "Gülşən Məhərrəmova",
      "email": "gulshan.maharramova@bdu.edu.az",
      "phone": "+994 51 987 65 43",
      "username": "gulshan_bio",
      "password": "GulshanBio2026!",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Biologiya",
      "course": "III Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "programmingSkill": "Baza səviyyə",
      "tools": [
        "Genomika",
        "Struktur Biologiyası",
        "NCBI",
        "BLAST"
      ],
      "bioTools": [
        "NCBI",
        "PDB",
        "PyMOL"
      ],
      "researchTracks": [
        "Struktur Biologiyası"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Molekulyar biologiya və bioinformatikanın kəsişməsində innovativ layihələrdə çalışmaq.",
      "yearGoal": "3D zülal modelləşdirməsi və PyMOL vasitəsilə zülal-liqand qarşılıqlı təsirlərini öyrənmək.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-xaqan-01",
      "memberId": "mem-xaqan-01",
      "fullName": "Xaqan Əliyev",
      "email": "xaqan.aliyev@wcu.edu.az",
      "phone": "+994 50 334 56 78",
      "username": "xaqan",
      "password": "XaqanWCU2026!",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Mühəndislik Məktəbi",
      "major": "Kompüter Mühəndisliyi",
      "course": "II Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "programmingSkill": "İrəli (Python, C++, Linux)",
      "tools": [
        "Python",
        "Linux / Bash",
        "C++",
        "Alqoritmlər"
      ],
      "bioTools": [
        "BLAST",
        "NCBI"
      ],
      "researchTracks": [
        "Alqoritmlər",
        "Hesablama Modelləri"
      ],
      "roleInterest": "Texniki Mentor / Layihəçi",
      "weeklyTime": "Həftədə 6–8 saat",
      "motivation": "Hesablama alqoritmlərini və proqramlaşdırma vərdişlərini bioloji məlumatların analizinə yönəltmək.",
      "yearGoal": "DNT hizalanması alqoritmlərinin (Needleman-Wunsch) tətbiqi və optimallaşdırılması.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-anar-01",
      "memberId": "mem-anar-01",
      "fullName": "Anar Mirzəyev",
      "email": "themirzaew@gmail.com",
      "phone": "+994 55 901 23 45",
      "username": "themirzaew",
      "password": "MirzaewBio2026!",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biotexnologiya",
      "course": "III Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "programmingSkill": "Orta səviyyə (Python)",
      "tools": [
        "Python",
        "Git/GitHub",
        "Genom Analizi",
        "Biotexnologiya"
      ],
      "bioTools": [
        "NCBI",
        "UniProt"
      ],
      "researchTracks": [
        "Biotexnologiya",
        "Genom Analizi"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Biotexnoloji proseslərin bioinformatik modelləşdirilməsi və klubun elmi tədqiqatlarında iştirak.",
      "yearGoal": "Böyük genom verilənləri üzərində hesablama analizləri aparmaq və elmi məqalə hazırlamaq.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-zaur-01",
      "memberId": "mem-zaur-01",
      "fullName": "Zaur Əhmədov",
      "email": "zaur.ahmedov@bdu.edu.az",
      "phone": "+994 77 456 78 90",
      "username": "zaur",
      "password": "ZaurBio2026!",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Biologiya",
      "course": "II Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "programmingSkill": "Baza səviyyə (Python)",
      "tools": [
        "Genomika",
        "Bioinformatika",
        "NCBI",
        "Python"
      ],
      "bioTools": [
        "NCBI",
        "Ensembl"
      ],
      "researchTracks": [
        "Genomika"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Bioinformatika alətlərini öyrənmək, genetik xəstəliklərin molekulyar əsaslarını araşdırmaq.",
      "yearGoal": "NGS sekvens analizləri və mutasiyaların müəyyənləşdirilməsi metodologiyasını dərindən öyrənmək.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-farzaliyev-01",
      "memberId": "mem-farzaliyev-01",
      "fullName": "Fərzəliyev",
      "email": "rachemfrz@gmail.com",
      "phone": "+994 50 678 19 02",
      "username": "rachemfrz",
      "password": "RachemFrz2026!",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biotexnologiya",
      "course": "II Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "programmingSkill": "Orta səviyyə (Python, Linux Bash)",
      "tools": [
        "Python",
        "Biopython",
        "Linux Bash",
        "BLAST"
      ],
      "bioTools": [
        "NCBI GenBank",
        "BLAST",
        "PDB"
      ],
      "researchTracks": [
        "Biotexnologiya",
        "Struktur Biologiyası"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 6–8 saat",
      "motivation": "Linux terminalı və Biopython ilə böyük bioloji faylların süzülməsi və emalı boru xətlərini qurmaq.",
      "yearGoal": "Biotexnoloji laboratoriya nəticələrinin hesablama bioinformatikası ilə birgə analizi.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-sakina-01",
      "memberId": "mem-sakina-01",
      "fullName": "Səkinə Rüstəmova",
      "email": "sakina.rustamova@wcu.edu.az",
      "phone": "+994 77 345 90 12",
      "username": "sakina_rustamova",
      "password": "SakinaR2026!",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya (İngilis dili)",
      "course": "III Kurs",
      "studyLang": "İngilis bölməsi",
      "programmingSkill": "Başlanğıc (Python)",
      "tools": [
        "Python",
        "Google Colab",
        "Excel Data"
      ],
      "bioTools": [
        "AlphaFold DB",
        "UniProt",
        "RCSB PDB"
      ],
      "researchTracks": [
        "3D Struktur Biologiyası",
        "AlphaFold",
        "PyMOL"
      ],
      "roleInterest": "Aktiv Tələbə / Tədqiqatçı",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "AlphaFold və PyMOL vasitəsilə 3D zülal modelləşdirməsi və struktur bioinformatikası üzrə tədqiqatlar aparmaq.",
      "yearGoal": "Zülalların 3D strukturlarının təhlili və zülal-liqand qarşılıqlı təsirlərinin modelləşdirilməsi.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-zeyn66632-01",
      "memberId": "mem-zeyn66632-01",
      "fullName": "Zeynəb Rzayeva",
      "email": "zeynab.rzayeva@wcu.edu.az",
      "phone": "+994 55 412 88 34",
      "username": "zeyn66632",
      "password": "Zeyn66632!",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya",
      "course": "III Kurs",
      "studyLang": "Azərbaycan bölməsi",
      "programmingSkill": "Baza səviyyə (Python)",
      "tools": [
        "Python",
        "Git/GitHub",
        "VS Code"
      ],
      "bioTools": [
        "NCBI",
        "UniProt",
        "PubMed"
      ],
      "researchTracks": [
        "Molekulyar Genetika",
        "Genom Analizi"
      ],
      "roleInterest": "Aktiv Tələbə / Tədqiqatçı",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Genetik xəstəliklərin DNT sekvenslərində mutasiyalarını Python və bioinformatika alətləri ilə araşdırmaq.",
      "yearGoal": "DNT və RNT sekvenslərinin qlobal və lokal hizalanmasını dərindən öyrənmək.",
      "dateApplied": "2026-10-11",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    },
    {
      "id": "app-sefanya-01",
      "memberId": "mem_sefanya_01",
      "fullName": "Sefanya Hacızadə",
      "email": "sefanyahajizadeh@gmail.com",
      "phone": "+994 99 350 69 07",
      "username": "sefanyahajizadeh",
      "password": "Sefanya993506907",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya (İngilis dili)",
      "course": "III Kurs",
      "studyLang": "İngilis bölməsi",
      "programmingSkill": "Orta səviyyə (Python)",
      "tools": [
        "Python",
        "Biopython",
        "Git/GitHub"
      ],
      "bioTools": [
        "NCBI",
        "UniProt",
        "PDB"
      ],
      "researchTracks": [
        "Struktur Bioinformatikası",
        "Genom Analizi"
      ],
      "roleInterest": "Aktiv Tələbə / İştirakçı",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Bioinformatika və genomika sahəsində praktiki təcrübə qazanmaq və laboratoriya layihələrində fəal iştirak etmək.",
      "yearGoal": "Python və Biopython ilə genom ardıcıllıqlarının avtomatlaşdırılmış analizi və NCBI bazaları ilə iş bacarığı qazanmaq.",
      "dateApplied": "2026-10-09",
      "status": "Təsdiqləndi",
      "adminNotes": "Rəsmi təsdiqlənmiş klub üzvü."
    }
  ],

  memberNotes: [],

  teachers: [
    {
      "id": "teacher-1",
      "fullName": "Dos. Dr. Rəşad İsmayılov",
      "title": "Dosent, Biologiya Elmləri Üzrə Fəlsəfə Doktoru",
      "academicDegree": "PhD / Dosent",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "department": "Təbiət Elmləri Kafedrası",
      "email": "rashad.ismayilov@wcu.edu.az",
      "phone": "+994 50 123 45 67",
      "username": "rashad_ismayilov",
      "password": "wcuTeacher2026",
      "photo": "",
      "specialties": [
        "Molekulyar Genetika",
        "Genom Analizi",
        "Biostatistika"
      ],
      "orcid": "0000-0002-1825-0097",
      "googleScholar": "https://scholar.google.com",
      "officeLocation": "Əhməd Rəcəbli korpusu, Otaq 312",
      "consultationHours": "Çərşənbə axşamı və Cümə: 14:00 - 16:00",
      "bio": "Bioinformatika və molekulyar biologiya sahəsində 12 illik elmi-pedaqoji təcrübə. Genom sekvenslənməsi və filogenetik təhlillər üzrə klubun akademik elmi məsləhətçisi və mentoru.",
      "status": "Aktiv",
      "registeredAt": "2026-10-10",
      "approvedAt": "2026-10-10",
      "approvedBy": "Süleyman Hacızadə (Klub Sədri)"
    }
  ],

  teacherApplications: [
    {
      "id": "teach-app-1",
      "teacherId": "teacher-1",
      "fullName": "Dos. Dr. Rəşad İsmayılov",
      "title": "Dosent, Biologiya Elmləri Üzrə Fəlsəfə Doktoru",
      "academicDegree": "PhD / Dosent",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "department": "Təbiət Elmləri Kafedrası",
      "email": "rashad.ismayilov@wcu.edu.az",
      "phone": "+994 50 123 45 67",
      "username": "rashad_ismayilov",
      "password": "wcuTeacher2026",
      "specialties": [
        "Molekulyar Genetika",
        "Genom Analizi",
        "Biostatistika"
      ],
      "orcid": "0000-0002-1825-0097",
      "officeLocation": "Əhməd Rəcəbli korpusu, Otaq 312",
      "consultationHours": "Çərşənbə axşamı və Cümə: 14:00 - 16:00",
      "bio": "Bioinformatika və molekulyar biologiya sahəsində 12 illik elmi-pedaqoji təcrübə. Genom sekvenslənməsi və filogenetik təhlillər üzrə klubun akademik elmi məsləhətçisi və mentoru.",
      "status": "Təsdiqləndi",
      "dateApplied": "2026-10-10",
      "adminNotes": "Sədr tərəfindən rəsmi akademik mentor olaraq təsdiqlənmişdir."
    }
  ],

  teacherAnnouncements: [
    {
      "id": "teach-ann-1",
      "teacherId": "teacher-1",
      "teacherName": "Dos. Dr. Rəşad İsmayılov",
      "teacherTitle": "Dosent / Elmi Məsləhətçi",
      "title": "NCBI BLAST və DNT Düzülüşü üzrə Praktiki Məsləhət Saatı",
      "category": "Məsləhət və Elmi Dəstək",
      "content": "Hörmətli klub üzvləri, NCBI BLAST alətində E-value statistikası və FASTA formatlarının düzgün parser edilməsi ilə bağlı sualları olan tələbələr üçün bu Cümə saat 15:00-da laboratoriyada və Zoom platformasında canlı açıq məsləhət saatı təşkil olunur.",
      "resourceLink": "https://blast.ncbi.nlm.nih.gov/Blast.cgi",
      "resourceLabel": "NCBI BLAST Rəsmi Portalı",
      "meetingInfo": "Otaq #304 & Zoom Linki",
      "createdAt": "2026-10-12",
      "badge": "Mühüm"
    }
  ]
};

const CURRENT_DATA_VERSION = "2026.10.14.v22_teacher_portal_president_approval";

// Real-time Sinxronizasiya Mühərriki (Cross-Tab və PWA Canlı Əlaqə)
const SyncEngine = {
  channel: typeof BroadcastChannel !== "undefined" ? new BroadcastChannel("wcu_bio_sync_channel") : null,
  broadcast(type, payload = {}) {
    if (this.channel) {
      try {
        this.channel.postMessage({ type, payload, timestamp: Date.now() });
      } catch (e) {
        console.warn("SyncEngine broadcast error:", e);
      }
    }
  },
  listen(callback) {
    if (this.channel) {
      this.channel.onmessage = (event) => {
        if (event && event.data) callback(event.data);
      };
    }
    window.addEventListener("storage", (e) => {
      if (e.key === "wcu_bioinfo_club_data") {
        callback({ type: "STORAGE_UPDATED", timestamp: Date.now() });
      }
    });
  }
};
window.SyncEngine = SyncEngine;

// Köhnə uydurma (mock) və ya test dataları təmizləyən süzgəc (Yalnız real 15 üzv və yeni gələn müraciətlər qalır)
function purgeMockData(data) {
  if (!data) return;

  const mockNames = [
    "leyla məmmədova", "leyla mammadova",
    "rəşad əliyev", "rashad aliyev",
    "aytən quliyeva", "ayten quliyeva",
    "kamran nəsirov", "kamran nasirov",
    "rəhim əliyev", "rahim aliyev",
    "fərid həsənli", "farid hasanli",
    "zeynəb qasımova", "zeynab qasimova",
    "səkinə ismayılova", "sakina ismayilova",
    "test tələbə", "test telebe", "test student"
  ];
  const mockUsers = [
    "leylamammadova", "rashadaliyev", "aytenquliyeva", "kamrannasirov",
    "rahimaliyev", "faridhasanli", "zeynabqasimova", "sakinaway", "test"
  ];
  const mockEmails = [
    "l.mammadova@wcu.edu.az", "r.aliyev@wcu.edu.az", "a.quliyeva@wcu.edu.az",
    "k.nasirov@wcu.edu.az", "rahim.aliyev@wcu.edu.az", "farid.hasanli@wcu.edu.az",
    "zeynab.qasimova@wcu.edu.az", "sakina.ismayilova@wcu.edu.az",
    "test@test.com", "dummy@test.com"
  ];
  const mockAppIds = [
    "app-leyla-01", "app-rashad-01", "app-ayten-01", "app-kamran-01",
    "app-rahim-01", "app-farid-01", "app-zeynab-01", "app-sakina-01"
  ];

  const isMockOrTest = (item) => {
    if (!item) return true;
    if (mockAppIds.includes(item.id)) return true;
    const lowerEmail = (item.email || "").toLowerCase();
    if (mockEmails.includes(lowerEmail) || lowerEmail.includes("test@")) return true;
    const lowerName = (item.fullName || "").toLowerCase();
    if (mockNames.some(m => lowerName === m || lowerName.includes(m))) return true;
    const lowerUser = (item.username || "").toLowerCase();
    if (mockUsers.includes(lowerUser) || lowerUser.includes("test")) return true;
    return false;
  };

  // 1. Tətbiqləri təmizlə
  if (Array.isArray(data.applications)) {
    data.applications = data.applications.filter(app => !isMockOrTest(app));
  } else {
    data.applications = [];
  }

  // 2. Mock üzvləri təmizlə
  if (Array.isArray(data.members)) {
    data.members = data.members.filter(mem => !isMockOrTest(mem));
  } else {
    data.members = [];
  }

  // 3. Mock müzakirələri təmizlə
  if (Array.isArray(data.discussions)) {
    data.discussions = data.discussions.filter(disc => {
      if (["disc-1", "disc-2"].includes(disc.id)) return false;
      const lowerAuthor = (disc.author || "").toLowerCase();
      return !mockNames.some(m => lowerAuthor.includes(m));
    });
  } else {
    data.discussions = [];
  }

  // 4. Tapşırıqlardakı mock tələbə həllərini təmizlə
  if (Array.isArray(data.tasks)) {
    data.tasks.forEach(t => {
      if (Array.isArray(t.submissions)) {
        t.submissions = t.submissions.filter(s => {
          if (["sub-1", "sub-2", "sub-3"].includes(s.id)) return false;
          const lowerStudent = (s.studentName || "").toLowerCase();
          return !mockNames.some(m => lowerStudent.includes(m));
        });
      } else {
        t.submissions = [];
      }
    });
  }

  data.memberCustomTasks = data.memberCustomTasks || [];
  data.memberNotes = data.memberNotes || [];
}

// LocalStorage Helper və Avtomatik Data Sinxronizatoru
function getClubData() {
  const stored = localStorage.getItem("wcu_bioinfo_club_data");
  if (!stored) {
    const fresh = JSON.parse(JSON.stringify(INITIAL_DATA));
    fresh._dataVersion = CURRENT_DATA_VERSION;
    localStorage.setItem("wcu_bioinfo_club_data", JSON.stringify(fresh));
    return fresh;
  }
  try {
    const parsed = JSON.parse(stored);

    // Yalnız Təşkilati Struktur və İllik Fəaliyyət Planı və Sillabus sənədlərini göstər (digərlərini filtrlə)
    if (parsed.documents && Array.isArray(parsed.documents)) {
      parsed.documents = parsed.documents.filter(
        d => ["03_struktur", "04_plan"].includes(d.id)
      );
      if (parsed.documents.length === 0) {
        parsed.documents = JSON.parse(JSON.stringify(INITIAL_DATA.documents));
      }
    } else {
      parsed.documents = JSON.parse(JSON.stringify(INITIAL_DATA.documents));
    }

    // Əgər data versiyası köhnədirsə və ya təmizlənməyibsə, mock dataları tam təmizlə
    if (parsed._dataVersion !== CURRENT_DATA_VERSION) {
      console.log("[Data Sync] Yeni təmiz versiya aktivləşdirilir və mock datalar silinir...");

      parsed.clubInfo = INITIAL_DATA.clubInfo;
      parsed.documents = INITIAL_DATA.documents;
      parsed.curriculum = INITIAL_DATA.curriculum;
      parsed.events = INITIAL_DATA.events;

      // Mock dataları tam təmizlə
      purgeMockData(parsed);

      // Tapşırıqların standart siyahısını yenilə və mock həlləri sıfırla
      parsed.tasks = parsed.tasks || [];
      INITIAL_DATA.tasks.forEach((defTask) => {
        const existingIdx = parsed.tasks.findIndex((t) => t.id === defTask.id);
        if (existingIdx === -1) {
          parsed.tasks.push(JSON.parse(JSON.stringify(defTask)));
        } else {
          parsed.tasks[existingIdx].title = defTask.title;
          parsed.tasks[existingIdx].category = defTask.category;
          parsed.tasks[existingIdx].difficulty = defTask.difficulty;
          parsed.tasks[existingIdx].summary = defTask.summary;
          parsed.tasks[existingIdx].instructions = defTask.instructions;
          parsed.tasks[existingIdx].starterCode = defTask.starterCode;
          parsed.tasks[existingIdx].imageUrl = defTask.imageUrl;
          parsed.tasks[existingIdx].imageCaption = defTask.imageCaption;
          parsed.tasks[existingIdx].videoUrl = defTask.videoUrl;
          parsed.tasks[existingIdx].videoEmbed = defTask.videoEmbed;
          parsed.tasks[existingIdx].videoTitle = defTask.videoTitle;
          parsed.tasks[existingIdx].videoDuration = defTask.videoDuration || "04:30";
          parsed.tasks[existingIdx].videoQuality = defTask.videoQuality || "360p";
          parsed.tasks[existingIdx].document = defTask.document;
          parsed.tasks[existingIdx].resourceLink = defTask.resourceLink;
          parsed.tasks[existingIdx].resourceName = defTask.resourceName;
          parsed.tasks[existingIdx].submissions = (parsed.tasks[existingIdx].submissions || []).filter(
            s => !["sub-1", "sub-2", "sub-3"].includes(s.id)
          );
        }
      });

      parsed.members = parsed.members || [];
      parsed.memberCustomTasks = parsed.memberCustomTasks || [];
      parsed.memberNotes = parsed.memberNotes || [];

      parsed._dataVersion = CURRENT_DATA_VERSION;
      localStorage.setItem("wcu_bioinfo_club_data", JSON.stringify(parsed));
    } else {
      // Hər ehtimala qarşı təmizləməni yoxla
      purgeMockData(parsed);
    }

    parsed.members = parsed.members || [];
    parsed.applications = parsed.applications || [];
    parsed.memberCustomTasks = parsed.memberCustomTasks || [];
    parsed.memberNotes = parsed.memberNotes || [];

    let hasStorageUpdates = false;

    // 1. Status uyğunlaşdırılması: Bütün "Qəbul Edildi" statuslarını rəsmi "Təsdiqləndi" statusuna keçir
    parsed.applications.forEach((a) => {
      if (a.status === "Qəbul Edildi") {
        a.status = "Təsdiqləndi";
        hasStorageUpdates = true;
      }
    });

    // 2. Daimi təsdiqlənmiş ilkin üzvlərin (Seed Members) avtomatik qorunması və bərpası
    if (Array.isArray(INITIAL_DATA.members)) {
      INITIAL_DATA.members.forEach((seedMem) => {
        const existingIdx = parsed.members.findIndex(
          (m) =>
            (m.username && m.username.toLowerCase() === seedMem.username.toLowerCase()) ||
            m.id === seedMem.id
        );
        if (existingIdx === -1) {
          parsed.members.unshift(JSON.parse(JSON.stringify(seedMem)));
          hasStorageUpdates = true;
        } else {
          // Əgər şifrə boşdursa və ya natamamdırsa, seed məlumatı ilə zəmanət ver
          if (!parsed.members[existingIdx].password) {
            parsed.members[existingIdx].password = seedMem.password;
            hasStorageUpdates = true;
          }
          if (!parsed.members[existingIdx].fullName) {
            parsed.members[existingIdx].fullName = seedMem.fullName;
            hasStorageUpdates = true;
          }
          if (seedMem.motivation && !parsed.members[existingIdx].motivation) {
            parsed.members[existingIdx].motivation = seedMem.motivation;
            hasStorageUpdates = true;
          }
          if (seedMem.yearGoal && !parsed.members[existingIdx].yearGoal) {
            parsed.members[existingIdx].yearGoal = seedMem.yearGoal;
            hasStorageUpdates = true;
          }
        }
      });
    }

    if (Array.isArray(INITIAL_DATA.applications)) {
      INITIAL_DATA.applications.forEach((seedApp) => {
        const exists = parsed.applications.some(
          (a) => a.id === seedApp.id || (a.username && a.username.toLowerCase() === seedApp.username.toLowerCase())
        );
        if (!exists) {
          parsed.applications.unshift(JSON.parse(JSON.stringify(seedApp)));
          hasStorageUpdates = true;
        }
      });
    }

    // 3. Tələbə Hesabları və Müraciətlər arasında ikitərəfli zəmanətli sinxronizasiya
    // A) Hər bir aktiv üzvün "Müraciətlər" cədvəlində tam profili olsun
    parsed.members.forEach((mem) => {
      const appExists = parsed.applications.some(
        (a) =>
          (a.memberId && a.memberId === mem.id) ||
          (a.username && mem.username && a.username.toLowerCase() === mem.username.toLowerCase()) ||
          (a.email && mem.email && a.email.toLowerCase() === mem.email.toLowerCase())
      );
      if (!appExists) {
        parsed.applications.unshift({
          id: "app-" + (mem.id || Date.now()),
          memberId: mem.id,
          fullName: mem.fullName,
          email: mem.email,
          phone: mem.phone || "",
          photo: mem.photo || "",
          username: mem.username,
          password: mem.password,
          faculty: mem.faculty || "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
          major: mem.major || "Biologiya",
          course: mem.course || "III Kurs",
          studyLang: "Azərbaycan bölməsi",
          programmingSkill: "Orta səviyyə",
          tools: mem.skills || ["Python"],
          bioTools: ["NCBI", "UniProt"],
          researchTracks: mem.skills || ["Genom Analizi"],
          roleInterest: mem.role || "Klub Üzvü",
          weeklyTime: "Həftədə 4–6 saat",
          motivation: mem.motivation || "Rəsmi qeydiyyatdan keçmiş klub üzvü.",
          yearGoal: mem.yearGoal || "Bioinformatika sahəsində praktiki biliklər qazanmaq.",
          dateApplied: mem.registeredAt || "2026-10-09",
          status: "Təsdiqləndi",
          adminNotes: "Rəsmi üzv hesabı aktivdir."
        });
        hasStorageUpdates = true;
      }
    });

    // B) Hər bir müraciətin (həm Təsdiqlənmiş, həm Gözləyən) "Üzvlər və Giriş Hesabları" cədvəlində tam hesabı olsun
    parsed.applications.forEach((app) => {
      const memIdx = parsed.members.findIndex(
        (m) =>
          (m.id && m.id === app.memberId) ||
          (m.username && app.username && m.username.toLowerCase() === app.username.toLowerCase()) ||
          (m.email && app.email && m.email.toLowerCase() === app.email.toLowerCase())
      );
      const targetStatus = (app.status === "Təsdiqləndi" || app.status === "Qəbul Edildi") ? "Aktiv" : (app.status === "Rədd edildi" ? "Rədd edildi" : "Gözləyir");
      if (memIdx === -1) {
        parsed.members.unshift({
          id: app.memberId || ("mem-" + Date.now()),
          fullName: app.fullName,
          username: app.username || (app.email ? app.email.split("@")[0] : "user"),
          email: app.email,
          phone: app.phone || "",
          photo: app.photo || "",
          password: app.password || ("wcu" + Math.floor(1000 + Math.random() * 9000)),
          role: "Klub Üzvü",
          faculty: app.faculty,
          major: app.major,
          course: app.course,
          joinDate: app.dateApplied || "2026-10-09",
          registeredAt: app.dateApplied || "2026-10-09",
          status: targetStatus,
          skills: app.tools || ["Python", "Bioinformatika"],
          motivation: app.motivation || "",
          yearGoal: app.yearGoal || "",
          researchTracks: app.researchTracks || [],
          customTasks: [],
          notes: []
        });
        hasStorageUpdates = true;
      } else {
        if (app.password && !parsed.members[memIdx].password) {
          parsed.members[memIdx].password = app.password;
          hasStorageUpdates = true;
        }
        if (app.photo && !parsed.members[memIdx].photo) {
          parsed.members[memIdx].photo = app.photo;
          hasStorageUpdates = true;
        } else if (parsed.members[memIdx].photo && !app.photo) {
          app.photo = parsed.members[memIdx].photo;
          hasStorageUpdates = true;
        }
        if (app.motivation && !parsed.members[memIdx].motivation) {
          parsed.members[memIdx].motivation = app.motivation;
          hasStorageUpdates = true;
        }
        if (app.yearGoal && !parsed.members[memIdx].yearGoal) {
          parsed.members[memIdx].yearGoal = app.yearGoal;
          hasStorageUpdates = true;
        }
      }
    });

    // 4. Müəllim və Mentor Hesablarının və Müraciətlərinin Zəmanətli Sinxronizasiyası
    parsed.teachers = parsed.teachers || [];
    parsed.teacherApplications = parsed.teacherApplications || [];
    parsed.teacherAnnouncements = parsed.teacherAnnouncements || [];

    // İlkin seed müəllimlərinin qorunması
    if (Array.isArray(INITIAL_DATA.teachers)) {
      INITIAL_DATA.teachers.forEach((seedTeacher) => {
        const existingIdx = parsed.teachers.findIndex(
          (t) =>
            (t.username && t.username.toLowerCase() === seedTeacher.username.toLowerCase()) ||
            t.id === seedTeacher.id
        );
        if (existingIdx === -1) {
          parsed.teachers.push(JSON.parse(JSON.stringify(seedTeacher)));
          hasStorageUpdates = true;
        }
      });
    }

    if (Array.isArray(INITIAL_DATA.teacherApplications)) {
      INITIAL_DATA.teacherApplications.forEach((seedApp) => {
        const exists = parsed.teacherApplications.some(
          (a) => a.id === seedApp.id || (a.username && a.username.toLowerCase() === seedApp.username.toLowerCase())
        );
        if (!exists) {
          parsed.teacherApplications.push(JSON.parse(JSON.stringify(seedApp)));
          hasStorageUpdates = true;
        }
      });
    }

    if (Array.isArray(INITIAL_DATA.teacherAnnouncements)) {
      INITIAL_DATA.teacherAnnouncements.forEach((seedAnn) => {
        const exists = parsed.teacherAnnouncements.some((a) => a.id === seedAnn.id);
        if (!exists) {
          parsed.teacherAnnouncements.push(JSON.parse(JSON.stringify(seedAnn)));
          hasStorageUpdates = true;
        }
      });
    }

    // Müəllimlər və Müəllim Müraciətləri arasında ikitərəfli sinxronizasiya:
    parsed.teacherApplications.forEach((app) => {
      const teachIdx = parsed.teachers.findIndex(
        (t) =>
          (t.id && t.id === app.teacherId) ||
          (t.username && app.username && t.username.toLowerCase() === app.username.toLowerCase()) ||
          (t.email && app.email && t.email.toLowerCase() === app.email.toLowerCase())
      );
      const targetStatus = (app.status === "Təsdiqləndi" || app.status === "Aktiv") ? "Aktiv" : (app.status === "Rədd edildi" ? "Rədd edildi" : "Gözləyir");
      if (teachIdx === -1) {
        parsed.teachers.unshift({
          id: app.teacherId || ("teacher-" + Date.now()),
          fullName: app.fullName,
          title: app.title || "Müəllim / Mentor",
          academicDegree: app.academicDegree || "Müəllim",
          university: app.university || "Qərbi Kaspi Universiteti (WCU)",
          faculty: app.faculty || "Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
          department: app.department || "Təbiət Elmləri Kafedrası",
          email: app.email,
          phone: app.phone || "",
          username: app.username,
          password: app.password,
          photo: app.photo || "",
          specialties: app.specialties || ["Bioinformatika", "Genom Analizi"],
          orcid: app.orcid || "",
          googleScholar: app.googleScholar || "",
          officeLocation: app.officeLocation || "",
          consultationHours: app.consultationHours || "",
          bio: app.bio || "",
          status: targetStatus,
          registeredAt: app.dateApplied || "2026-10-10",
          approvedAt: targetStatus === "Aktiv" ? (app.approvedAt || "2026-10-10") : null,
          approvedBy: targetStatus === "Aktiv" ? (app.approvedBy || "Süleyman Hacızadə (Klub Sədri)") : null
        });
        hasStorageUpdates = true;
      } else {
        if (parsed.teachers[teachIdx].status !== targetStatus) {
          parsed.teachers[teachIdx].status = targetStatus;
          hasStorageUpdates = true;
        }
        if (app.password && !parsed.teachers[teachIdx].password) {
          parsed.teachers[teachIdx].password = app.password;
          hasStorageUpdates = true;
        }
      }
    });

    parsed.teachers.forEach((t) => {
      const appExists = parsed.teacherApplications.some(
        (a) =>
          (a.teacherId && a.teacherId === t.id) ||
          (a.username && t.username && a.username.toLowerCase() === t.username.toLowerCase()) ||
          (a.email && t.email && a.email.toLowerCase() === t.email.toLowerCase())
      );
      if (!appExists) {
        parsed.teacherApplications.unshift({
          id: "teach-app-" + (t.id || Date.now()),
          teacherId: t.id,
          fullName: t.fullName,
          title: t.title || "Müəllim / Mentor",
          academicDegree: t.academicDegree || "Müəllim",
          university: t.university || "Qərbi Kaspi Universiteti (WCU)",
          faculty: t.faculty || "Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
          department: t.department || "Təbiət Elmləri Kafedrası",
          email: t.email,
          phone: t.phone || "",
          username: t.username,
          password: t.password,
          photo: t.photo || "",
          specialties: t.specialties || ["Bioinformatika"],
          orcid: t.orcid || "",
          googleScholar: t.googleScholar || "",
          officeLocation: t.officeLocation || "",
          consultationHours: t.consultationHours || "",
          bio: t.bio || "",
          status: t.status === "Aktiv" ? "Təsdiqləndi" : t.status,
          dateApplied: t.registeredAt || "2026-10-10",
          adminNotes: "Sədr panelində qeydiyyat təsdiqi."
        });
        hasStorageUpdates = true;
      }
    });

    if (hasStorageUpdates) {
      parsed._dataVersion = CURRENT_DATA_VERSION;
      localStorage.setItem("wcu_bioinfo_club_data", JSON.stringify(parsed));
    }

    return parsed;
  } catch (e) {
    return JSON.parse(JSON.stringify(INITIAL_DATA));
  }
}

function saveClubData(data) {
  data._dataVersion = CURRENT_DATA_VERSION;
  localStorage.setItem("wcu_bioinfo_club_data", JSON.stringify(data));
  SyncEngine.broadcast("DATA_SAVED", { timestamp: Date.now() });
}


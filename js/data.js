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
      id: "mem_sefanya_01",
      fullName: "Səfanya Hacızadə",
      username: "sefanyahajizadeh",
      email: "sefanyahajizadeh@gmail.com",
      phone: "+994 99 350 69 07",
      password: "Sefanya993506907",
      role: "Klub Üzvü",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biologiya (İngilis dili)",
      course: "III Kurs",
      joinDate: "09.10.2026",
      registeredAt: "2026-10-09",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=sefanyahajizadeh",
      photo: "",
      skills: ["Python", "Genomika", "Bioinformatika", "DNT Analizi"],
      motivation: "Bioinformatika və genomika sahəsində praktiki təcrübə qazanmaq və laboratoriya layihələrində fəal iştirak etmək.",
      yearGoal: "Python və Biopython ilə genom ardıcıllıqlarının avtomatlaşdırılmış analizi və NCBI bazaları ilə iş bacarığı qazanmaq.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-melek-01",
      fullName: "Mələk Orucova",
      username: "melekorucova",
      email: "melek.orucova@wcu.edu.az",
      phone: "+994 50 712 34 56",
      password: "MelekBio2026!",
      role: "Klub Üzvü",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biologiya (Biotexnologiya)",
      course: "III Kurs",
      joinDate: "11.10.2026",
      registeredAt: "2026-10-11",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=melekorucova",
      photo: "",
      skills: ["Python", "Bioinformatika", "DNT Analizi", "NCBI"],
      motivation: "Biotexnologiya və molekulyar biologiya sahəsində nəzəri biliklərimi bioinformatika və DNT analizi ilə birləşdirmək.",
      yearGoal: "Bioloji böyük verilənlər üzərində işləyərək mutasiyaların xəritələnməsi və zülal qarşılıqlı təsirlərini öyrənmək.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-zeynab-01",
      fullName: "Zeynəb Qasımova",
      username: "zeynabqasimova",
      email: "zeynab.qasimova@wcu.edu.az",
      phone: "+994 55 412 88 34",
      password: "Zeynab2026!",
      role: "Klub Üzvü",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biologiya (III Kurs)",
      course: "III Kurs",
      joinDate: "10.10.2026",
      registeredAt: "2026-10-10",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=zeynabqasimova",
      photo: "",
      skills: ["Python", "Git/GitHub", "Genom Analizi"],
      motivation: "Bioinformatika alətləri və Git/GitHub vasitəsilə komanda şəklində genom analizi layihələrində iştirak etmək.",
      yearGoal: "DNT/RNT sekvenslərinin qlobal və lokal hizalanmasını dərindən öyrənmək və elmi məqalə təhlilində ixtisaslaşmaq.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-rahim-01",
      fullName: "Rəhim Əliyev",
      username: "rahimaliyev",
      email: "rahim.aliyev@wcu.edu.az",
      phone: "+994 50 678 19 02",
      password: "RahimBio2026",
      role: "Klub Üzvü",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biotexnologiya (II Kurs)",
      course: "II Kurs",
      joinDate: "10.10.2026",
      registeredAt: "2026-10-10",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=rahimaliyev",
      photo: "",
      skills: ["Python", "Biopython", "Linux Bash", "BLAST"],
      motivation: "Linux terminalı, Bash skriptləri və BLAST alətləri ilə böyük bioloji faylların süzülməsi bacarıqlarını inkişaf etdirmək.",
      yearGoal: "Biotexnoloji tədqiqatlarda avtomatlaşdırılmış bioinformatik boru xətləri (pipelines) qurmaq.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-sakina-01",
      fullName: "Səkinə İsmayılova",
      username: "sakinaway",
      email: "sakina.ismayilova@wcu.edu.az",
      phone: "+994 77 345 90 12",
      password: "SakinaWCU2026",
      role: "Klub Üzvü",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biologiya (İngilis dili)",
      course: "III Kurs",
      joinDate: "11.10.2026",
      registeredAt: "2026-10-11",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=sakinaway",
      photo: "",
      skills: ["PyMOL", "AlphaFold", "3D Zülal Modelləşdirməsi"],
      motivation: "AlphaFold və PyMOL vasitəsilə 3D zülal modelləşdirməsi və struktur bioinformatikası üzrə tədqiqatlar aparmaq.",
      yearGoal: "Zülal-liqand qarşılıqlı təsirlərinin molekulyar dokinqini həyata keçirmək və inhibitor molekulları analiz etmək.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-farid-01",
      fullName: "Fərid Həsənli",
      username: "faridhasanli",
      email: "farid.hasanli@wcu.edu.az",
      phone: "+994 51 890 23 45",
      password: "FaridH2026!",
      role: "Klub Üzvü",
      faculty: "(WCU) - Mühəndislik Məktəbi",
      major: "Kompüter Mühəndisliyi (II Kurs)",
      course: "II Kurs",
      joinDate: "11.10.2026",
      registeredAt: "2026-10-11",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=faridhasanli",
      photo: "",
      skills: ["Python", "C++", "Docker", "Big Data"],
      motivation: "Kompüter mühəndisliyi alətlərini (Python, Docker, Big Data) bioinformatika və genomik analizlərə tətbiq etmək.",
      yearGoal: "Böyük həcmli biotibbi verilənlər üçün yüksək performanslı hesablama alqoritmləri və maşın öyrənməsi modelləri hazırlamaq.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-1791730264638",
      fullName: "Zəhra Mehralizadə (Rövşən)",
      username: "zehra_mehralizade",
      email: "zehramehralizade19@gmail.com",
      phone: "+994 55 352 72 23",
      password: "19122007Z",
      role: "Klub Üzvü",
      faculty: "Bakı Dövlət Universiteti (BDU)",
      major: "Biologiya",
      course: "II Kurs",
      joinDate: "11.10.2026",
      registeredAt: "2026-10-11",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=zehra_mehralizade",
      photo: "",
      skills: ["Genomika və NGS Analizi", "Struktur Biologiyası və Dərman Dizaynı", "Süni İntellekt və Biotibb ML"],
      motivation: "Texniki məlumatlarımı daha üst səviyyəyə qaldırıb, bu məlumatları saham ilə (biologiya ilə) inteqrasiya etmək istəyirəm. Bu yolda isə WCU Bioinformatika klubunun faydalı olacağını, müasir standartlar ilə, tələbələrə uyğun şərait ilə bizlərin özünü inkişaf etdirməsində faydalı olacağını düşünürəm.",
      yearGoal: "Şəxsi elmi məqaləmi hazırlamağı amma sadəcə bununla kifayətlənməyib, müxtəlif layihələrdə iştirakçı olmağı planlayıram.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-1791733863200",
      fullName: "Fatimə Piriyeva (Samir)",
      username: "fatimapirieva",
      email: "fatimapirieva700@gmail.com",
      phone: "+994 99 730 66 03",
      password: "fatime2009",
      role: "Klub Üzvü",
      faculty: "Xəzər Universiteti",
      major: "Biologiya müəllimliyi",
      course: "II Kurs",
      joinDate: "11.10.2026",
      registeredAt: "2026-10-11",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=fatimapirieva",
      photo: "",
      skills: ["Genomika və NGS Analizi", "Struktur Biologiyası və Dərman Dizaynı", "Süni İntellekt və Biotibb ML"],
      motivation: "Bioinformatika sahəsində yeni bilik və bacarıqlara yiyələnmək istəyirəm.",
      yearGoal: "Sərbəst şəkildə şəxsi elmi məqaləmi yazmaq.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-1791724096983",
      fullName: "Xədicə Piriyeva (Samir)",
      username: "xadicapiriyeva",
      email: "xadica.piriyeva2025@khazar.org",
      phone: "+994 77 315 03 08",
      password: "Doctor2025",
      role: "Klub Üzvü",
      faculty: "Xəzər Universiteti",
      major: "Biotexnologiya",
      course: "II Kurs",
      joinDate: "11.10.2026",
      registeredAt: "2026-10-11",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=xadicapiriyeva",
      photo: "",
      skills: ["Genomika və NGS Analizi", "Struktur Biologiyası və Dərman Dizaynı"],
      motivation: "Bioinformatika öyrənmək, bu sahədə özümü təkmilləşdirmək istəyirəm.",
      yearGoal: "Şəxsi elmi məqaləmdə bioinformatikanın yeniliklərindən faydalanaraq daha düzgün rəqəmlərlə iş hazırlamaq.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-leyla-01",
      fullName: "Leyla Məmmədova",
      username: "leylamammadova",
      email: "l.mammadova@wcu.edu.az",
      phone: "+994 50 234 56 78",
      password: "WcuBio2026!",
      role: "Klub Üzvü",
      university: "Qərbi Kaspi Universiteti (WCU)",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biotexnologiya",
      course: "III Kurs",
      joinDate: "28.09.2026",
      registeredAt: "2026-09-28",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=leylamammadova",
      photo: "",
      skills: ["Python", "Biopython", "Biotexnologiya", "NCBI"],
      motivation: "Biotexnologiya ixtisası üzrə laboratoriya biliklərimi kompüter analizləri və Biopython ilə birləşdirmək istəyirəm.",
      yearGoal: "Biopython vasitəsilə gen ardıcıllıqlarının avtomatlaşdırılmış analizi və struktur modelləşdirmə vərdişləri.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-rashad-01",
      fullName: "Rəşad Əliyev",
      username: "rashadaliyev",
      email: "r.aliyev@wcu.edu.az",
      phone: "+994 55 876 54 32",
      password: "WcuBio2026!",
      role: "Klub Üzvü",
      university: "Qərbi Kaspi Universiteti (WCU)",
      faculty: "(WCU) - Mühəndislik Məktəbi",
      major: "Kompüter Mühəndisliyi",
      course: "II Kurs",
      joinDate: "01.10.2026",
      registeredAt: "2026-10-01",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=rashadaliyev",
      photo: "",
      skills: ["Python", "Linux / Bash", "Git & GitHub", "C++"],
      motivation: "Bioinformatika və bio-alqoritmlər sahəsində hesablama modelləri qurmaq istəyirəm.",
      yearGoal: "DNT və zülal ardıcıllıqlarının hizalanması alqoritmlərini (Needleman-Wunsch) tətbiq edərək optimizasiya etmək.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-ayten-01",
      fullName: "Aytən Quliyeva",
      username: "aytenquliyeva",
      email: "a.quliyeva@wcu.edu.az",
      phone: "+994 70 345 67 89",
      password: "WcuBio2026!",
      role: "Klub Üzvü",
      university: "Qərbi Kaspi Universiteti (WCU)",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biologiya",
      course: "I Kurs",
      joinDate: "30.09.2026",
      registeredAt: "2026-09-30",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=aytenquliyeva",
      photo: "",
      skills: ["Biologiya", "Python Başlanğıc"],
      motivation: "Bioinformatika sahəsinə böyük marağım var, sıfırdan proqramlaşdırma və data analizi öyrənmək arzusundayam.",
      yearGoal: "Təməl bioinformatika proqramlarını və NCBI verilənlər bazalarını öyrənmək.",
      customTasks: [],
      notes: []
    },
    {
      id: "mem-kamran-01",
      fullName: "Kamran Nəsirov",
      username: "kamrannasirov",
      email: "k.nasirov@wcu.edu.az",
      phone: "+994 51 654 32 10",
      password: "WcuBio2026!",
      role: "Klub Üzvü",
      university: "Qərbi Kaspi Universiteti (WCU)",
      faculty: "(WCU) - Mühəndislik Məktəbi",
      major: "İnformasiya Texnologiyaları",
      course: "III Kurs",
      joinDate: "02.10.2026",
      registeredAt: "2026-10-02",
      status: "Aktiv",
      avatar: "https://api.dicebear.com/7.x/bottts/svg?seed=kamrannasirov",
      photo: "",
      skills: ["Python", "R", "Git & GitHub", "Verilənlər Bazası"],
      motivation: "Böyük genom verilənlərinin analizi və biotexnoloji məlumatların vizuallaşdırılması üzərində işləmək istəyirəm.",
      yearGoal: "R və Python ilə gen ekspressiya verilənlərinin klasterizasiyası və vizuallaşdırılması layihəsini tamamlamaq.",
      customTasks: [],
      notes: []
    }
  ],

  applications: [
    {
      id: "app-sefanya-01",
      memberId: "mem_sefanya_01",
      fullName: "Səfanya Hacızadə",
      email: "sefanyahajizadeh@gmail.com",
      phone: "+994 99 350 69 07",
      username: "sefanyahajizadeh",
      password: "Sefanya993506907",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biologiya (İngilis dili)",
      course: "III Kurs",
      studyLang: "İngilis bölməsi",
      programmingSkill: "Orta səviyyə (Python)",
      tools: ["Python", "Biopython", "Git/GitHub"],
      bioTools: ["NCBI", "UniProt", "PDB"],
      researchTracks: ["Struktur Bioinformatikası", "Genom Analizi"],
      roleInterest: "Aktiv Tələbə / İştirakçı",
      weeklyTime: "Həftədə 4–6 saat",
      motivation: "Bioinformatika və genomika sahəsində praktiki təcrübə qazanmaq və klubun laboratoriya layihələrində fəal iştirak etmək.",
      dateApplied: "2026-10-09",
      status: "Təsdiqləndi",
      adminNotes: "Təsdiqlənmiş ilkin klub üzvü."
    },
    {
      id: "app-melek-01",
      memberId: "mem-melek-01",
      fullName: "Mələk Orucova",
      email: "melek.orucova@wcu.edu.az",
      phone: "+994 50 712 34 56",
      username: "melekorucova",
      password: "MelekBio2026!",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biologiya (Biotexnologiya)",
      course: "III Kurs",
      studyLang: "Azərbaycan bölməsi",
      gpa: "89.5",
      programmingSkill: "Orta səviyyə (Python)",
      tools: ["Python", "Biopython", "Git/GitHub"],
      bioTools: ["NCBI", "UniProt", "Ensembl"],
      bioKnowledge: "Gen axtarışı, sekvens analizi və bioloji verilənlər bazaları",
      osType: "Windows 11",
      researchTracks: ["Genom Analizi", "Molekulyar Biotexnologiya"],
      roleInterest: "Aktiv Tələbə / Tədqiqatçı",
      weeklyTime: "Həftədə 4–6 saat",
      motivation: "Bioinformatika və biotexnologiya üzrə praktiki layihələrdə fəal iştirak etmək və laboratoriya tədqiqatlarında komanda ilə birgə işləmək istəyirəm.",
      dateApplied: "2026-10-11",
      status: "Təsdiqləndi",
      adminNotes: "Rəsmi qeydiyyatdan keçmiş klub üzvü."
    },
    {
      id: "app-zeynab-01",
      memberId: "mem-zeynab-01",
      fullName: "Zeynəb Qasımova",
      email: "zeynab.qasimova@wcu.edu.az",
      phone: "+994 55 412 88 34",
      username: "zeynabqasimova",
      password: "Zeynab2026!",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biologiya (III Kurs)",
      course: "III Kurs",
      studyLang: "Azərbaycan bölməsi",
      gpa: "88.4",
      programmingSkill: "Baza səviyyə (Python)",
      tools: ["Python", "Git/GitHub", "VS Code"],
      bioTools: ["NCBI", "UniProt", "PubMed"],
      bioKnowledge: "Gen axtarışı və sekvens formatları (FASTA)",
      osType: "Windows 11",
      researchTracks: ["Molekulyar Genetika", "Genom Analizi"],
      roleInterest: "Aktiv Tələbə / Tədqiqatçı",
      weeklyTime: "Həftədə 4–6 saat",
      motivation: "Genetik xəstəliklərin DNT sekvenslərində mutasiyalarını Python və bioinformatika alətləri ilə araşdırmaq, klubun laboratoriya layihələrində fəal iştirak etmək istəyirəm.",
      dateApplied: "2026-10-10",
      status: "Təsdiqləndi",
      adminNotes: "Rəsmi qeydiyyatdan keçmiş klub üzvü."
    },
    {
      id: "app-rahim-01",
      memberId: "mem-rahim-01",
      fullName: "Rəhim Əliyev",
      email: "rahim.aliyev@wcu.edu.az",
      phone: "+994 50 678 19 02",
      username: "rahimaliyev",
      password: "RahimBio2026",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biotexnologiya (II Kurs)",
      course: "II Kurs",
      studyLang: "Azərbaycan bölməsi",
      gpa: "84.6",
      programmingSkill: "Orta səviyyə (Python, Linux Bash)",
      tools: ["Python", "Biopython", "Linux Bash", "Git"],
      bioTools: ["NCBI GenBank", "BLAST", "PDB"],
      bioKnowledge: "BLAST ardıcıllıq analizi və hizalama",
      osType: "Ubuntu Linux / Windows",
      researchTracks: ["Bioinformatik Proqramlaşdırma", "Struktur Biologiyası"],
      roleInterest: "Aktiv Tələbə / Proqramlaşdırma",
      weeklyTime: "Həftədə 6–8 saat",
      motivation: "Biotexnologiya və hesablama biologiyası sahəsində alqoritmləri öyrənmək, Biopython skriptləri yazmaq və laboratoriya seminarlarında komanda ilə çalışmaq arzusundayam.",
      dateApplied: "2026-10-10",
      status: "Təsdiqləndi",
      adminNotes: "Rəsmi qeydiyyatdan keçmiş klub üzvü."
    },
    {
      id: "app-sakina-01",
      memberId: "mem-sakina-01",
      fullName: "Səkinə İsmayılova",
      email: "sakina.ismayilova@wcu.edu.az",
      phone: "+994 77 345 90 12",
      username: "sakinaway",
      password: "SakinaWCU2026",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biologiya (İngilis dili)",
      course: "III Kurs",
      studyLang: "İngilis bölməsi",
      gpa: "91.2",
      programmingSkill: "Başlanğıc (Python)",
      tools: ["Python", "Google Colab", "Excel Data"],
      bioTools: ["AlphaFold DB", "UniProt", "RCSB PDB"],
      bioKnowledge: "Zülal strukturları və 3D vizuallaşdırma",
      osType: "macOS",
      researchTracks: ["3D Struktur Biologiyası", "AlphaFold", "PyMOL"],
      roleInterest: "Aktiv Tələbə / Tədqiqatçı",
      weeklyTime: "Həftədə 4–6 saat",
      motivation: "Zülalların 3D modelləşdirilməsi, PyMOL və AlphaFold proqnozları ilə xərçəng hüceyrələrində mutasiyaya uğramış zülalların tədqiqi üzərində işləmək istəyirəm.",
      dateApplied: "2026-10-11",
      status: "Təsdiqləndi",
      adminNotes: "Rəsmi qeydiyyatdan keçmiş klub üzvü."
    },
    {
      id: "app-farid-01",
      memberId: "mem-farid-01",
      fullName: "Fərid Həsənli",
      email: "farid.hasanli@wcu.edu.az",
      phone: "+994 51 890 23 45",
      username: "faridhasanli",
      password: "FaridH2026!",
      faculty: "(WCU) - Mühəndislik Məktəbi",
      major: "Kompüter Mühəndisliyi (II Kurs)",
      course: "II Kurs",
      studyLang: "Azərbaycan bölməsi",
      gpa: "86.5",
      programmingSkill: "Yaxşı (Python, C++, Git)",
      tools: ["Python", "Biopython", "Docker", "Git/GitHub"],
      bioTools: ["NCBI", "Ensembl"],
      bioKnowledge: "Böyük genom verilənlərinin emalı (Big Data)",
      osType: "Linux",
      researchTracks: ["Genom Məlumatlarının Emalı", "Alqoritmlər"],
      roleInterest: "Texniki Dəstək / Data Analitik",
      weeklyTime: "Həftədə 5–7 saat",
      motivation: "Bioinformatika alqoritmlərini biologiya tələbələri ilə birgə tətbiq etmək və klubun layihələrində data analitikasını qurmaq istəyirəm.",
      dateApplied: "2026-10-11",
      status: "Təsdiqləndi",
      adminNotes: "Rəsmi qeydiyyatdan keçmiş klub üzvü."
    },
    {
      id: "app-1791730264638",
      memberId: "mem-1791730264638",
      fullName: "Zəhra Mehralizadə (Rövşən)",
      email: "zehramehralizade19@gmail.com",
      phone: "+994 55 352 72 23",
      username: "zehra_mehralizade",
      password: "19122007Z",
      faculty: "Bakı Dövlət Universiteti (BDU)",
      major: "Biologiya",
      course: "II Kurs",
      studyLang: "Azərbaycan bölməsi",
      gpa: "85.4/100",
      programmingSkill: "Baza səviyyə",
      tools: [],
      bioTools: [],
      bioKnowledge: "Orta səviyyədə anlayışım var (Ümumi universitet biologiyası)",
      osType: "Windows",
      researchTracks: ["Genomika və NGS Analizi", "Struktur Biologiyası və Dərman Dizaynı", "Süni İntellekt və Biotibb ML"],
      roleInterest: "Aktiv Tələbə / Tədqiqatçı",
      weeklyTime: "Həftədə 4–6 saat",
      motivation: "Texniki məlumatlarımı daha üst səviyyəyə qaldırıb, bu məlumatları saham ilə (biologiya ilə) inteqrasiya etmək istəyirəm. Bu yolda isə WCU Bioinformatika klubunun faydalı olacağını, müasir standartlar ilə, tələbələrə uyğun şərait ilə bizlərin özünü inkişaf etdirməsində faydalı olacağını düşünürəm.",
      yearGoal: "Şəxsi elmi məqaləmi hazırlamağı amma sadəcə bununla kifayətlənməyib, müxtəlif layihələrdə iştirakçı olmağı planlayıram.",
      dateApplied: "2026-10-11",
      status: "Təsdiqləndi",
      adminNotes: "Rəsmi qeydiyyatdan keçmiş klub üzvü."
    },
    {
      id: "app-1791733863201",
      memberId: "mem-1791733863200",
      fullName: "Fatimə Piriyeva (Samir)",
      email: "fatimapirieva700@gmail.com",
      phone: "+994 99 730 66 03",
      username: "fatimapirieva",
      password: "fatime2009",
      faculty: "Xəzər Universiteti",
      major: "Biologiya müəllimliyi",
      course: "II Kurs",
      studyLang: "Azərbaycan bölməsi",
      gpa: "Qeyd edilməyib",
      programmingSkill: "Baza səviyyə",
      tools: [],
      bioTools: [],
      bioKnowledge: "Orta səviyyədə anlayışım var (Ümumi universitet biologiyası)",
      osType: "Windows",
      researchTracks: ["Genomika və NGS Analizi", "Struktur Biologiyası və Dərman Dizaynı", "Süni İntellekt və Biotibb ML"],
      roleInterest: "Aktiv Tələbə / Tədqiqatçı",
      weeklyTime: "Həftədə 2–4 saat",
      motivation: "Bioinformatika sahəsində yeni bilik və bacarıqlara yiyələnmək istəyirəm.",
      yearGoal: "Sərbəst şəkildə şəxsi elmi məqaləmi yazmaq.",
      dateApplied: "2026-10-11",
      status: "Təsdiqləndi",
      adminNotes: "Rəsmi qeydiyyatdan keçmiş klub üzvü."
    },
    {
      id: "app-1791724096983",
      memberId: "mem-1791724096983",
      fullName: "Xədicə Piriyeva (Samir)",
      email: "xadica.piriyeva2025@khazar.org",
      phone: "+994 77 315 03 08",
      username: "xadicapiriyeva",
      password: "Doctor2025",
      faculty: "Xəzər Universiteti",
      major: "Biotexnologiya",
      course: "II Kurs",
      studyLang: "İngilis bölməsi",
      gpa: "87.42",
      programmingSkill: "Baza səviyyə",
      tools: [],
      bioTools: [],
      bioKnowledge: "Orta səviyyədə anlayışım var (Ümumi universitet biologiyası)",
      osType: "Windows",
      researchTracks: ["Genomika və NGS Analizi", "Struktur Biologiyası və Dərman Dizaynı"],
      roleInterest: "Aktiv Tələbə / Tədqiqatçı",
      weeklyTime: "Həftədə 2–4 saat",
      motivation: "Bioinformatika öyrənmək, bu sahədə özümü təkmilləşdirmək istəyirəm.",
      yearGoal: "Şəxsi elmi məqaləmdə bioinformatikanın yeniliklərindən faydalanaraq daha düzgün rəqəmlərlə iş hazırlamaq.",
      dateApplied: "2026-10-11",
      status: "Təsdiqləndi",
      adminNotes: "Rəsmi qeydiyyatdan keçmiş klub üzvü."
    },
    {
      id: "app-leyla-01",
      memberId: "mem-leyla-01",
      fullName: "Leyla Məmmədova",
      email: "l.mammadova@wcu.edu.az",
      phone: "+994 50 234 56 78",
      username: "leylamammadova",
      password: "WcuBio2026!",
      university: "Qərbi Kaspi Universiteti (WCU)",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biotexnologiya",
      course: "III Kurs",
      studyLang: "Azərbaycan bölməsi",
      gpa: "88.2",
      programmingSkill: "Başlanğıc (Python təməl)",
      tools: ["Python", "Biopython"],
      bioTools: ["NCBI", "UniProt"],
      bioKnowledge: "Yüksək biologiya və biotexnologiya bazası",
      osType: "Windows 11",
      researchTracks: ["Biotexnologiya", "Struktur Bioinformatikası"],
      roleInterest: "Elmi tədqiqat və layihə komandası",
      weeklyTime: "Həftədə 4–6 saat",
      motivation: "Biotexnologiya ixtisası üzrə laboratoriya biliklərimi kompüter analizləri və Biopython ilə birləşdirmək istəyirəm.",
      yearGoal: "Biopython vasitəsilə gen ardıcıllıqlarının avtomatlaşdırılmış analizi və struktur modelləşdirmə vərdişləri.",
      dateApplied: "2026-09-28",
      status: "Təsdiqləndi",
      adminNotes: "Təsdiqlənmiş ilkin klub üzvü."
    },
    {
      id: "app-rashad-01",
      memberId: "mem-rashad-01",
      fullName: "Rəşad Əliyev",
      email: "r.aliyev@wcu.edu.az",
      phone: "+994 55 876 54 32",
      username: "rashadaliyev",
      password: "WcuBio2026!",
      university: "Qərbi Kaspi Universiteti (WCU)",
      faculty: "(WCU) - Mühəndislik Məktəbi",
      major: "Kompüter Mühəndisliyi",
      course: "II Kurs",
      studyLang: "Azərbaycan bölməsi",
      gpa: "91.0",
      programmingSkill: "İrəli (Python, C++, Linux)",
      tools: ["Python", "Linux / Bash", "Git & GitHub"],
      bioTools: ["BLAST", "NCBI"],
      bioKnowledge: "Təməl bioinformatika alqoritmləri",
      osType: "Linux / Ubuntu",
      researchTracks: ["Bioinformatika Alqoritmləri", "Hesablama Modelləri"],
      roleInterest: "Layihə Tərtibatçısı",
      weeklyTime: "Həftədə 6–8 saat",
      motivation: "Bioinformatika və bio-alqoritmlər sahəsində hesablama modelləri qurmaq istəyirəm.",
      yearGoal: "DNT və zülal ardıcıllıqlarının hizalanması alqoritmlərini (Needleman-Wunsch) tətbiq edərək optimizasiya etmək.",
      dateApplied: "2026-10-01",
      status: "Təsdiqləndi",
      adminNotes: "Təsdiqlənmiş klub üzvü."
    },
    {
      id: "app-ayten-01",
      memberId: "mem-ayten-01",
      fullName: "Aytən Quliyeva",
      email: "a.quliyeva@wcu.edu.az",
      phone: "+994 70 345 67 89",
      username: "aytenquliyeva",
      password: "WcuBio2026!",
      university: "Qərbi Kaspi Universiteti (WCU)",
      faculty: "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      major: "Biologiya",
      course: "I Kurs",
      studyLang: "Azərbaycan bölməsi",
      gpa: "84.5",
      programmingSkill: "Başlanğıc",
      tools: ["Python"],
      bioTools: ["NCBI"],
      bioKnowledge: "Təməl biologiya bilikləri",
      osType: "Windows 10",
      researchTracks: ["Ümumi Bioinformatika"],
      roleInterest: "Təlim və vörkşoplarda iştirakçı",
      weeklyTime: "Həftədə 2–4 saat",
      motivation: "Bioinformatika sahəsinə böyük marağım var, sıfırdan proqramlaşdırma və data analizi öyrənmək arzusundayam.",
      yearGoal: "Təməl bioinformatika proqramlarını və NCBI verilənlər bazalarını öyrənmək.",
      dateApplied: "2026-09-30",
      status: "Təsdiqləndi",
      adminNotes: "Təsdiqlənmiş klub üzvü."
    },
    {
      id: "app-kamran-01",
      memberId: "mem-kamran-01",
      fullName: "Kamran Nəsirov",
      email: "k.nasirov@wcu.edu.az",
      phone: "+994 51 654 32 10",
      username: "kamrannasirov",
      password: "WcuBio2026!",
      university: "Qərbi Kaspi Universiteti (WCU)",
      faculty: "(WCU) - Mühəndislik Məktəbi",
      major: "İnformasiya Texnologiyaları",
      course: "III Kurs",
      studyLang: "Azərbaycan bölməsi",
      gpa: "87.0",
      programmingSkill: "Orta (Python, R, Git)",
      tools: ["Python", "R", "Git & GitHub"],
      bioTools: ["NCBI", "Ensembl"],
      bioKnowledge: "Genomika və bio-verilənlər analizi",
      osType: "Windows 11",
      researchTracks: ["Böyük Verilənlər Analizi", "Genomika"],
      roleInterest: "Tədqiqatçı / Analitik",
      weeklyTime: "Həftədə 4–6 saat",
      motivation: "Böyük genom verilənlərinin analizi və biotexnoloji məlumatların vizuallaşdırılması üzərində işləmək istəyirəm.",
      yearGoal: "R və Python ilə gen ekspressiya verilənlərinin klasterizasiyası və vizuallaşdırılması layihəsini tamamlamaq.",
      dateApplied: "2026-10-02",
      status: "Təsdiqləndi",
      adminNotes: "Təsdiqlənmiş klub üzvü."
    }
  ],

  memberNotes: []
};

const CURRENT_DATA_VERSION = "2026.10.12.v19_deep_sync_13_verified_members_all_active";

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

// Köhnə uydurma (mock) və ya test dataları təmizləyən süzgəc (Yalnız real üzvlər qalır)
function purgeMockData(data) {
  if (!data) return;

  const mockNames = [
    "test tələbə", "test telebe", "test student"
  ];
  const mockEmails = ["test@test.com", "dummy@test.com"];
  const mockAppIds = [];

  const isMockOrTest = (item) => {
    if (!item) return true;
    if (mockAppIds.includes(item.id)) return true;
    const lowerEmail = (item.email || "").toLowerCase();
    if (mockEmails.includes(lowerEmail) || lowerEmail === "test@test.com") return true;
    const lowerName = (item.fullName || "").toLowerCase();
    if (mockNames.some(m => lowerName === m)) return true;
    const lowerUser = (item.username || "").toLowerCase();
    if (lowerUser === "test") return true;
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


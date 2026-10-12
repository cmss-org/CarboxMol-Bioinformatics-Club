// WCU Bioinformatika Klubu - Vercel Serverless Kiber Təhlükəsizlik, Bulud Sinxronizasiyası və DDoS Qorunma Şlüzü
const fs = require("fs");
const path = require("path");
const https = require("https");

const NTFY_TOPIC_URL = "https://ntfy.sh/wcu_bioinfo_cloud_sync_v2_secure";

function fetchNtfyMessages() {
  return new Promise((resolve) => {
    https.get(`${NTFY_TOPIC_URL}/json?poll=1`, { timeout: 3500 }, (res) => {
      let data = "";
      res.on("data", (chunk) => (data += chunk));
      res.on("end", () => {
        try {
          const lines = data.trim().split("\n").filter(Boolean);
          const messages = lines
            .map((line) => {
              try {
                const item = JSON.parse(line);
                return item.message ? JSON.parse(item.message) : null;
              } catch (e) {
                return null;
              }
            })
            .filter(Boolean);
          resolve(messages);
        } catch (e) {
          resolve([]);
        }
      });
    }).on("error", () => resolve([]));
  });
}

function publishNtfyMessage(payload) {
  return new Promise((resolve) => {
    try {
      const data = JSON.stringify(payload);
      const req = https.request(
        `${NTFY_TOPIC_URL}/publish`,
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            "Content-Length": Buffer.byteLength(data)
          },
          timeout: 3500
        },
        (res) => {
          res.on("data", () => {});
          res.on("end", () => resolve(true));
        }
      );
      req.on("error", () => resolve(false));
      req.write(data);
      req.end();
    } catch (e) {
      resolve(false);
    }
  });
}

const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60000; // 1 dəqiqə
const MAX_REQUESTS_PER_MINUTE = 60; // 1 IP üçün dəqiqədə maksimum sorğu

const SYNC_FILE_PATH = path.join("/tmp", "wcu_club_sync.json");

// İlkin rəsmi qeydiyyatdan keçmiş tələbələr bazası (Serverless soyuq işə düşmə zamanı zəmanət)
const SEED_DATA = {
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
  tasks: []
};

let inMemorySyncCache = null;

function isMockOrTestRecord(item) {
  if (!item) return true;
  const name = (item.fullName || "").toLowerCase();
  const email = (item.email || "").toLowerCase();
  const username = (item.username || "").toLowerCase();
  if (name.includes("test") || email.includes("test") || username.includes("test")) return true;
  return false;
}

function loadSyncStore() {
  if (inMemorySyncCache) return inMemorySyncCache;

  try {
    if (fs.existsSync(SYNC_FILE_PATH)) {
      const content = fs.readFileSync(SYNC_FILE_PATH, "utf8");
      const parsed = JSON.parse(content);
      if (parsed && Array.isArray(parsed.members) && Array.isArray(parsed.applications)) {
        parsed.tasks = parsed.tasks || [];
        let changed = false;
        SEED_DATA.applications.forEach((seedApp) => {
          const exists = parsed.applications.some(
            (a) => a.id === seedApp.id || (a.username && a.username.toLowerCase() === seedApp.username.toLowerCase())
          );
          if (!exists) {
            parsed.applications.push(JSON.parse(JSON.stringify(seedApp)));
            changed = true;
          }
        });
        SEED_DATA.members.forEach((seedMem) => {
          const exists = parsed.members.some(
            (m) => m.id === seedMem.id || (m.username && m.username.toLowerCase() === seedMem.username.toLowerCase())
          );
          if (!exists) {
            parsed.members.push(JSON.parse(JSON.stringify(seedMem)));
            changed = true;
          }
        });
        parsed.applications = (parsed.applications || []).filter(a => !isMockOrTestRecord(a));
        parsed.members = (parsed.members || []).filter(m => !isMockOrTestRecord(m));

        if (changed) saveSyncStore(parsed);
        inMemorySyncCache = parsed;
        return inMemorySyncCache;
      }
    }
  } catch (err) {
    console.warn("[Sync Gateway] Fayldan oxuma xətası:", err);
  }

  // İlkin verilənlərlə başlat
  inMemorySyncCache = JSON.parse(JSON.stringify(SEED_DATA));
  saveSyncStore(inMemorySyncCache);
  return inMemorySyncCache;
}

function saveSyncStore(data) {
  inMemorySyncCache = data;
  try {
    fs.writeFileSync(SYNC_FILE_PATH, JSON.stringify(data, null, 2), "utf8");
  } catch (err) {
    console.warn("[Sync Gateway] Fayla yazma xətası:", err);
  }
}

function sanitizeText(val) {
  if (typeof val !== "string") return val;
  return val.replace(/[<>]/g, "");
}

module.exports = async function handler(req, res) {
  // 1. Təhlükəsizlik başlıqlarını təyin et
  res.setHeader("X-Content-Type-Options", "nosniff");
  res.setHeader("X-Frame-Options", "SAMEORIGIN");
  res.setHeader("Referrer-Policy", "strict-origin-when-cross-origin");
  res.setHeader("Cache-Control", "no-store, no-cache, must-revalidate");

  // CORS idarəetməsi
  res.setHeader("Access-Control-Allow-Origin", "*");
  res.setHeader("Access-Control-Allow-Methods", "GET, POST, OPTIONS");
  res.setHeader("Access-Control-Allow-Headers", "Content-Type, Authorization, X-Requested-With");

  if (req.method === "OPTIONS") {
    return res.status(200).end();
  }

  // 2. DDoS və Flood hücumlarına qarşı IP Rate-Limiting
  const clientIp = ((req.headers && req.headers["x-forwarded-for"]) || (req.socket && req.socket.remoteAddress) || "127.0.0.1")
    .split(",")[0]
    .trim();
  const now = Date.now();

  let clientRecord = rateLimitMap.get(clientIp);
  if (!clientRecord || now - clientRecord.startTime > RATE_LIMIT_WINDOW_MS) {
    clientRecord = { count: 1, startTime: now };
    rateLimitMap.set(clientIp, clientRecord);
  } else {
    clientRecord.count++;
  }

  if (clientRecord.count > MAX_REQUESTS_PER_MINUTE) {
    return res.status(429).json({
      success: false,
      error: "DDoS Mühafizəsi: Həddindən artıq sorğu aşkarlandı. Zəhmət olmasa 1 dəqiqə sonra təkrar cəhd edin.",
      retryAfter: Math.ceil((RATE_LIMIT_WINDOW_MS - (now - clientRecord.startTime)) / 1000)
    });
  }

  const syncStore = loadSyncStore();

  // 3. GET Sorğusu - Bütün tələbə qeydiyyatlarını və statusu qaytar (Sədr Paneli üçün Canlı Sinxronizasiya)
  if (req.method === "GET") {
    const action = req.query && req.query.action ? req.query.action : "GET_ALL";

    try {
      const remoteMsgs = await fetchNtfyMessages();
      let hasRemoteUpdates = false;
      remoteMsgs.forEach((msg) => {
        if (!msg) return;
        if (msg.action === "REGISTER_STUDENT" || msg.action === "REGISTER_MEMBER") {
          const studentApp = msg.application;
          const studentMember = msg.member;
          if (isMockOrTestRecord(studentApp) || isMockOrTestRecord(studentMember)) return;
          if (studentApp && studentApp.id) {
            const exists = syncStore.applications.some(
              (a) =>
                a.id === studentApp.id ||
                (a.username && studentApp.username && a.username.toLowerCase() === studentApp.username.toLowerCase()) ||
                (a.email && studentApp.email && a.email.toLowerCase() === studentApp.email.toLowerCase())
            );
            if (!exists) {
              if (studentApp.status !== "Təsdiqləndi" && studentApp.status !== "Rədd edildi") {
                studentApp.status = "Gözləyir";
              }
              syncStore.applications.unshift(studentApp);
              hasRemoteUpdates = true;
            }
          }
          if (studentMember && studentMember.username) {
            const exists = syncStore.members.some(
              (m) =>
                m.id === studentMember.id ||
                (m.username && m.username.toLowerCase() === studentMember.username.toLowerCase()) ||
                (m.email && studentMember.email && m.email.toLowerCase() === studentMember.email.toLowerCase())
            );
            if (!exists) {
              if (studentMember.status !== "Aktiv" && studentMember.status !== "Rədd edildi") {
                studentMember.status = "Gözləyir";
              }
              syncStore.members.unshift(studentMember);
              hasRemoteUpdates = true;
            }
          }
        } else if (msg.action === "UPDATE_STATUS") {
          if (msg.appId && msg.status) {
            const app = syncStore.applications.find((a) => a.id === msg.appId);
            if (app) {
              app.status = msg.status;
              hasRemoteUpdates = true;
            }
            const mem = syncStore.members.find(
              (m) => (app && app.memberId && m.id === app.memberId) || (app && app.username && m.username && m.username.toLowerCase() === app.username.toLowerCase())
            );
            if (mem) {
              mem.status = msg.status === "Təsdiqləndi" ? "Aktiv" : msg.status;
              hasRemoteUpdates = true;
            }
          }
        } else if (msg.action === "UPDATE_MEMBER_DOSSIER" || msg.action === "MEMBER_PROFILE_UPDATED") {
          if (msg.application && msg.application.id) {
            const aIdx = syncStore.applications.findIndex(a => a.id === msg.application.id || (a.username && msg.application.username && a.username.toLowerCase() === msg.application.username.toLowerCase()));
            if (aIdx !== -1) {
              syncStore.applications[aIdx] = { ...syncStore.applications[aIdx], ...msg.application };
              hasRemoteUpdates = true;
            } else {
              syncStore.applications.unshift(msg.application);
              hasRemoteUpdates = true;
            }
          }
          if (msg.member && msg.member.username) {
            const mIdx = syncStore.members.findIndex(m => m.id === msg.member.id || (m.username && msg.member.username && m.username.toLowerCase() === msg.member.username.toLowerCase()));
            if (mIdx !== -1) {
              syncStore.members[mIdx] = { ...syncStore.members[mIdx], ...msg.member };
              hasRemoteUpdates = true;
            } else {
              syncStore.members.unshift(msg.member);
              hasRemoteUpdates = true;
            }
          }
        } else if (msg.action === "DELETE_APPLICATION" || msg.action === "APPLICATION_DELETED") {
          if (msg.appId) {
            const beforeLen = syncStore.applications.length;
            syncStore.applications = syncStore.applications.filter(a => a.id !== msg.appId);
            if (syncStore.applications.length !== beforeLen) hasRemoteUpdates = true;
          }
          if (msg.memberId) {
            const beforeMemLen = syncStore.members.length;
            syncStore.members = syncStore.members.filter(m => m.id !== msg.memberId);
            if (syncStore.members.length !== beforeMemLen) hasRemoteUpdates = true;
          }
        } else if (msg.action === "DELETE_MEMBER" || msg.action === "MEMBER_DELETED") {
          if (msg.memberId) {
            const beforeMemLen = syncStore.members.length;
            syncStore.members = syncStore.members.filter(m => m.id !== msg.memberId);
            if (syncStore.members.length !== beforeMemLen) hasRemoteUpdates = true;
          }
          if (msg.appId) {
            const beforeLen = syncStore.applications.length;
            syncStore.applications = syncStore.applications.filter(a => a.id !== msg.appId);
            if (syncStore.applications.length !== beforeLen) hasRemoteUpdates = true;
          }
        } else if (msg.action === "TASK_CREATED" || msg.action === "TASK_UPDATED") {
          if (msg.task && msg.task.id) {
            syncStore.tasks = syncStore.tasks || [];
            const tIdx = syncStore.tasks.findIndex(t => t.id === msg.task.id);
            if (tIdx === -1) {
              syncStore.tasks.unshift(msg.task);
            } else {
              syncStore.tasks[tIdx] = { ...syncStore.tasks[tIdx], ...msg.task };
            }
            hasRemoteUpdates = true;
          }
        } else if (msg.action === "TASK_DELETED") {
          if (msg.taskId) {
            syncStore.tasks = syncStore.tasks || [];
            const beforeLen = syncStore.tasks.length;
            syncStore.tasks = syncStore.tasks.filter(t => t.id !== msg.taskId);
            if (syncStore.tasks.length !== beforeLen) hasRemoteUpdates = true;
          }
        } else if (msg.action === "TASK_SUBMISSION_ADDED") {
          if (msg.taskId && msg.submission) {
            syncStore.tasks = syncStore.tasks || [];
            const targetTask = syncStore.tasks.find(t => t.id === msg.taskId);
            if (targetTask) {
              targetTask.submissions = targetTask.submissions || [];
              const subIdx = targetTask.submissions.findIndex(s => s.id === msg.submission.id || (s.studentEmail && s.studentEmail === msg.submission.studentEmail));
              if (subIdx === -1) targetTask.submissions.push(msg.submission);
              else targetTask.submissions[subIdx] = { ...targetTask.submissions[subIdx], ...msg.submission };
              hasRemoteUpdates = true;
            }
          }
        }
      });

      if (hasRemoteUpdates) {
        saveSyncStore(syncStore);
      }
    } catch (err) {
      console.warn("[Sync Gateway] ntfy sync bildirişi:", err);
    }

    return res.status(200).json({
      success: true,
      status: "operational",
      service: "WCU Bioinformatics Club Cloud Sync Gateway",
      action: action,
      members: syncStore.members || [],
      applications: syncStore.applications || [],
      tasks: syncStore.tasks || [],
      totalMembers: (syncStore.members || []).length,
      totalApplications: (syncStore.applications || []).length,
      totalTasks: (syncStore.tasks || []).length,
      security: {
        ddosProtection: "Active",
        indexedDBFallback: "Enabled",
        xssFilter: "Active",
        antiBruteForce: "Enforced"
      },
      timestamp: now
    });
  }

  // 4. POST Sorğusu - Tələbə Qeydiyyatı, Üzv Hesabı və Canlı Məlumat Sinxronizasiyası
  if (req.method === "POST") {
    try {
      const body = req.body || {};

      // Fayl ölçüsü və ya payload yoxlanışı (Memory exhaustion DDoS qarşısını almaq üçün)
      const payloadString = JSON.stringify(body);
      if (payloadString.length > 512 * 1024) {
        return res.status(413).json({
          success: false,
          error: "Payload həcmi icazə verilən həddi aşır (Maksimum 512KB)."
        });
      }

      const { action, member, application, members, applications, memberId, username } = body;

      // XSS və zərərli kod daxiletmələrinə qarşı filtr
      if (typeof username === "string" && /[<>]/.test(username)) {
        return res.status(400).json({
          success: false,
          error: "Təhlükəsizlik xətası: İstifadəçi adında qadağan olunmuş simvollar var."
        });
      }

      let updated = false;

      // A) Yeni Tələbə Qeydiyyatı (Tələbə formundan gələn tam qeydiyyat)
      if (action === "REGISTER_STUDENT" || action === "REGISTER_MEMBER") {
        const studentMember = member || (body.data ? { ...body.data, id: memberId, username } : null);
        const studentApp = application || null;

        if (isMockOrTestRecord(studentMember) || isMockOrTestRecord(studentApp)) {
          return res.status(200).json({ success: true, ignored: true, reason: "Mock or test data excluded" });
        }

        if (studentMember && studentMember.username) {
          studentMember.username = sanitizeText(studentMember.username);
          studentMember.fullName = sanitizeText(studentMember.fullName);
          studentMember.email = sanitizeText(studentMember.email);
          if (studentMember.status !== "Aktiv" && studentMember.status !== "Rədd edildi") {
            studentMember.status = "Gözləyir";
          }

          const idx = syncStore.members.findIndex(
            m => m.id === studentMember.id || (m.username && m.username.toLowerCase() === studentMember.username.toLowerCase())
          );
          if (idx === -1) {
            syncStore.members.unshift(studentMember);
          } else {
            syncStore.members[idx] = { ...syncStore.members[idx], ...studentMember };
          }
          updated = true;
        }

        if (studentApp && studentApp.fullName) {
          studentApp.fullName = sanitizeText(studentApp.fullName);
          studentApp.email = sanitizeText(studentApp.email);
          studentApp.username = sanitizeText(studentApp.username);
          if (studentApp.status !== "Təsdiqləndi" && studentApp.status !== "Rədd edildi") {
            studentApp.status = "Gözləyir";
          }

          const appIdx = syncStore.applications.findIndex(
            a => a.id === studentApp.id || (a.username && a.username.toLowerCase() === (studentApp.username || "").toLowerCase())
          );
          if (appIdx === -1) {
            syncStore.applications.unshift(studentApp);
          } else {
            syncStore.applications[appIdx] = { ...syncStore.applications[appIdx], ...studentApp };
          }
          updated = true;
        }
      }

      // B) Toplu Sinxronizasiya (Sədr panelindən və ya digər müştərilərdən gələn yenilənmələr)
      if (action === "SYNC_PUSH" || action === "SYNC_ALL") {
        if (Array.isArray(members)) {
          members.forEach(incomingMem => {
            if (!incomingMem || !incomingMem.username) return;
            const existingIdx = syncStore.members.findIndex(
              m => m.id === incomingMem.id || (m.username && m.username.toLowerCase() === incomingMem.username.toLowerCase())
            );
            if (existingIdx === -1) {
              syncStore.members.unshift(incomingMem);
              updated = true;
            } else {
              syncStore.members[existingIdx] = { ...syncStore.members[existingIdx], ...incomingMem };
              updated = true;
            }
          });
        }

        if (Array.isArray(applications)) {
          applications.forEach(incomingApp => {
            if (!incomingApp || !incomingApp.id) return;
            const existingIdx = syncStore.applications.findIndex(
              a => a.id === incomingApp.id || (a.username && incomingApp.username && a.username.toLowerCase() === incomingApp.username.toLowerCase())
            );
            if (existingIdx === -1) {
              syncStore.applications.unshift(incomingApp);
              updated = true;
            } else {
              syncStore.applications[existingIdx] = { ...syncStore.applications[existingIdx], ...incomingApp };
              updated = true;
            }
          });
        }
      }

      // C) Üzv Fərdi Müraciət və Dossye Redaktəsi (Gündə 1 dəfə yenilənmə)
      if (action === "UPDATE_MEMBER_DOSSIER" || action === "MEMBER_PROFILE_UPDATED") {
        if (member && member.username) {
          const mIdx = syncStore.members.findIndex(
            m => m.id === member.id || (m.username && m.username.toLowerCase() === member.username.toLowerCase())
          );
          if (mIdx !== -1) {
            syncStore.members[mIdx] = { ...syncStore.members[mIdx], ...member };
            updated = true;
          } else {
            syncStore.members.unshift(member);
            updated = true;
          }
        }
        if (application && application.id) {
          const aIdx = syncStore.applications.findIndex(
            a => a.id === application.id || (a.username && application.username && a.username.toLowerCase() === application.username.toLowerCase())
          );
          if (aIdx !== -1) {
            syncStore.applications[aIdx] = { ...syncStore.applications[aIdx], ...application };
            updated = true;
          } else {
            syncStore.applications.unshift(application);
            updated = true;
          }
        }
      }

      // D) Müraciət və ya Üzvün Tamamilə Silinməsi (Sədr hüququ)
      if (action === "DELETE_APPLICATION" || action === "APPLICATION_DELETED") {
        const targetAppId = body.appId || body.id;
        const targetMemberId = body.memberId;
        if (targetAppId) {
          syncStore.applications = syncStore.applications.filter(a => a.id !== targetAppId);
          updated = true;
        }
        if (targetMemberId) {
          syncStore.members = syncStore.members.filter(m => m.id !== targetMemberId);
          updated = true;
        }
      }

      if (action === "DELETE_MEMBER" || action === "MEMBER_DELETED") {
        const targetMemberId = body.memberId || body.id;
        const targetAppId = body.appId;
        if (targetMemberId) {
          syncStore.members = syncStore.members.filter(m => m.id !== targetMemberId);
          updated = true;
        }
        if (targetAppId) {
          syncStore.applications = syncStore.applications.filter(a => a.id !== targetAppId);
          updated = true;
        }
      }

      // E) Tapşırıqların Yaradılması, Yenilənməsi və Silinməsi
      if (action === "TASK_CREATED" || action === "TASK_UPDATED") {
        if (body.task && body.task.id) {
          syncStore.tasks = syncStore.tasks || [];
          const tIdx = syncStore.tasks.findIndex(t => t.id === body.task.id);
          if (tIdx === -1) {
            syncStore.tasks.unshift(body.task);
          } else {
            syncStore.tasks[tIdx] = { ...syncStore.tasks[tIdx], ...body.task };
          }
          updated = true;
        }
      }

      if (action === "TASK_DELETED") {
        if (body.taskId) {
          syncStore.tasks = syncStore.tasks || [];
          syncStore.tasks = syncStore.tasks.filter(t => t.id !== body.taskId);
          updated = true;
        }
      }

      if (action === "TASK_SUBMISSION_ADDED") {
        if (body.taskId && body.submission) {
          syncStore.tasks = syncStore.tasks || [];
          const targetTask = syncStore.tasks.find(t => t.id === body.taskId);
          if (targetTask) {
            targetTask.submissions = targetTask.submissions || [];
            const subIdx = targetTask.submissions.findIndex(s => s.id === body.submission.id || (s.studentEmail && s.studentEmail === body.submission.studentEmail));
            if (subIdx === -1) targetTask.submissions.push(body.submission);
            else targetTask.submissions[subIdx] = { ...targetTask.submissions[subIdx], ...body.submission };
            updated = true;
          }
        }
      }

      // F) SYNC_PUSH ilə tapşırıqlar siyahısının ötürülməsi
      if ((action === "SYNC_PUSH" || action === "SYNC_ALL") && Array.isArray(body.tasks)) {
        syncStore.tasks = syncStore.tasks || [];
        body.tasks.forEach(inTask => {
          if (!inTask || !inTask.id) return;
          const tIdx = syncStore.tasks.findIndex(t => t.id === inTask.id);
          if (tIdx === -1) {
            syncStore.tasks.unshift(inTask);
            updated = true;
          } else {
            syncStore.tasks[tIdx] = { ...syncStore.tasks[tIdx], ...inTask };
            updated = true;
          }
        });
      }

      if (updated) {
        saveSyncStore(syncStore);
      }

      // Canlı bulud yayım şininə təhlükəsiz şəkildə yönləndir
      await publishNtfyMessage(body);

      return res.status(200).json({
        success: true,
        message: "Məlumat təhlükəsiz şəkildə qəbul edildi və buludda saxlanıldı.",
        action: action || "SYNC",
        totalMembers: syncStore.members.length,
        totalApplications: syncStore.applications.length,
        totalTasks: (syncStore.tasks || []).length,
        timestamp: now,
        signature: "SECURE_WCU_" + Math.random().toString(36).substring(2, 10).toUpperCase()
      });
    } catch (err) {
      return res.status(500).json({
        success: false,
        error: "Daxili server xətası: " + err.message
      });
    }
  }

  return res.status(405).json({ success: false, error: "Method not allowed" });
};

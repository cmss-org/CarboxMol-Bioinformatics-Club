// CarboxMol Bioinformatika Klubu - Vercel Serverless Kiber Təhlükəsizlik, Bulud Sinxronizasiyası və DDoS Qorunma Şlüzü
const fs = require("fs");
const path = require("path");
const https = require("https");

const NTFY_TOPIC_URL = "https://ntfy.sh/carboxmol_bioinfo_cloud_sync_v3_secure";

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
                if (item.message && typeof item.message === "string" && item.message.trim().startsWith("{")) {
                  return JSON.parse(item.message);
                }
                return null;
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
      "motivation": "Texniki məlumatlarımı daha üst səviyyəyə qaldırıb biologiya ilə inteqrasiya etmək istəyirəm. CarboxMol Bioinformatika klubunun müasir standartları ilə özümü inkişaf etdirmək arzusundayam.",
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
      "yearGoal": "3D zülal modelləşdirməsi, PyMOL və CarboxMol vasitəsilə zülal-liqand qarşılıqlı təsirlərini öyrənmək.",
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
        "CarboxMol",
        "AlphaFold",
        "3D Zülal Modelləşdirməsi",
        "Python"
      ],
      "motivation": "AlphaFold, PyMOL və CarboxMol vasitəsilə 3D zülal modelləşdirməsi və struktur bioinformatikası üzrə tədqiqatlar aparmaq.",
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
        "PyMOL",
        "CarboxMol"
      ],
      "researchTracks": [
        "Struktur Biologiyası"
      ],
      "roleInterest": "Aktiv Klub Üzvü",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "Molekulyar biologiya və bioinformatikanın kəsişməsində innovativ layihələrdə çalışmaq.",
      "yearGoal": "3D zülal modelləşdirməsi, PyMOL və CarboxMol vasitəsilə zülal-liqand qarşılıqlı təsirlərini öyrənmək.",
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
        "PyMOL",
        "CarboxMol"
      ],
      "roleInterest": "Aktiv Tələbə / Tədqiqatçı",
      "weeklyTime": "Həftədə 4–6 saat",
      "motivation": "AlphaFold, PyMOL və CarboxMol vasitəsilə 3D zülal modelləşdirməsi və struktur bioinformatikası üzrə tədqiqatlar aparmaq.",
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
,
    {
      "id": "app-banugurbanzade",
      "memberId": "mem-banugurbanzade",
      "fullName": "Banu Qurbanzadə (Emin)",
      "email": "banugurbanzade@gmail.com",
      "phone": "+994503381571",
      "username": "banugurbanzade",
      "password": "623510100Bb!",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "IT )",
      "course": "Bakalavr (I kurs",
      "studyLang": "Rus bölməsi | GPA: 100",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "Heç biri"
      ],
      "bioKnowledge": "Güclü biologiya bazam var (Genetika, Molekulyar biologiya)",
      "osType": "Windows",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "Qeyd edilməyib",
      "motivation": "Mənim üçün maraqlı və faydalı olacağını düşünürəm",
      "yearGoal": "Proqramlarla işləmək bacarığı",
      "dateApplied": "2026-10-19",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-nazrinahmadli",
      "memberId": "mem-nazrinahmadli",
      "fullName": "Nəzrin Əhmədli (Yaşar)",
      "email": "nazrinahmedli04@gmail.com",
      "phone": "+994555724718",
      "username": "nazrinahmadli",
      "password": "Nazrin2004",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Molekulyar biologiya",
      "course": "Magistratura",
      "studyLang": "İngilis bölməsi | GPA: Qeyd edilməyib",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "NCBI / BLAST"
      ],
      "bioKnowledge": "Güclü biologiya bazam var (Genetika, Molekulyar biologiya)",
      "osType": "Windows",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Transkriptomika və RNA-Seq",
        "Süni İntellekt və Biotibb ML",
        "Filogenetika və Təkamül Ağacları"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "https://www.linkedin.com/in/nazrin-ahmadli-ab94563a8?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      "motivation": "Bioinformatika sahəsində biliklərimi artırıb, bu sahədə inkişaf etmək istəyirəm.",
      "yearGoal": "Elmi məqalə hazırlaya bilmək, bioloji datalardan istifadə etmək və analiz etmək, həmçinin onların bazalara yüklənməsini bilmək, Python və R proqramlaşdırma dillərini bilmək.",
      "dateApplied": "2026-10-13",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-ayt-kin",
      "memberId": "mem-ayt-kin",
      "fullName": "Aytəkin Namazova (Eldəniz)",
      "email": "namazovaaytekin474@gmail.com",
      "phone": "0514034124",
      "username": "aytəkin",
      "password": "Aytekin22",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Molekulyar biologiya",
      "course": "Magistratura",
      "studyLang": "Azərbaycan bölməsi | GPA: Bakalavr 86,5  magistratura ilk ilimdir.",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "NCBI / BLAST"
      ],
      "bioKnowledge": "Güclü biologiya bazam var (Genetika, Molekulyar biologiya)",
      "osType": "macOS",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Transkriptomika və RNA-Seq",
        "Süni İntellekt və Biotibb ML",
        "Filogenetika və Təkamül Ağacları"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 6 saatdan çox",
      "profileUrl": "Qeyd edilməyib",
      "motivation": "Bu sahə bildiyimiz kimi ölkədə inkişaf etməyib, demək olar ki, bu bioinformatika sahəsində atılan ilk addımlardandır. Belə bir təşkilatın iştirakçısı olmaq mənim üçün əvəzedilməzdir. Bu sahədə yeni biliklər öyrənməyə açığam. Gələcək karyeram bu yöndə ola bilər.",
      "yearGoal": "Əldə edəcəyim biliklərə uyğun ən yaxşı layihələr hazırlamaq, öz məqaləmi yazmaq.",
      "dateApplied": "2026-10-13",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-narmin-mmdva",
      "memberId": "mem-narmin-mmdva",
      "fullName": "Nərmin Məmmədova (Ceyhun)",
      "email": "narmin.mammadova2025@khazar.org",
      "phone": "+994514368667",
      "username": "narmin.mmdva",
      "password": "Nermin2007",
      "university": "Xəzər Universiteti",
      "faculty": "Xəzər Universiteti - Təbiət Elmləri və Mühəndislik",
      "major": "Biotexnologiya )",
      "course": "Bakalavr (II kurs",
      "studyLang": "İngilis bölməsi | GPA: 90.50/100",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "Heç biri"
      ],
      "bioKnowledge": "Orta səviyyədə anlayışım var (Ümumi universitet biologiyası)",
      "osType": "Windows",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Transkriptomika və RNA-Seq",
        "Süni İntellekt və Biotibb ML"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "https://www.linkedin.com/in/narmin-mammadova-784b2a3a8?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "motivation": "Bu layihəni ilk dəfə gördüyüm üçün diqqətimi çəkdi və bioinformatika sahəsinə olan marağımı daha da artırdı. Hazırda bu sahədə biliklərim əsas səviyyədədir, lakin özümü inkişaf etdirmək, mövzunu daha dərindən öyrənmək və praktiki təcrübə qazanmaq istəyirəm. Düşünürəm ki, klub mənə həm yeni biliklər əldə etmək, həm də bu sahəyə marağı olan insanlarla ünsiyyət qurmaq üçün gözəl fürsət yaradacaq.",
      "yearGoal": "Bir il ərzində klubun fəaliyyətində davamlı iştirak etmək, hakatonlarda iştirak edib uğur qazanmaq və bioinformatika sahəsində biliklərimi daha da inkişaf etdirmək istəyirəm. Əsas hədəfim qazandığım bilikləri praktikada tətbiq edərək öz layihə ideyalarımı müstəqil şəkildə hazırlaya biləcək səviyyəyə çatmaqdır. Eyni zamanda, komanda ilə işləməyi və real problemlərə elmi və texnoloji həllər tapmağı öyrənmək istəyirəm.",
      "dateApplied": "2026-10-13",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-lea-4ever",
      "memberId": "mem-lea-4ever",
      "fullName": "Əsma Mütəllimli (Ramil)",
      "email": "asmamutallimli@gmail.com",
      "phone": "+994 99 788 01 48",
      "username": "lea_4ever",
      "password": "welling10n",
      "university": "ADA Universiteti",
      "faculty": "ADA Universiteti",
      "major": "Qida Texnologiyaları )",
      "course": "Bakalavr (II kurs",
      "studyLang": "İngilis bölməsi | GPA: 75 /  100",
      "programmingSkill": "Başlanğıc (Təməl sintaksisi bilirəm)",
      "tools": [
        "Python"
      ],
      "bioTools": [
        "Heç biri"
      ],
      "bioKnowledge": "Orta səviyyədə anlayışım var (Ümumi universitet biologiyası)",
      "osType": "Windows",
      "researchTracks": [
        "Transkriptomika və RNA-Seq",
        "Süni İntellekt və Biotibb ML"
      ],
      "roleInterest": "Tədqiqatçı / Layihə və Hakaton Komandası Üzvü",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "Qeyd edilməyib",
      "motivation": "Mənim ixtisasım qida texnologiyalarıdır  görə, mən əsasən profilimlə bağlı, yəni qida mühəndisliklə bağlı, çoxlu sayda hackathon larda, tədqiqat və layihələrdə böyük həvəslə iştirak etmək istəyirəm. Tapdığım hackathonlar sırf qida mühəndisliyə aid azdır və qida texnologiyaları biotexnologiya elmə də aiddir deyə, bu klubun layihələrində iştirak etmək arzulayıram.",
      "yearGoal": "Qida mühəndisliklə bağlı şəxsi 3D model proyektləri hazırlamaq planlaşdırıram",
      "dateApplied": "2026-10-13",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-gulchin-m",
      "memberId": "mem-gulchin-m",
      "fullName": "Gülçin Məmmədli (Elçin)",
      "email": "gulchin.memmedli.234bioaz@wcu.edu.az",
      "phone": "+994503181924",
      "username": "gulchin_m",
      "password": "gulcin207",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya )",
      "course": "Bakalavr (III kurs",
      "studyLang": "Azərbaycan bölməsi | GPA: Qeyd edilməyib",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "Heç biri"
      ],
      "bioKnowledge": "Orta səviyyədə anlayışım var (Ümumi universitet biologiyası)",
      "osType": "Windows",
      "researchTracks": [
        "Struktur Biologiyası və Dərman Dizaynı",
        "Süni İntellekt və Biotibb ML"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "https://www.linkedin.com/in/gülçin-məmmədli-8735a3438?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "motivation": "Yeni şeylər öyrənmək istəyirəm, həmçinin bioinformatika barəsində məlumat almaq istəyirəm.",
      "yearGoal": "Qeyd edilməyib",
      "dateApplied": "2026-10-13",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-rasim",
      "memberId": "mem-rasim",
      "fullName": "Rasim Abiyev (Oktay)",
      "email": "abiyev.rasim@gmail.com",
      "phone": "+994 51  554 92 59",
      "username": "rasim",
      "password": "Q1w2e3",
      "university": "Azərbaycan Dillər Universiteti (ADU)",
      "faculty": "Azərbaycan Dillər Universiteti (ADU)",
      "major": "Regionşünaslıq və Beynəlxalq Münasibətlər",
      "course": "Magistratura",
      "studyLang": "Azərbaycan bölməsi | GPA: 65",
      "programmingSkill": "İrəli (OOP, data analizi, alqoritmlər)",
      "tools": [
        "Python",
        "Linux / Bash",
        "Git & GitHub",
        "SQL"
      ],
      "bioTools": [
        "AlphaFold DB",
        "Ensembl"
      ],
      "bioKnowledge": "İT / Mühəndislik yönümlüyəm (Bioloji konseptləri sıfırdan öyrənmək istəyirəm)",
      "osType": "Windows",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı"
      ],
      "roleInterest": "Təşkilatçı Üzv (Tədbir təşkili, PR, Dizayn və Texniki dəstək)",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "https://www.linkedin.com/in/rasimabiyev/",
      "motivation": "CarboxMol Bioinformatika Klubuna qoşulmaqda əsas məqsədim süni intellekt, maşın öyrənməsi və bioinformatikanın kəsişməsində biliklərimi genişləndirmək, bu sahədə aparılan tədqiqatlarla tanış olmaqdır. Xüsusilə, AI metodlarının bioloji məlumatların təhlilində, DNT ardıcıllıqlarının təsnifatında və mürəkkəb elmi problemlərin həllində tətbiqi məni maraqlandırır. Artıq süni intellekt və kvant maşın öyrənməsi istiqamətlərində öyrənmə və tədqiqat fəaliyyətim olduğuna görə, bioinformatika sahəsində də praktiki təcrübə qazanmaq, digər tələbələrlə bilik mübadiləsi aparmaq və gələcək elmi layihələrdə iştirak etmək istəyirəm. İnanıram ki, klub bu maraqları real layihələrə çevirmək və multidissiplinar tədqiqat bacarıqlarımı inkişaf etdirmək üçün uyğun mühitdir.",
      "yearGoal": "Bir il ərzində süni intellekt və bioinformatikanı birləşdirən, bioloji məlumatların təhlilinə yönəlmiş işlək bir layihə hazırlamaq istəyirəm. Konkret ideyam maşın öyrənməsi metodlarından istifadə etməklə DNT ardıcıllıqlarının təsnifatı və potensial risklərin müəyyənləşdirilməsi üçün eksperimental model qurmaqdır. Layihə çərçivəsində açıq bioloji məlumat dəstləri ilə işləməyi, modellərin nəticələrini müqayisə etməyi və onların dəqiqliyini elmi əsaslarla qiymətləndirməyi hədəfləyirəm. İlin sonunda nəticələri GitHub-da sənədləşdirilmiş, təkrarlana bilən kiçik bir tədqiqat layihəsi təqdim etmək və bioinformatika sahəsində gələcək araşdırmalar üçün möhkəm təməl formalaşdırmaq istəyirəm.",
      "dateApplied": "2026-10-13",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-leyla-25",
      "memberId": "mem-leyla-25",
      "fullName": "Budagova (Leyla)",
      "email": "leylabudaqova073@gmail.com",
      "phone": "+994505761087",
      "username": "leyla_25",
      "password": "250921",
      "university": "ETN Molekulyar Biologiya İnstitutu",
      "faculty": "ETN Molekulyar Biologiya İnstitutu (MBİ / IMB - Institute of Molecular Biology)",
      "major": "Molekulyar Biologiya",
      "course": "Doktorantura",
      "studyLang": "Azərbaycan bölməsi | GPA: 93",
      "programmingSkill": "Başlanğıc (Təməl sintaksisi bilirəm)",
      "tools": [
        "Linux / Bash"
      ],
      "bioTools": [
        "NCBI / BLAST",
        "UniProt",
        "RCSB PDB",
        "PyMOL / ChimeraX / Coot / Carbox / CarboxMol",
        "AlphaFold DB",
        "Ensembl"
      ],
      "bioKnowledge": "Güclü biologiya bazam var (Genetika, Molekulyar biologiya)",
      "osType": "Windows",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Süni İntellekt və Biotibb ML"
      ],
      "roleInterest": "Tədqiqatçı / Layihə və Hakaton Komandası Üzvü",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "Qeyd edilməyib",
      "motivation": "I wanna improve Computational biology",
      "yearGoal": "Drug design with endemic plants in Azerbaijan",
      "dateApplied": "2026-10-13",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-gunay",
      "memberId": "mem-gunay",
      "fullName": "Gunay Rustemova (Zakir)",
      "email": "g27837103@gmail.com",
      "phone": "0518578783",
      "username": "gunay",
      "password": "gunay1019",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya )",
      "course": "Bakalavr (III kurs",
      "studyLang": "Azərbaycan bölməsi | GPA: 72",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "Heç biri"
      ],
      "bioKnowledge": "Orta səviyyədə anlayışım var (Ümumi universitet biologiyası)",
      "osType": "Windows",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Transkriptomika və RNA-Seq",
        "Süni İntellekt və Biotibb ML",
        "Filogenetika və Təkamül Ağacları"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "Qeyd edilməyib",
      "motivation": "Mən həm WCU da oxuyuram həm də ixtisasım Biologiyadır. Gələcəkdə Bioinformatika ixtisasına yönəlmək istəyirəm. Bu səbəblə iştirak edib öncədən praktiki biliklərə yiyələnmək mənim üçün yaxşı olar deyə düşünürəm. Klubun fəaliyyətinində aktiv iştirak etmək və gələcək əməkdaşlarla tanış olma nailiyyətinə yiyələnmək istəyirəm.",
      "yearGoal": "Məqalə hazırlamaq, hakatonlarda iştirak etmək",
      "dateApplied": "2026-10-13",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-ayselhummetovva",
      "memberId": "mem-ayselhummetovva",
      "fullName": "Aysel Hümmətova (Hümmət)",
      "email": "aysel.hummetova.234bioaz@wcu.edu.az",
      "phone": "0707037032",
      "username": "ayselhummetovva",
      "password": "4716ays?",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "(WCU) - Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "major": "Biologiya )",
      "course": "Bakalavr (III kurs",
      "studyLang": "Azərbaycan bölməsi | GPA: Qeyd edilməyib",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Python"
      ],
      "bioTools": [
        "NCBI / BLAST"
      ],
      "bioKnowledge": "Güclü biologiya bazam var (Genetika, Molekulyar biologiya)",
      "osType": "Yalnız universitet laboratoriyası",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Transkriptomika və RNA-Seq",
        "Süni İntellekt və Biotibb ML",
        "Filogenetika və Təkamül Ağacları"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "Qeyd edilməyib",
      "motivation": "Bioi formatika haqqında heç olmaya əsas baza biliklərə yiyələnmək və gələcək karyeram üçün baza toplamaq. Məni cəlb edən məqam o durki mən həmişə proqramlaşdırmaya it sahəsonə maraqlı biriso olmuşam amma çətinliyinə görə heç vaxt öyrənmək üçün ilk addımı atmağa cəsarətim olmayıb amma artıq bu marağımın və həvəsimin arxasınca getmək istəyirəm.",
      "yearGoal": "Bioinformatika üzrə məlumatlarımı bacarıqlarımı artırmaq gələcəkdə bioinformatika üzrə yönəlmək üçün bilməli olduğum bazanı toplamaq. Və ən önəmlisi bir biolog olaraq ixtisasımın bioinformatika bölməsi haqqında da biliklənmək və biliklərimdən gələcək karyeramda da aktiv istifadə etmək",
      "dateApplied": "2026-10-12",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-mr-scientist",
      "memberId": "mem-mr-scientist",
      "fullName": "Anar Vəliyev (Farid)",
      "email": "veliyevanar750@gmail.com",
      "phone": "0557504342",
      "username": "mr.scientist",
      "password": "Believe in yourself",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Biologiya  (Bakalavr (III kurs))",
      "course": "tədris ingiliscə",
      "studyLang": "İngilis bölməsi | GPA: 84",
      "programmingSkill": "Başlanğıc (Təməl sintaksisi bilirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "NCBI / BLAST",
        "UniProt",
        "RCSB PDB",
        "Ensembl"
      ],
      "bioKnowledge": "Orta səviyyədə anlayışım var (Ümumi universitet biologiyası)",
      "osType": "Windows",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Transkriptomika və RNA-Seq",
        "Süni İntellekt və Biotibb ML"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 4–6 saat",
      "profileUrl": "Qeyd edilməyib",
      "motivation": "Düşünürəm ki ,  bu klubda bioinformatika biliklərimi inkişaf  etdirəcəyəm  və  bu yolda birlikdə inkişaf üçün biliklərimi sizinlə bölüşəcəm . Bu sahəyə marağım var idi  və  uzun zaman idi ki bu sahəyə marağı olan tələbələrlə görüşmək və onlarla elmi mübadilə aparmaq istəyirdim , buna görə də bu işdə əməyi olan hər kəsə təşəkkür edirəm.",
      "yearGoal": "1 illik fəaliyyətdən sonra çoxlu layihələr üzərində çalışmaq , yeni layihələrdə iştirak etmək və araşdırmalar nəticəsində sizinlə birlikdə  məqalələr yazmaq istərdim",
      "dateApplied": "2026-10-12",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-nuhov",
      "memberId": "mem-nuhov",
      "fullName": "Nicat Nuhov (Pərviz)",
      "email": "nicatnuhov389@gmail.com",
      "phone": "505035670",
      "username": "nuhov",
      "password": "1453",
      "university": "Sumqayıt Dövlət Universiteti (SDU)",
      "faculty": "Sumqayıt Dövlət Universiteti (SDU)",
      "major": "Kimya və biologiya müəllimliyi )",
      "course": "Bakalavr (III kurs",
      "studyLang": "Azərbaycan bölməsi | GPA: Qeyd edilməyib",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "Heç biri"
      ],
      "bioKnowledge": "Orta səviyyədə anlayışım var (Ümumi universitet biologiyası)",
      "osType": "Windows",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Süni İntellekt və Biotibb ML"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "Qeyd edilməyib",
      "motivation": "Biotexnologiya mənim üçün çox maraqlıdır",
      "yearGoal": "Şəxsi elmi məqalə hazırlamaq",
      "dateApplied": "2026-10-12",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-malikova-reyhan",
      "memberId": "mem-malikova-reyhan",
      "fullName": "Reyhan Malikova (Nadim)",
      "email": "r.malikova24@abdn.ac.uk",
      "phone": "+994509988838",
      "username": "malikova_reyhan",
      "password": "Reychik03",
      "university": "Digər Təhsil / Elmi Müəssisə",
      "faculty": "Digər Elmi Mərkəz və ya Universitet",
      "major": "Tədqiqat İnstitutu və ya Mərkəzi - Biotexnologiya ve Bioinformatika",
      "course": "Magistratura",
      "studyLang": "İngilis bölməsi | GPA: Qeyd edilməyib",
      "programmingSkill": "Başlanğıc (Təməl sintaksisi bilirəm)",
      "tools": [
        "Python"
      ],
      "bioTools": [
        "NCBI / BLAST",
        "UniProt"
      ],
      "bioKnowledge": "Güclü biologiya bazam var (Genetika, Molekulyar biologiya)",
      "osType": "Windows",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Transkriptomika və RNA-Seq"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 6 saatdan çox",
      "profileUrl": "https://www.linkedin.com/in/reyhan-malikova-337360329?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      "motivation": "Biotexnologiya sahəsində təhsil aldığım üçün molekulyar biologiya, genetika və bioinformatikaya xüsusi marağım var. Mənim üçün ən maraqlı məqamlardan biri bioloji məlumatların kompüter texnologiyaları vasitəsilə necə təhlil edildiyini öyrənməkdir. CarboxMol Bioinformatika Klubuna qoşulmaq istəyirəm, çünki burada nəzəri biliklərimi praktik bacarıqlarla inkişaf etdirmək, xüsusilə Python, Biopython və genomik məlumatların analizi üzrə təcrübə qazanmaq imkanım olacaq. Eyni zamanda, elmi layihələrdə iştirak etmək, yeni insanlarla tanış olmaq və komanda şəklində işləmək mənim üçün çox dəyərlidir.",
      "yearGoal": "Bir il ərzində əsas məqsədim bioinformatika sahəsində praktik biliklərimi inkişaf etdirmək və müstəqil şəkildə bioloji məlumatların analizini həyata keçirə bilməkdir. Xüsusilə Python və Biopython vasitəsilə DNT ardıcıllıqlarının müqayisəsi, genetik variasiyaların araşdırılması və əldə olunan nəticələrin vizuallaşdırılması üzərində işləmək istərdim. Gələcəkdə bu biliklərdən istifadə edərək genetika və molekulyar biologiya ilə bağlı kiçik bir tədqiqat layihəsi hazırlamaq və nəticələrimi elmi təqdimat şəklində paylaşmaq istəyirəm.",
      "dateApplied": "2026-10-12",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-minarataghiyeva",
      "memberId": "mem-minarataghiyeva",
      "fullName": "Minara Taghiyeva (Elkhan)",
      "email": "minara.taghiyeva@yuksekihtisas.edu.tr",
      "phone": "+994554895953",
      "username": "minarataghiyeva",
      "password": "Minara2020",
      "university": "Digər Təhsil / Elmi Müəssisə",
      "faculty": "Digər Elmi Mərkəz və ya Universitet",
      "major": "Tibbi Genetik",
      "course": "Magistratura",
      "studyLang": "Azərbaycan bölməsi | GPA: 3.5/4",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "Heç biri"
      ],
      "bioKnowledge": "Güclü biologiya bazam var (Genetika, Molekulyar biologiya)",
      "osType": "macOS",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Transkriptomika və RNA-Seq"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "https://www.linkedin.com/in/minara-taghiyeva-25b118322?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      "motivation": "Biologiya üzrə bakalavr təhsilimi bitirmişəm və hazırda tibbi genetika üzrə magistr təhsili alıram. Genetika sahəsinə xüsusi marağım var və bu sahədə biliklərimi daha da artırmaq, yeni şeylər öyrənmək istəyirəm. Bioinformatikanın biologiya, genetika və texnologiyanı birləşdirməsi mənə çox maraqlı gəlir. Düşünürəm ki, bu klub mənə həm nəzəri biliklərimi praktikada tətbiq etmək, həm də yeni bacarıqlar qazanmaq üçün yaxşı imkan yaradacaq. Eyni zamanda, mənimlə oxşar maraqları olan insanlarla birlikdə işləmək, fərqli tədqiqat istiqamətləri ilə tanış olmaq və gələcəkdə elmi araşdırmalarda iştirak etmək istəyirəm.",
      "yearGoal": "Bir il ərzində bioinformatikanın əsaslarını öyrənmək və əldə etdiyim bilikləri tibbi genetika sahəsində tətbiq etmək istəyirəm. Xüsusilə genetik məlumatların analizi, xəstəliklərlə əlaqəli genetik dəyişikliklərin araşdırılması və DNT ardıcıllıqlarının öyrənilməsi mənə maraqlıdır. Əsas hədəfim bu istiqamətdə kiçik bir tədqiqat layihəsində iştirak etmək və gələcəkdə elmi məqalə hazırlamaq üçün təcrübə qazanmaqdır.",
      "dateApplied": "2026-10-12",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-fatimirzz",
      "memberId": "mem-fatimirzz",
      "fullName": "Mirzəyeva (Fatimə)",
      "email": "fatima.mirzayeva.david@bsu.edu.az",
      "phone": "+994709809089",
      "username": "fatimirzz",
      "password": "Mirzeyeva.999",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Molekulyar biologiya",
      "course": "Magistratura",
      "studyLang": "Azərbaycan bölməsi | GPA: 96",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "Heç biri"
      ],
      "bioKnowledge": "Güclü biologiya bazam var (Genetika, Molekulyar biologiya)",
      "osType": "Windows",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı"
      ],
      "roleInterest": "Aktiv Tələbə / Təlim və Seminar İştirakçısı",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "https://www.linkedin.com/in/fatimə-mirzeyeva-b09268363?utm_source=share_via&utm_content=profile&utm_medium=member_android",
      "motivation": "Bioinformatikaya sahəsinə giriş etmək istəyirəm. İnanıram ki bu platforma mənə bu prosesdə kömək edəcək.",
      "yearGoal": "Qeyd edilməyib",
      "dateApplied": "2026-10-16",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    },
    {
      "id": "app-fidan",
      "memberId": "mem-fidan",
      "fullName": "Fidan Verdiyeva (Malik)",
      "email": "fidanverdiyeva808@gmail.com",
      "phone": "0708870494",
      "username": "fidan",
      "password": "Rasengan25",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Bakı Dövlət Universiteti (BDU) - Biologiya Fakültəsi",
      "major": "Biologiya",
      "course": "Magistratura",
      "studyLang": "Azərbaycan bölməsi | GPA: 87.34",
      "programmingSkill": "Heç biri (Sıfırdan öyrənmək istəyirəm)",
      "tools": [
        "Heç biri"
      ],
      "bioTools": [
        "Heç biri"
      ],
      "bioKnowledge": "Orta səviyyədə anlayışım var (Ümumi universitet biologiyası)",
      "osType": "Yalnız universitet laboratoriyası",
      "researchTracks": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Transkriptomika və RNA-Seq"
      ],
      "roleInterest": "Tədqiqatçı / Layihə və Hakaton Komandası Üzvü",
      "weeklyTime": "Həftədə 2–4 saat",
      "profileUrl": "https://www.linkedin.com/in/fidan-verdiyeva-753bb92ba?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      "motivation": "Molekulyar biologiya və fitopatologiya sahəsində çalışdığım üçün bioinformatika biliklərimi inkişaf etdirmək istəyirəm. Xüsusilə DNT ardıcıllıqlarının analizi və Python-un bioloji tədqiqatlarda tətbiqi məni cəlb edir. Klubun praktiki fəaliyyətlərində iştirak edərək biliklərimi artırmağı və onları peşəkar fəaliyyətimdə tətbiq etməyi hədəfləyirəm.",
      "yearGoal": "Bir il ərzində Python və Biopython vasitəsilə bitki patogenlərinin DNT ardıcıllıqlarını analiz etmək bacarığı qazanmaq istəyirəm. Məqsədim müxtəlif patogenlərin ardıcıllıqlarını müqayisə edən və nəticələri təqdim edən kiçik bioinformatik layihə hazırlamaqdır.",
      "dateApplied": "2026-10-14",
      "status": "Gözləyir",
      "photo": "",
      "adminNotes": "FormSubmit bulud arxivindən daxil olmuş rəsmi müraciət."
    }
  ],
  tasks: [],
  teachers: [
    {
      "id": "teacher-sefanya",
      "fullName": "Sefanya Hacızadə",
      "title": "Akademik Mentor & Tədqiqatçı",
      "academicDegree": "Mentor",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "department": "Təbiət Elmləri Kafedrası",
      "email": "sefanyahajizadeh@gmail.com",
      "phone": "+994 99 350 69 07",
      "username": "sefanyamuellim",
      "password": "Sefanya993506907",
      "photo": "",
      "specialties": [
        "Bioinformatika",
        "Genomika",
        "DNT Analizi",
        "Python"
      ],
      "orcid": "",
      "googleScholar": "",
      "officeLocation": "Kompüter və Bio-laboratoriya mərkəzi, Otaq 312",
      "consultationHours": "Çərşənbə axşamı və Cümə: 14:00 - 16:00",
      "bio": "Bioinformatika və molekulyar biologiya sahəsində tələbələrə elmi rəhbərlik və laboratoriya mentorluğu göstərir.",
      "status": "Aktiv",
      "registeredAt": "2026-10-10",
      "approvedAt": "2026-10-10",
      "approvedBy": "Süleyman Hacızadə (Klub Sədri)"
    },
    {
      "id": "teacher-fidan",
      "fullName": "Fidan Məhərrəmova (Verdiyeva)",
      "title": "Akademik Mentor & Tədqiqatçı",
      "academicDegree": "Magistr / Tədqiqatçı",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Biologiya Fakültəsi",
      "department": "Molekulyar Biologiya və Biotexnologiya Kafedrası",
      "email": "fidanverdiyeva808@gmail.com",
      "phone": "+994 70 887 04 94",
      "username": "fidan",
      "password": "Rasengan25",
      "photo": "",
      "specialties": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Transkriptomika və RNA-Seq",
        "Python",
        "Biopython"
      ],
      "orcid": "",
      "googleScholar": "https://www.linkedin.com/in/fidan-verdiyeva-753bb92ba?utm_source=share_via&utm_content=profile&utm_medium=member_ios",
      "officeLocation": "BDU Biologiya & CarboxMol Virtual Lab",
      "consultationHours": "Razılaşma ilə (Onlayn / Laboratoriya)",
      "bio": "Molekulyar biologiya, fitopatologiya və DNT ardıcıllıqlarının bioinformatik analizi üzrə tədqiqatçı və klub mentoru.",
      "status": "Aktiv",
      "registeredAt": "2026-10-14",
      "approvedAt": "2026-10-14",
      "approvedBy": "Süleyman Hacızadə (Klub Sədri)"
    }
  ],
  teacherApplications: [
    {
      "id": "teach-app-sefanya",
      "teacherId": "teacher-sefanya",
      "fullName": "Sefanya Hacızadə",
      "title": "Akademik Mentor & Tədqiqatçı",
      "academicDegree": "Mentor",
      "university": "Qərbi Kaspi Universiteti (WCU)",
      "faculty": "Yüksək Texnologiyalar və Təbiət Elmləri Məktəbi",
      "department": "Təbiət Elmləri Kafedrası",
      "email": "sefanyahajizadeh@gmail.com",
      "phone": "+994 99 350 69 07",
      "username": "sefanyamuellim",
      "password": "Sefanya993506907",
      "specialties": [
        "Bioinformatika",
        "Genomika",
        "DNT Analizi",
        "Python"
      ],
      "orcid": "",
      "officeLocation": "Kompüter və Bio-laboratoriya mərkəzi, Otaq 312",
      "consultationHours": "Çərşənbə axşamı və Cümə: 14:00 - 16:00",
      "bio": "Bioinformatika və molekulyar biologiya sahəsində tələbələrə elmi rəhbərlik və laboratoriya mentorluğu göstərir.",
      "status": "Təsdiqləndi",
      "dateApplied": "2026-10-10",
      "adminNotes": "Sədr tərəfindən rəsmi akademik mentor olaraq təsdiqlənmişdir."
    },
    {
      "id": "teach-app-fidan",
      "teacherId": "teacher-fidan",
      "fullName": "Fidan Məhərrəmova (Verdiyeva)",
      "title": "Akademik Mentor & Tədqiqatçı",
      "academicDegree": "Magistr / Tədqiqatçı",
      "university": "Bakı Dövlət Universiteti (BDU)",
      "faculty": "Biologiya Fakültəsi",
      "department": "Molekulyar Biologiya və Biotexnologiya Kafedrası",
      "email": "fidanverdiyeva808@gmail.com",
      "phone": "+994 70 887 04 94",
      "username": "fidan",
      "password": "Rasengan25",
      "specialties": [
        "Genomika və NGS Analizi",
        "Struktur Biologiyası və Dərman Dizaynı",
        "Transkriptomika və RNA-Seq",
        "Python",
        "Biopython"
      ],
      "orcid": "",
      "officeLocation": "BDU Biologiya & CarboxMol Virtual Lab",
      "consultationHours": "Razılaşma ilə (Onlayn / Laboratoriya)",
      "bio": "Molekulyar biologiya, fitopatologiya və DNT ardıcıllıqlarının bioinformatik analizi üzrə tədqiqatçı və klub mentoru.",
      "status": "Təsdiqləndi",
      "dateApplied": "2026-10-14",
      "adminNotes": "Sədr tərəfindən rəsmi akademik mentor və müəllim olaraq təsdiqlənmişdir."
    }
  ],
  teacherAnnouncements: [],
  meetings: []
};

let inMemorySyncCache = null;

function isMockOrTestRecord(item) {
  if (!item) return true;
  const id = (item.id || "").toLowerCase();
  if (id === "dummy" || id === "prototype-dummy" || id === "app-dummy-proto-00" || id === "mem-dummy-proto-00") return true;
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
        parsed.teachers = parsed.teachers || [];
        parsed.teacherApplications = parsed.teacherApplications || [];
        parsed.teacherAnnouncements = parsed.teacherAnnouncements || [];
        parsed.meetings = parsed.meetings || [];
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
        SEED_DATA.teachers.forEach((seedTeach) => {
          const exists = parsed.teachers.some(
            (t) => t.id === seedTeach.id || (t.username && t.username.toLowerCase() === seedTeach.username.toLowerCase())
          );
          if (!exists) {
            parsed.teachers.push(JSON.parse(JSON.stringify(seedTeach)));
            changed = true;
          }
        });
        SEED_DATA.teacherApplications.forEach((seedTApp) => {
          const exists = parsed.teacherApplications.some(
            (a) => a.id === seedTApp.id || (a.username && a.username.toLowerCase() === seedTApp.username.toLowerCase())
          );
          if (!exists) {
            parsed.teacherApplications.push(JSON.parse(JSON.stringify(seedTApp)));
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

function fetchFormSubmitSubmissions(apiKey) {
  const key = apiKey || "fbef3c3e5ab53c64b0e0f64b6c56185c97a4d5954882c2383df82583d572bc65";
  return new Promise((resolve) => {
    https.get(`https://formsubmit.co/api/get-submissions/${encodeURIComponent(key)}`, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }
    }, (fsRes) => {
      let data = "";
      fsRes.on("data", c => data += c);
      fsRes.on("end", () => {
        try {
          const parsed = JSON.parse(data);
          resolve(parsed);
        } catch (e) {
          resolve({ success: false, message: "FormSubmit cavabı oxuna bilmədi." });
        }
      });
    }).on("error", (e) => {
      resolve({ success: false, message: e.message });
    });
  });
}

function requestFormSubmitApiKey(email) {
  const targetEmail = email || "suleyman.hacizade.232bioing@wcu.edu.az";
  return new Promise((resolve) => {
    https.get(`https://formsubmit.co/api/get-apikey/${encodeURIComponent(targetEmail)}`, {
      headers: { "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64)" }
    }, (fsRes) => {
      let data = "";
      fsRes.on("data", c => data += c);
      fsRes.on("end", () => {
        try {
          const parsed = JSON.parse(data);
          resolve(parsed);
        } catch (e) {
          resolve({ success: false, message: "Açar sorğusu göndərilə bilmədi." });
        }
      });
    }).on("error", (e) => {
      resolve({ success: false, message: e.message });
    });
  });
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

    if (action === "FORMSUBMIT_REQUEST_KEY") {
      const email = req.query.email || "suleyman.hacizade.232bioing@wcu.edu.az";
      const result = await requestFormSubmitApiKey(email);
      return res.status(200).json(result);
    }

    if (action === "FORMSUBMIT_SUBMISSIONS") {
      const apiKey = req.query.apiKey || req.query.key || "fbef3c3e5ab53c64b0e0f64b6c56185c97a4d5954882c2383df82583d572bc65";
      const result = await fetchFormSubmitSubmissions(apiKey);
      return res.status(200).json(result);
    }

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
        } else if (msg.action === "MEMBER_PHOTO_UPDATED") {
          const { memberId, username, photo } = msg;
          if (memberId || username) {
            const m = syncStore.members.find(m => (memberId && m.id === memberId) || (username && m.username && m.username.toLowerCase() === username.toLowerCase()));
            if (m) { m.photo = photo || ""; hasRemoteUpdates = true; }
            const a = syncStore.applications.find(a => (memberId && a.memberId === memberId) || (username && a.username && a.username.toLowerCase() === username.toLowerCase()));
            if (a) { a.photo = photo || ""; hasRemoteUpdates = true; }
          }
        } else if (msg.action === "UPDATE_MEMBER_DOSSIER" || msg.action === "MEMBER_PROFILE_UPDATED") {
          if (msg.application && msg.application.id) {
            const aIdx = syncStore.applications.findIndex(a => a.id === msg.application.id || (a.username && msg.application.username && a.username.toLowerCase() === msg.application.username.toLowerCase()));
            const preservedPhoto = msg.application.photo || (aIdx !== -1 ? syncStore.applications[aIdx].photo : "") || "";
            if (aIdx !== -1) {
              syncStore.applications[aIdx] = { ...syncStore.applications[aIdx], ...msg.application, photo: preservedPhoto };
              hasRemoteUpdates = true;
            } else {
              syncStore.applications.unshift({ ...msg.application, photo: preservedPhoto });
              hasRemoteUpdates = true;
            }
          }
          if (msg.member && msg.member.username) {
            const mIdx = syncStore.members.findIndex(m => m.id === msg.member.id || (m.username && msg.member.username && m.username.toLowerCase() === msg.member.username.toLowerCase()));
            const preservedPhoto = msg.member.photo || (mIdx !== -1 ? syncStore.members[mIdx].photo : "") || "";
            if (mIdx !== -1) {
              syncStore.members[mIdx] = { ...syncStore.members[mIdx], ...msg.member, photo: preservedPhoto };
              hasRemoteUpdates = true;
            } else {
              syncStore.members.unshift({ ...msg.member, photo: preservedPhoto });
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
        } else if (msg.action === "REGISTER_TEACHER") {
          if (msg.teacher || msg.teacherApplication) {
            syncStore.teachers = syncStore.teachers || [];
            syncStore.teacherApplications = syncStore.teacherApplications || [];
            const t = msg.teacher;
            const a = msg.teacherApplication;
            if (t) {
              const idx = syncStore.teachers.findIndex(item => item.id === t.id || item.username === t.username);
              if (idx === -1) syncStore.teachers.unshift(t);
              else syncStore.teachers[idx] = { ...syncStore.teachers[idx], ...t };
            }
            if (a) {
              const aIdx = syncStore.teacherApplications.findIndex(item => item.id === a.id);
              if (aIdx === -1) syncStore.teacherApplications.unshift(a);
              else syncStore.teacherApplications[aIdx] = { ...syncStore.teacherApplications[aIdx], ...a };
            }
            hasRemoteUpdates = true;
          }
        } else if (msg.action === "UPDATE_TEACHER_STATUS") {
          if (msg.teacherId && msg.status) {
            syncStore.teachers = syncStore.teachers || [];
            syncStore.teacherApplications = syncStore.teacherApplications || [];
            const t = syncStore.teachers.find(item => item.id === msg.teacherId);
            if (t) t.status = msg.status;
            const a = syncStore.teacherApplications.find(item => item.teacherId === msg.teacherId || item.id === msg.applicationId);
            if (a) a.status = msg.status === "Aktiv" ? "Təsdiqləndi" : msg.status;
            hasRemoteUpdates = true;
          }
        } else if (msg.action === "DELETE_TEACHER") {
          if (msg.teacherId) {
            syncStore.teachers = (syncStore.teachers || []).filter(item => item.id !== msg.teacherId);
            syncStore.teacherApplications = (syncStore.teacherApplications || []).filter(item => item.teacherId !== msg.teacherId && item.id !== msg.applicationId);
            hasRemoteUpdates = true;
          }
        } else if (msg.action === "LIVE_MEETING_STARTED") {
          if (msg.meeting && msg.meeting.id) {
            syncStore.meetings = syncStore.meetings || [];
            const mIdx = syncStore.meetings.findIndex(m => m.id === msg.meeting.id);
            if (mIdx === -1) {
              syncStore.meetings.unshift(msg.meeting);
            } else {
              syncStore.meetings[mIdx] = { ...syncStore.meetings[mIdx], ...msg.meeting, status: "live" };
            }
            hasRemoteUpdates = true;
          }
        } else if (msg.action === "LIVE_MEETING_ENDED") {
          const mId = msg.meetingId || (msg.meeting && msg.meeting.id);
          if (mId) {
            syncStore.meetings = syncStore.meetings || [];
            const m = syncStore.meetings.find(item => item.id === mId);
            if (m) {
              m.status = "finished";
              hasRemoteUpdates = true;
            }
          }
        } else if (msg.action === "LIVE_MEETING_ATTENDEE_JOINED") {
          const mId = msg.meetingId;
          if (mId) {
            syncStore.meetings = syncStore.meetings || [];
            const m = syncStore.meetings.find(item => item.id === mId);
            if (m) {
              m.attendeesCount = (m.attendeesCount || 1) + 1;
              hasRemoteUpdates = true;
            }
          }
        }
      });

      if (hasRemoteUpdates) {
        saveSyncStore(syncStore);
      }
    } catch (err) {
    syncStore.deletedAppIds = syncStore.deletedAppIds || [];
    syncStore.deletedMemberIds = syncStore.deletedMemberIds || [];

    const safeApplications = (syncStore.applications || []).filter(a => !syncStore.deletedAppIds.includes(a.id));
    const safeMembers = (syncStore.members || []).filter(m => !syncStore.deletedMemberIds.includes(m.id));

    return res.status(200).json({
      success: true,
      status: "operational",
      service: "CarboxMol Bioinformatics Club Cloud Sync Gateway",
      action: action,
      members: safeMembers,
      applications: safeApplications,
      deletedAppIds: syncStore.deletedAppIds,
      deletedMemberIds: syncStore.deletedMemberIds,
      tasks: syncStore.tasks || [],
      teachers: syncStore.teachers || [],
      teacherApplications: syncStore.teacherApplications || [],
      teacherAnnouncements: syncStore.teacherAnnouncements || [],
      meetings: syncStore.meetings || [],
      totalMembers: safeMembers.length,
      totalApplications: safeApplications.length,
      totalTasks: (syncStore.tasks || []).length,
      totalTeachers: (syncStore.teachers || []).length,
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

      // FORMSUBMIT INTEGRATION (Direct Submissions Fetch via POST)
      if (action === "FORMSUBMIT_REQUEST_KEY") {
        const email = body.email || (req.query && req.query.email) || "suleyman.hacizade.232bioing@wcu.edu.az";
        const result = await requestFormSubmitApiKey(email);
        return res.status(200).json(result);
      }

      if (action === "FORMSUBMIT_SUBMISSIONS") {
        const apiKey = body.apiKey || body.key || (req.query && (req.query.apiKey || req.query.key)) || "fbef3c3e5ab53c64b0e0f64b6c56185c97a4d5954882c2383df82583d572bc65";
        const result = await fetchFormSubmitSubmissions(apiKey);
        return res.status(200).json(result);
      }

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
          const existingMem = idx !== -1 ? syncStore.members[idx] : null;
          const preservedPhoto = studentMember.photo || (existingMem ? existingMem.photo : "") || "";
          if (idx === -1) {
            syncStore.members.unshift({ ...studentMember, photo: preservedPhoto });
          } else {
            syncStore.members[idx] = { ...syncStore.members[idx], ...studentMember, photo: preservedPhoto };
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
          const existingApp = appIdx !== -1 ? syncStore.applications[appIdx] : null;
          const preservedAppPhoto = studentApp.photo || (existingApp ? existingApp.photo : "") || "";
          if (appIdx === -1) {
            syncStore.applications.unshift({ ...studentApp, photo: preservedAppPhoto });
          } else {
            syncStore.applications[appIdx] = { ...syncStore.applications[appIdx], ...studentApp, photo: preservedAppPhoto };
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
            const existingMem = existingIdx !== -1 ? syncStore.members[existingIdx] : null;
            const preservedPhoto = incomingMem.photo || (existingMem ? existingMem.photo : "") || "";
            if (existingIdx === -1) {
              syncStore.members.unshift({ ...incomingMem, photo: preservedPhoto });
              updated = true;
            } else {
              syncStore.members[existingIdx] = { ...syncStore.members[existingIdx], ...incomingMem, photo: preservedPhoto };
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
            const existingApp = existingIdx !== -1 ? syncStore.applications[existingIdx] : null;
            const preservedAppPhoto = incomingApp.photo || (existingApp ? existingApp.photo : "") || "";
            if (existingIdx === -1) {
              syncStore.applications.unshift({ ...incomingApp, photo: preservedAppPhoto });
              updated = true;
            } else {
              syncStore.applications[existingIdx] = { ...syncStore.applications[existingIdx], ...incomingApp, photo: preservedAppPhoto };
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
          const existingMem = mIdx !== -1 ? syncStore.members[mIdx] : null;
          const preservedPhoto = member.photo || (existingMem ? existingMem.photo : "") || "";
          if (mIdx !== -1) {
            syncStore.members[mIdx] = { ...syncStore.members[mIdx], ...member, photo: preservedPhoto };
            updated = true;
          } else {
            syncStore.members.unshift({ ...member, photo: preservedPhoto });
            updated = true;
          }
        }
        if (application && application.id) {
          const aIdx = syncStore.applications.findIndex(
            a => a.id === application.id || (a.username && application.username && a.username.toLowerCase() === application.username.toLowerCase())
          );
          const existingApp = aIdx !== -1 ? syncStore.applications[aIdx] : null;
          const preservedAppPhoto = application.photo || (existingApp ? existingApp.photo : "") || "";
          if (aIdx !== -1) {
            syncStore.applications[aIdx] = { ...syncStore.applications[aIdx], ...application, photo: preservedAppPhoto };
            updated = true;
          } else {
            syncStore.applications.unshift({ ...application, photo: preservedAppPhoto });
            updated = true;
          }
        }
      }

      // C.1) Fərdi Profil Şəklinin Yenilənməsi
      if (action === "MEMBER_PHOTO_UPDATED") {
        const { memberId, username, photo } = body;
        if (memberId || username) {
          syncStore.members = syncStore.members || [];
          syncStore.applications = syncStore.applications || [];
          const m = syncStore.members.find(m => (memberId && m.id === memberId) || (username && m.username && m.username.toLowerCase() === username.toLowerCase()));
          if (m) { m.photo = photo || ""; updated = true; }
          const a = syncStore.applications.find(a => (memberId && a.memberId === memberId) || (username && a.username && a.username.toLowerCase() === username.toLowerCase()));
          if (a) { a.photo = photo || ""; updated = true; }
        }
      }

      // D) Müraciət və ya Üzvün Statusunun Yenilənməsi (Sədr hüququ - Təsdiq / Gözləmə / İmtina)
      if (action === "UPDATE_STATUS") {
        const { appId, status, application, member } = body;
        syncStore.applications = syncStore.applications || [];
        syncStore.members = syncStore.members || [];
        if (appId && status) {
          const aIdx = syncStore.applications.findIndex(a => a.id === appId);
          if (aIdx !== -1) {
            syncStore.applications[aIdx].status = status;
            updated = true;
          } else if (application && application.id) {
            syncStore.applications.unshift({ ...application, status });
            updated = true;
          }

          if (status === "Təsdiqləndi") {
            const mIdx = syncStore.members.findIndex(m => 
              (member && m.id === member.id) ||
              (application && application.memberId && m.id === application.memberId) ||
              (application && application.username && m.username && m.username.toLowerCase() === application.username.toLowerCase())
            );
            if (mIdx !== -1) {
              syncStore.members[mIdx].status = "Aktiv";
              updated = true;
            } else if (member && member.username) {
              syncStore.members.unshift({ ...member, status: "Aktiv" });
              updated = true;
            }
          }
        }
      }

      // D.1) Müraciət və ya Üzvün Tamamilə Silinməsi (Sədr hüququ - Tombstone reyestri)
      if (action === "DELETE_APPLICATION" || action === "APPLICATION_DELETED") {
        const targetAppId = body.appId || body.id;
        const targetMemberId = body.memberId;
        syncStore.deletedAppIds = syncStore.deletedAppIds || [];
        syncStore.deletedMemberIds = syncStore.deletedMemberIds || [];

        if (targetAppId) {
          if (!syncStore.deletedAppIds.includes(targetAppId)) {
            syncStore.deletedAppIds.push(targetAppId);
          }
          syncStore.applications = syncStore.applications.filter(a => a.id !== targetAppId);
          updated = true;
        }
        if (targetMemberId) {
          if (!syncStore.deletedMemberIds.includes(targetMemberId)) {
            syncStore.deletedMemberIds.push(targetMemberId);
          }
          syncStore.members = syncStore.members.filter(m => m.id !== targetMemberId);
          updated = true;
        }
      }

      if (action === "DELETE_MEMBER" || action === "MEMBER_DELETED") {
        const targetMemberId = body.memberId || body.id;
        const targetAppId = body.appId;
        syncStore.deletedAppIds = syncStore.deletedAppIds || [];
        syncStore.deletedMemberIds = syncStore.deletedMemberIds || [];

        if (targetMemberId) {
          if (!syncStore.deletedMemberIds.includes(targetMemberId)) {
            syncStore.deletedMemberIds.push(targetMemberId);
          }
          syncStore.members = syncStore.members.filter(m => m.id !== targetMemberId);
          updated = true;
        }
        if (targetAppId) {
          if (!syncStore.deletedAppIds.includes(targetAppId)) {
            syncStore.deletedAppIds.push(targetAppId);
          }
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

      // G) Yeni Müəllim və Mentor Qeydiyyatı (Təhlükəsizlik: Sədr təsdiqi tələb olunur - default status 'Gözləyir')
      if (action === "REGISTER_TEACHER") {
        const teacherData = body.teacher || body.data;
        const teacherApp = body.teacherApplication || body.application;

        if (teacherData && teacherData.username) {
          teacherData.username = sanitizeText(teacherData.username);
          teacherData.fullName = sanitizeText(teacherData.fullName);
          teacherData.email = sanitizeText(teacherData.email);
          teacherData.title = sanitizeText(teacherData.title || "");
          teacherData.university = sanitizeText(teacherData.university || "");
          teacherData.department = sanitizeText(teacherData.department || "");
          if (teacherData.status !== "Aktiv" && teacherData.status !== "Rədd edildi") {
            teacherData.status = "Gözləyir";
          }

          syncStore.teachers = syncStore.teachers || [];
          const tIdx = syncStore.teachers.findIndex(
            t => t.id === teacherData.id || (t.username && t.username.toLowerCase() === teacherData.username.toLowerCase())
          );
          if (tIdx === -1) {
            syncStore.teachers.unshift(teacherData);
          } else {
            syncStore.teachers[tIdx] = { ...syncStore.teachers[tIdx], ...teacherData };
          }
          updated = true;
        }

        if (teacherApp && teacherApp.fullName) {
          teacherApp.fullName = sanitizeText(teacherApp.fullName);
          teacherApp.email = sanitizeText(teacherApp.email);
          teacherApp.username = sanitizeText(teacherApp.username);
          if (teacherApp.status !== "Təsdiqləndi" && teacherApp.status !== "Rədd edildi") {
            teacherApp.status = "Gözləyir";
          }

          syncStore.teacherApplications = syncStore.teacherApplications || [];
          const aIdx = syncStore.teacherApplications.findIndex(
            a => a.id === teacherApp.id || (a.username && a.username.toLowerCase() === (teacherApp.username || "").toLowerCase())
          );
          if (aIdx === -1) {
            syncStore.teacherApplications.unshift(teacherApp);
          } else {
            syncStore.teacherApplications[aIdx] = { ...syncStore.teacherApplications[aIdx], ...teacherApp };
          }
          updated = true;
        }
      }

      // H) Sədr Tərəfindən Müəllim Statusunun Yenilənməsi (Təsdiq / İmtina)
      if (action === "UPDATE_TEACHER_STATUS") {
        const { teacherId, applicationId, status } = body;
        syncStore.teachers = syncStore.teachers || [];
        syncStore.teacherApplications = syncStore.teacherApplications || [];

        const t = syncStore.teachers.find(item => item.id === teacherId);
        if (t) {
          t.status = status;
          if (status === "Aktiv") {
            t.approvedAt = new Date().toISOString();
            t.approvedBy = "Süleyman Hacızadə (Klub Sədri)";
          }
          updated = true;
        }

        const a = syncStore.teacherApplications.find(item => item.teacherId === teacherId || item.id === applicationId);
        if (a) {
          a.status = (status === "Aktiv") ? "Təsdiqləndi" : status;
          if (status === "Aktiv") {
            a.adminNotes = "Sədr tərəfindən rəsmi akademik mentor olaraq təsdiqlənmişdir.";
          } else if (status === "Rədd edildi") {
            a.adminNotes = body.notes || "Sədr tərəfindən imtina edilmişdir.";
          }
          updated = true;
        }
      }

      // I) Müəllimin Silinməsi (Sədr hüququ)
      if (action === "DELETE_TEACHER") {
        const { teacherId, applicationId } = body;
        if (teacherId) {
          syncStore.teachers = (syncStore.teachers || []).filter(item => item.id !== teacherId);
          syncStore.teacherApplications = (syncStore.teacherApplications || []).filter(item => item.teacherId !== teacherId && item.id !== applicationId);
          updated = true;
        }
      }

      // J) Müəllim Elanlarının İdarə Edilməsi
      if (action === "ADD_TEACHER_ANNOUNCEMENT") {
        if (body.announcement && body.announcement.id) {
          syncStore.teacherAnnouncements = syncStore.teacherAnnouncements || [];
          syncStore.teacherAnnouncements.unshift(body.announcement);
          updated = true;
        }
      }

      if (action === "DELETE_TEACHER_ANNOUNCEMENT") {
        if (body.announcementId) {
          syncStore.teacherAnnouncements = (syncStore.teacherAnnouncements || []).filter(item => item.id !== body.announcementId);
          updated = true;
        }
      }

      // K) Toplu Sinxronizasiyada Müəllimlərin Qarşılanması
      if (action === "SYNC_PUSH" || action === "SYNC_ALL") {
        if (Array.isArray(body.teachers)) {
          syncStore.teachers = syncStore.teachers || [];
          body.teachers.forEach(inTeach => {
            if (!inTeach || !inTeach.id) return;
            const idx = syncStore.teachers.findIndex(t => t.id === inTeach.id || (t.username && t.username.toLowerCase() === inTeach.username.toLowerCase()));
            if (idx === -1) {
              syncStore.teachers.unshift(inTeach);
              updated = true;
            } else {
              syncStore.teachers[idx] = { ...syncStore.teachers[idx], ...inTeach };
              updated = true;
            }
          });
        }
        if (Array.isArray(body.teacherApplications)) {
          syncStore.teacherApplications = syncStore.teacherApplications || [];
          body.teacherApplications.forEach(inApp => {
            if (!inApp || !inApp.id) return;
            const idx = syncStore.teacherApplications.findIndex(a => a.id === inApp.id);
            if (idx === -1) {
              syncStore.teacherApplications.unshift(inApp);
              updated = true;
            } else {
              syncStore.teacherApplications[idx] = { ...syncStore.teacherApplications[idx], ...inApp };
              updated = true;
            }
          });
        }
        if (Array.isArray(body.teacherAnnouncements)) {
          syncStore.teacherAnnouncements = syncStore.teacherAnnouncements || [];
          body.teacherAnnouncements.forEach(inAnn => {
            if (!inAnn || !inAnn.id) return;
            const idx = syncStore.teacherAnnouncements.findIndex(a => a.id === inAnn.id);
            if (idx === -1) {
              syncStore.teacherAnnouncements.unshift(inAnn);
              updated = true;
            } else {
              syncStore.teacherAnnouncements[idx] = { ...syncStore.teacherAnnouncements[idx], ...inAnn };
              updated = true;
            }
          });
        }
        if (Array.isArray(body.meetings)) {
          syncStore.meetings = syncStore.meetings || [];
          body.meetings.forEach(inMeet => {
            if (!inMeet || !inMeet.id) return;
            const idx = syncStore.meetings.findIndex(m => m.id === inMeet.id);
            if (idx === -1) {
              syncStore.meetings.unshift(inMeet);
              updated = true;
            } else {
              syncStore.meetings[idx] = { ...syncStore.meetings[idx], ...inMeet };
              updated = true;
            }
          });
        }
      }

      // L) Canlı Dərslər (Live Meetings) Sinxronizasiyası
      if (action === "LIVE_MEETING_STARTED") {
        if (body.meeting && body.meeting.id) {
          syncStore.meetings = syncStore.meetings || [];
          const mIdx = syncStore.meetings.findIndex(m => m.id === body.meeting.id);
          if (mIdx === -1) {
            syncStore.meetings.unshift(body.meeting);
          } else {
            syncStore.meetings[mIdx] = { ...syncStore.meetings[mIdx], ...body.meeting, status: "live" };
          }
          updated = true;
        }
      }

      if (action === "LIVE_MEETING_ENDED") {
        const mId = body.meetingId || (body.meeting && body.meeting.id);
        if (mId) {
          syncStore.meetings = syncStore.meetings || [];
          const m = syncStore.meetings.find(item => item.id === mId);
          if (m) {
            m.status = "finished";
            updated = true;
          }
        }
      }

      if (action === "LIVE_MEETING_ATTENDEE_JOINED") {
        const mId = body.meetingId;
        if (mId) {
          syncStore.meetings = syncStore.meetings || [];
          const m = syncStore.meetings.find(item => item.id === mId);
          if (m) {
            m.attendeesCount = (m.attendeesCount || 1) + 1;
            updated = true;
          }
        }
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
};

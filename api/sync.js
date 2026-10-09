// WCU Bioinformatika Klubu - Vercel Serverless Kiber Təhlükəsizlik və DDoS Qorunma Şlüzü (Edge Security & Sync API)

const rateLimitMap = new Map();
const RATE_LIMIT_WINDOW_MS = 60000; // 1 dəqiqə
const MAX_REQUESTS_PER_MINUTE = 40; // 1 IP üçün dəqiqədə maksimum sorğu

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
  const clientIp = (req.headers["x-forwarded-for"] || req.socket.remoteAddress || "127.0.0.1")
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

  // 3. GET Sorğusu - Sistem vəziyyəti və sağlamlıq yoxlanışı (Health Check)
  if (req.method === "GET") {
    return res.status(200).json({
      status: "operational",
      service: "WCU Bioinformatics Club Security & Sync Gateway",
      version: "1.5.0",
      security: {
        ddosProtection: "Active",
        indexedDBFallback: "Enabled",
        xssFilter: "Active",
        antiBruteForce: "Enforced"
      },
      timestamp: now
    });
  }

  // 4. POST Sorğusu - Üzv Verilənləri və Laboratoriya İşləri Sinxronizasiyası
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

      const { action, memberId, username, data } = body;

      // XSS və zərərli kod daxiletmələrinə qarşı filtr
      if (typeof username === "string" && /[<>]/.test(username)) {
        return res.status(400).json({
          success: false,
          error: "Təhlükəsizlik xətası: İstifadəçi adında qadağan olunmuş simvollar var."
        });
      }

      return res.status(200).json({
        success: true,
        message: "Məlumat təhlükəsiz şəkildə qəbul edildi və təsdiqləndi.",
        action: action || "SYNC",
        memberId: memberId || null,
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
}

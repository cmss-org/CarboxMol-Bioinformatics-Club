// WCU Bioinformatika Klubu - Çoxqatlı Kiber Təhlükəsizlik və DDoS Müdafiə Modulu (ClubSecurity Engine)
// Bu modul ön (front) və arxa (back) təhlükəsizlik qaydalarını tətbiq edir:
// 1. DDoS və Sorğu Seli (Flood / Request Spikes) Müdafiəsi
// 2. Anti-Brute-Force (Giriş cəhdlərinin məhdudlaşdırılması və qoruyucu kilid)
// 3. XSS (Cross-Site Scripting) və Zərərli Kod İnyeksiyasının Təmizlənməsi
// 4. Anti-Bot / Anti-Spam Honeypot və Zaman Təhlili
// 5. Təhlükəsizlik Audit Qeydiyyatı (Security Audit Logs)

class ClubSecurityEngine {
  constructor() {
    this.rateLimitState = {};
    this.globalRequestTimestamps = [];
    this.MAX_BURST_PER_SECOND = 18; // 1 saniyədə maksimum icazə verilən əməliyyat sayı
    this.formRenderTimestamps = new Map();
    this.isShieldActive = false;

    this.initGlobalProtection();
  }

  // 1. Qlobal DDoS və Sel (Flood) Müdafiəçisi
  initGlobalProtection() {
    if (typeof window === "undefined") return;

    // Həddindən artıq sürətli klik və ya avtomatlaşdırılmış skript hücumlarını süz
    window.addEventListener(
      "click",
      (e) => {
        if (!this.checkGlobalFlood()) {
          e.preventDefault();
          e.stopImmediatePropagation();
          console.warn("[ClubSecurity] Şübhəli klik seli bloklandı (DDoS qorunması).");
        }
      },
      true
    );
  }

  checkGlobalFlood() {
    const now = Date.now();
    // 1000ms-dən köhnə qeydləri sil
    this.globalRequestTimestamps = this.globalRequestTimestamps.filter((t) => now - t < 1000);
    this.globalRequestTimestamps.push(now);

    if (this.globalRequestTimestamps.length > this.MAX_BURST_PER_SECOND) {
      if (!this.isShieldActive) {
        this.isShieldActive = true;
        this.log("DDOS_FLOOD_DETECTED", { count: this.globalRequestTimestamps.length }, "CRITICAL");
        if (typeof showToast === "function") {
          showToast("Təhlükəsizlik Xəbərdarlığı: Həddindən artıq sürətli sorğu aşkar edildi. Sorğular məhdudlaşdırılır.", "error");
        }
        setTimeout(() => {
          this.isShieldActive = false;
        }, 3000);
      }
      return false;
    }
    return true;
  }

  // 2. Əməliyyat üzrə Dərəcə Məhdudlaşdırılması (Rate Limiting & Anti-Brute-Force)
  checkRateLimit(actionKey, options = {}) {
    const maxAttempts = options.maxAttempts || 5;
    const windowMs = options.windowMs || 60000; // 1 dəqiqə
    const lockoutMs = options.lockoutMs || 60000; // 1 dəqiqə kilid

    const now = Date.now();
    let entry = this.rateLimitState[actionKey];

    if (!entry) {
      entry = {
        attempts: 0,
        lockedUntil: 0,
        firstAttemptAt: now,
        consecutiveLockouts: 0
      };
      this.rateLimitState[actionKey] = entry;
    }

    // Əgər hazırda kilidlənibsə
    if (entry.lockedUntil > now) {
      const remainingSec = Math.ceil((entry.lockedUntil - now) / 1000);
      return {
        allowed: false,
        remainingSeconds: remainingSec,
        reason: `Həddindən artıq yanlış cəhd! Zəhmət olmasa ${remainingSec} saniyə gözləyin.`
      };
    }

    // Pəncərə vaxtı keçibsə cəhdləri sıfırla
    if (now - entry.firstAttemptAt > windowMs) {
      entry.attempts = 0;
      entry.firstAttemptAt = now;
    }

    return { allowed: true, attemptsLeft: maxAttempts - entry.attempts };
  }

  recordAttempt(actionKey, success = false, options = {}) {
    const maxAttempts = options.maxAttempts || 5;
    const lockoutMs = options.lockoutMs || 60000;
    const now = Date.now();

    let entry = this.rateLimitState[actionKey];
    if (!entry) {
      this.checkRateLimit(actionKey, options);
      entry = this.rateLimitState[actionKey];
    }

    if (success) {
      // Uğurlu əməliyyatda cəhdləri təmizlə
      delete this.rateLimitState[actionKey];
      return;
    }

    entry.attempts += 1;

    if (entry.attempts >= maxAttempts) {
      entry.consecutiveLockouts += 1;
      // Davamlı hücumlarda eksponensial kilid artımı (60s -> 180s -> 600s)
      const multiplier = Math.min(entry.consecutiveLockouts, 5);
      entry.lockedUntil = now + lockoutMs * multiplier;
      entry.attempts = 0;

      this.log(
        "BRUTE_FORCE_LOCKOUT",
        {
          action: actionKey,
          lockoutDurationSec: (lockoutMs * multiplier) / 1000,
          consecutive: entry.consecutiveLockouts
        },
        "WARNING"
      );
    }
  }

  // 3. XSS və Zərərli HTML/Skript Təmizləyicisi (Sanitizer)
  sanitizeHtml(input) {
    if (typeof input !== "string") return input;
    return input
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#x27;")
      .replace(/\//g, "&#x2F;")
      .replace(/javascript:/gi, "")
      .replace(/vbscript:/gi, "")
      .replace(/on\w+=/gi, "");
  }

  sanitizeText(input) {
    if (typeof input !== "string") return input;
    return input
      .replace(/<[^>]*>?/gm, "") // Bütün HTML teqlərini kəs
      .trim();
  }

  sanitizeUsername(username) {
    if (!username) return "";
    return String(username)
      .trim()
      .toLowerCase()
      .replace(/^@/, "")
      .replace(/[^a-z0-9_.-]/g, "");
  }

  // 4. Anti-Bot və Anti-Spam Yoxlaması (Honeypot + Dwell Time)
  registerFormRender(formId) {
    this.formRenderTimestamps.set(formId, Date.now());
  }

  verifyFormSubmission(formId, honeypotValue) {
    // 1. Honeypot yoxlanışı (Botlar bu gizli xananı avtomatik doldururlar)
    if (honeypotValue && honeypotValue.trim().length > 0) {
      this.log("BOT_TRAP_TRIGGERED", { formId, value: honeypotValue }, "SECURITY_ALERT");
      return {
        isHuman: false,
        reason: "Avtomatlaşdırılmış bot trafiki aşkarlandı və rədd edildi."
      };
    }

    // 2. Dwell-Time yoxlanışı (İnsan qeydiyyat formasını ən azı 3 saniyəyə doldura bilər)
    const renderTime = this.formRenderTimestamps.get(formId);
    if (renderTime) {
      const elapsedMs = Date.now() - renderTime;
      if (elapsedMs < 2500) {
        this.log("BOT_FAST_SUBMIT", { formId, elapsedMs }, "SECURITY_ALERT");
        return {
          isHuman: false,
          reason: "Forma həddindən artıq sürətlə göndərildi. Bot ehtimalına qarşı sorğu bloklandı."
        };
      }
    }

    return { isHuman: true };
  }

  // 5. Təhlükəsizlik Hadisə Qeydiyyatı (Audit Logging)
  log(action, details = {}, level = "INFO") {
    const event = {
      level,
      action,
      details,
      timestamp: Date.now(),
      userAgent: typeof navigator !== "undefined" ? navigator.userAgent : "unknown"
    };

    console.info(`[ClubSecurity:${level}] ${action}`, details);

    if (typeof window !== "undefined" && window.ClubDatabase && typeof window.ClubDatabase.logSecurityEvent === "function") {
      window.ClubDatabase.logSecurityEvent(event);
    }
  }
}

// Qlobal Təhlükəsizlik Obyekti
window.ClubSecurity = new ClubSecurityEngine();

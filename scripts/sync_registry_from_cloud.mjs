#!/usr/bin/env node
/**
 * CarboxMol Bioinformatika Klubu — Avtomatik Daimi Reyestr Sinxronizasiya Skripti
 *
 * ntfy.sh canlı bulud kanalındakı bütün yeni hadisələri (təsdiqlər, yeni müraciətlər,
 * profil/şifrə/şəkil dəyişiklikləri, müəllim redaktələri) oxuyur və
 * `data/members_registry.json` faylına DAİMİ olaraq yazır.
 *
 * QAYDA:
 *  - Yeni qeydiyyatlar (`REGISTER_STUDENT`) HEÇ VAXT avtomatik təsdiqlənmir;
 *    `pendingApplications` siyahısında `"Gözləyir"` statusunda daimi saxlanılır.
 *  - Yalnız Sədrin `"Təsdiqləndi"` (`UPDATE_STATUS`) qərarı olan şəxslər
 *    `members` (`"Aktiv"`) və `applications` (`"Təsdiqləndi"`) reyestrinə əbədi əlavə edilir.
 */

import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const REGISTRY_PATH = path.join(ROOT, "data", "members_registry.json");
const NTFY_URL = "https://ntfy.sh/carboxmol_bioinfo_cloud_sync_v3_secure/json?poll=1&since=all";

const KNOWN_REAL_TEACHERS = new Set(["sefanyamuellim", "fidan_m", "hasanovasusan", "leyla_25"]);
const STUDENT_USER_GUARD = new Set([
  "fatimapirieva", "fatimapiriyeva", "xaqan", "nuhov", "anar_aliyev", "gunay",
  "elmir_m", "kenan_bio", "fatimirzz", "nuray", "nigar",
  "ayla_hüseynova", "ayla_huseynova", "solo", "bakhshaliyevsky"
]);
const STUDENT_EMAIL_GUARD = new Set([
  "fatimapirieva700@gmail.com", "fatima.babayeva2026@khazar.org", "xaqan.aliyev@wcu.edu.az",
  "nicatnuhov389@gmail.com", "ms.ayla2004@gmail.com",
  "sadaf.suleyman2025@khazar.org", "shamsabakhshaliyeva@gmail.com"
]);

function normUser(u) {
  return String(u || "").toLowerCase().replace(/^@/, "").trim();
}

function normEmail(e) {
  return String(e || "").toLowerCase().trim();
}

function isMisclassifiedStudent(item) {
  if (!item) return false;
  const u = normUser(item.username);
  const em = normEmail(item.email);
  const fn = String(item.fullName || "").toLowerCase();
  if (KNOWN_REAL_TEACHERS.has(u)) return false;
  if (STUDENT_USER_GUARD.has(u) || STUDENT_EMAIL_GUARD.has(em)) return true;
  if (fn.includes("ayla hüseynova") || fn.includes("ayla huseynova")) return true;
  const majorStr = `${item.major || ""} ${item.department || ""} ${item.academicDegree || ""}`.toLowerCase();
  return majorStr.includes("müəllimliyi") || majorStr.includes("muellimliyi");
}

function isMockRecord(rec) {
  if (!rec) return true;
  const id = String(rec.id || "").toLowerCase();
  return id === "dummy" || id === "prototype-dummy";
}

function isRemovedFormerMember(item) {
  if (!item) return false;
  if (typeof item === "string") {
    const s = item.toLowerCase().replace(/^@/, "").trim();
    return s === "mirzzadbagdagul" || s === "mem-fs-mirzzadbagdagul" || s === "app-fs-mirzzadbagdagul" || s === "bagdagul.mirzzad@235bioing" || s.includes("bağdagül") || s.includes("bagdagul") || s.includes("baghdagul");
  }
  const id = String(item.id || "").toLowerCase().trim();
  const memId = String(item.memberId || "").toLowerCase().trim();
  const u = normUser(item.username || item.actorUsername);
  const em = normEmail(item.email);
  const fn = String(item.fullName || item.name || item.actorName || "").toLowerCase();
  const phoneDigits = String(item.phone || "").replace(/\D/g, "");
  if (id === "mem-fs-mirzzadbagdagul" || id === "app-fs-mirzzadbagdagul" || memId === "mem-fs-mirzzadbagdagul") return true;
  if (u === "mirzzadbagdagul" || u === "bagdagul" || u === "baghdagul") return true;
  if (em === "bagdagul.mirzzad@235bioing") return true;
  if (phoneDigits.endsWith("514431115")) return true;
  if (fn.includes("bağdagül") || fn.includes("bagdagul") || fn.includes("baghdagul")) return true;
  return false;
}

function setOutput(key, val) {
  if (process.env.GITHUB_OUTPUT) {
    fs.appendFileSync(process.env.GITHUB_OUTPUT, `${key}=${val}\n`);
  }
}

async function fetchWithRetry(url, retries = 3) {
  let lastErr;
  for (let i = 0; i < retries; i++) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 15000);
      const res = await fetch(url, {
        cache: "no-store",
        signal: controller.signal,
        headers: { "User-Agent": "CarboxMol-Registry-Sync/2.1" }
      });
      clearTimeout(timer);
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return await res.text();
    } catch (err) {
      lastErr = err;
      await new Promise((r) => setTimeout(r, 1200 * (i + 1)));
    }
  }
  throw lastErr;
}

function appendChangeLog(reg, entry) {
  reg.profileChangeLog = Array.isArray(reg.profileChangeLog) ? reg.profileChangeLog : [];
  const eid = entry.eventId || entry.id || `evt-${entry.timestamp || Date.now()}-${normUser(entry.actorUsername)}`;
  if (reg.profileChangeLog.some((x) => x && x.id === eid)) return false;
  reg.profileChangeLog.unshift({
    id: eid,
    timestamp: entry.timestamp || Date.now(),
    actorRole: entry.actorRole || "member",
    actorName: entry.actorName || "İstifadəçi",
    actorUsername: normUser(entry.actorUsername),
    actionLabel: entry.actionLabel || "Profil məlumatlarını yenilədi",
    changedFields: Array.isArray(entry.changedFields) ? entry.changedFields : []
  });
  if (reg.profileChangeLog.length > 100) {
    reg.profileChangeLog = reg.profileChangeLog.slice(0, 100);
  }
  return true;
}

function findIndexByIdentity(list, id, memberId, username, email) {
  const u = normUser(username);
  const em = normEmail(email);
  return list.findIndex((item) => {
    if (!item) return false;
    const iu = normUser(item.username);
    const iem = normEmail(item.email);
    return (
      (id && item.id === id) ||
      (memberId && (item.id === memberId || item.memberId === memberId)) ||
      (u && iu && iu === u) ||
      ((!iu || !u || iu === u) && em && iem && iem === em)
    );
  });
}

function buildMemberFromApp(app, status = "Aktiv") {
  return {
    id: app.memberId || `mem-${Date.now()}`,
    fullName: app.fullName || "",
    username: app.username || (app.email ? app.email.split("@")[0] : "user"),
    email: app.email || "",
    phone: app.phone || "",
    password: app.password || "",
    role: "Klub Üzvü",
    university: app.university || app.faculty || "",
    faculty: app.faculty || "",
    major: app.major || "",
    course: app.course || "",
    joinDate: app.dateApplied || new Date().toISOString().slice(0, 10),
    registeredAt: app.dateApplied || new Date().toISOString().slice(0, 10),
    status,
    photo: app.photo || "",
    profileUrl: app.profileUrl || "",
    studyLang: app.studyLang || "Azərbaycan bölməsi",
    gpa: app.gpa || "",
    skills: app.researchTracks || app.tools || ["Python", "Bioinformatika"],
    tools: app.tools || [],
    bioTools: app.bioTools || [],
    motivation: app.motivation || "",
    yearGoal: app.yearGoal || "",
    customTasks: [],
    notes: [],
    lastProfileEditedAt: app.lastProfileEditedAt || ""
  };
}

function normalizeRegistry(reg) {
  reg.registryVersion = "2.1.0";
  reg.approvedBy = reg.approvedBy || "Süleyman Hacızadə (Klub Sədri)";
  reg.autoSyncEnabled = true;
  reg.members = Array.isArray(reg.members) ? reg.members : [];
  reg.applications = Array.isArray(reg.applications) ? reg.applications : [];
  reg.pendingApplications = Array.isArray(reg.pendingApplications) ? reg.pendingApplications : [];
  reg.rejectedAppIds = Array.isArray(reg.rejectedAppIds) ? reg.rejectedAppIds : [];
  reg.teachers = Array.isArray(reg.teachers) ? reg.teachers : [];
  reg.profileChangeLog = Array.isArray(reg.profileChangeLog) ? reg.profileChangeLog : [];
  reg.processedEventIds = Array.isArray(reg.processedEventIds) ? reg.processedEventIds : [];
  return reg;
}

function snapshotWithoutMeta(reg) {
  const copy = { ...reg };
  delete copy.lastUpdated;
  return JSON.stringify(copy);
}

async function main() {
  if (!fs.existsSync(REGISTRY_PATH)) {
    throw new Error(`Registry file not found: ${REGISTRY_PATH}`);
  }

  const reg = normalizeRegistry(JSON.parse(fs.readFileSync(REGISTRY_PATH, "utf8")));
  const beforeSnap = snapshotWithoutMeta(reg);
  const processedSet = new Set(reg.processedEventIds);

  let rawText = "";
  try {
    rawText = await fetchWithRetry(NTFY_URL);
  } catch (err) {
    console.warn(`[AutoSync] Could not reach ntfy.sh (${err.message}); keeping registry intact.`);
    setOutput("changed", "false");
    return;
  }

  const rawLines = rawText.trim().split("\n").filter(Boolean);
  console.log(`[AutoSync] Fetched ${rawLines.length} cloud event(s) from ntfy.sh.`);

  const events = [];
  for (const line of rawLines) {
    try {
      const item = JSON.parse(line);
      let payload = null;
      if (item && item.attachment && item.attachment.url) {
        try {
          const attTxt = await fetchWithRetry(item.attachment.url, 2);
          payload = JSON.parse(attTxt);
        } catch {}
      }
      if (!payload && item && item.message) {
        const m = item.message;
        payload = typeof m === "string" && m.trim().startsWith("{") ? JSON.parse(m) : (typeof m === "object" ? m : null);
      }
      if (payload && typeof payload === "object" && payload.action) {
        const dedupKey = payload.eventId || item.id || `${payload.action}:${payload.timestamp || item.time || ""}:${normUser(payload.username || payload.application?.username || payload.member?.username)}`;
        events.push({
          dedupKey,
          ts: Number(payload.timestamp || (item.time ? item.time * 1000 : 0)),
          payload
        });
      }
    } catch {}
  }

  // Replay strictly in chronological order
  events.sort((a, b) => a.ts - b.ts);

  let appliedCount = 0;

  for (const ev of events) {
    if (processedSet.has(ev.dedupKey)) continue;
    const p = ev.payload;
    if (isRemovedFormerMember(p) || isRemovedFormerMember(p.application) || isRemovedFormerMember(p.member) || isRemovedFormerMember(p.teacher)) {
      processedSet.add(ev.dedupKey);
      continue;
    }

    if (p.action === "REGISTER_STUDENT" || p.action === "REGISTER_MEMBER") {
      if (isMockRecord(p.application)) {
        processedSet.add(ev.dedupKey);
        continue;
      }
      const app = { ...p.application };
      if (isMisclassifiedStudent(app) || !app.regRoleType || app.regRoleType === "student") {
        app.isTeacher = false;
        app.regRoleType = "student";
        delete app.teacherId;
      }
      const u = normUser(app.username || p.username);
      const em = normEmail(app.email);
      const alreadyApproved = findIndexByIdentity(reg.applications, app.id, app.memberId, u, em) !== -1 ||
                              findIndexByIdentity(reg.members, app.memberId, app.memberId, u, em) !== -1;
      const alreadyRejected = reg.rejectedAppIds.includes(app.id) || (u && reg.rejectedAppIds.includes(u));
      if (!alreadyApproved && !alreadyRejected) {
        const pIdx = findIndexByIdentity(reg.pendingApplications, app.id, app.memberId, u, em);
        app.status = "Gözləyir";
        if (pIdx === -1) {
          reg.pendingApplications.unshift(app);
          appliedCount++;
        }
      }
      processedSet.add(ev.dedupKey);
    } else if (p.action === "UPDATE_STATUS" && p.status) {
      const incApp = p.application || null;
      const incMem = p.member || null;
      const u = normUser(p.username || incApp?.username || incMem?.username);
      const em = normEmail(p.email || incApp?.email || incMem?.email);
      const appId = p.appId || incApp?.id || "";
      const memId = incMem?.id || incApp?.memberId || "";
      const st = p.status;

      if (st === "Təsdiqləndi" || st === "Qəbul Edildi") {
        // Pull full metadata from pendingApplications if available
        const pendIdx = findIndexByIdentity(reg.pendingApplications, appId, memId, u, em);
        const pendRecord = pendIdx !== -1 ? reg.pendingApplications[pendIdx] : null;
        if (pendIdx !== -1) reg.pendingApplications.splice(pendIdx, 1);

        const mergedApp = {
          ...(pendRecord || {}),
          ...(incApp || {}),
          id: (pendRecord && pendRecord.id) || appId || `app-${Date.now()}`,
          memberId: (pendRecord && pendRecord.memberId) || memId || `mem-${Date.now()}`,
          isTeacher: false,
          regRoleType: "student",
          status: "Təsdiqləndi",
          approvedAt: (incApp && incApp.approvedAt) || new Date().toISOString().slice(0, 10),
          approvedBy: (incApp && incApp.approvedBy) || "Süleyman Hacızadə (Klub Sədri)"
        };

        const aIdx = findIndexByIdentity(reg.applications, mergedApp.id, mergedApp.memberId, u, em);
        if (aIdx !== -1) {
          const prevPhoto = reg.applications[aIdx].photo || "";
          reg.applications[aIdx] = {
            ...reg.applications[aIdx],
            ...mergedApp,
            id: reg.applications[aIdx].id,
            photo: mergedApp.photo || prevPhoto
          };
        } else if (mergedApp.username || mergedApp.email) {
          reg.applications.unshift(mergedApp);
        }

        const mIdx = findIndexByIdentity(reg.members, memId, mergedApp.memberId, u, em);
        const baseMem = incMem ? { ...buildMemberFromApp(mergedApp, "Aktiv"), ...incMem, status: "Aktiv" } : buildMemberFromApp(mergedApp, "Aktiv");
        if (mIdx !== -1) {
          const prevPhoto = reg.members[mIdx].photo || "";
          reg.members[mIdx] = {
            ...reg.members[mIdx],
            ...baseMem,
            id: reg.members[mIdx].id,
            role: isMisclassifiedStudent(baseMem) ? "Klub Üzvü" : (reg.members[mIdx].role || baseMem.role || "Klub Üzvü"),
            status: "Aktiv",
            photo: baseMem.photo || prevPhoto
          };
        } else if (baseMem.username || baseMem.email) {
          reg.members.unshift(baseMem);
        }

        reg.rejectedAppIds = reg.rejectedAppIds.filter((x) => x !== appId && x !== mergedApp.id && (!u || x !== u));
        appliedCount++;
      } else if (st === "Rədd edildi") {
        const aIdx = findIndexByIdentity(reg.applications, appId, memId, u, em);
        if (aIdx !== -1) reg.applications.splice(aIdx, 1);
        const mIdx = findIndexByIdentity(reg.members, memId, memId, u, em);
        if (mIdx !== -1) reg.members.splice(mIdx, 1);
        const pIdx = findIndexByIdentity(reg.pendingApplications, appId, memId, u, em);
        if (pIdx !== -1) reg.pendingApplications.splice(pIdx, 1);
        if (appId && !reg.rejectedAppIds.includes(appId)) reg.rejectedAppIds.push(appId);
        if (u && !reg.rejectedAppIds.includes(u)) reg.rejectedAppIds.push(u);
        appliedCount++;
      } else if (st === "Gözləyir") {
        const aIdx = findIndexByIdentity(reg.applications, appId, memId, u, em);
        const existingApp = aIdx !== -1 ? reg.applications.splice(aIdx, 1)[0] : null;
        const mIdx = findIndexByIdentity(reg.members, memId, memId, u, em);
        if (mIdx !== -1) reg.members.splice(mIdx, 1);
        const pendObj = { ...(existingApp || {}), ...(incApp || {}), status: "Gözləyir" };
        if (pendObj.username || pendObj.email) {
          const pIdx = findIndexByIdentity(reg.pendingApplications, pendObj.id, pendObj.memberId, u, em);
          if (pIdx === -1) reg.pendingApplications.unshift(pendObj);
          else reg.pendingApplications[pIdx] = { ...reg.pendingApplications[pIdx], ...pendObj, status: "Gözləyir" };
        }
        appliedCount++;
      }
      processedSet.add(ev.dedupKey);
    } else if (p.action === "UPDATE_MEMBER_DOSSIER" || p.action === "MEMBER_PROFILE_UPDATED") {
      const u = normUser(p.username || p.member?.username || p.application?.username);
      const em = normEmail(p.member?.email || p.application?.email);
      if (p.member) {
        const mIdx = findIndexByIdentity(reg.members, p.member.id, p.memberId, u, em);
        if (mIdx !== -1) {
          const prevPhoto = reg.members[mIdx].photo || "";
          reg.members[mIdx] = {
            ...reg.members[mIdx],
            ...p.member,
            id: reg.members[mIdx].id,
            photo: p.member.photo || prevPhoto
          };
          appliedCount++;
        }
      }
      if (p.application) {
        const aIdx = findIndexByIdentity(reg.applications, p.application.id, p.application.memberId, u, em);
        if (aIdx !== -1) {
          const prevPhoto = reg.applications[aIdx].photo || "";
          reg.applications[aIdx] = {
            ...reg.applications[aIdx],
            ...p.application,
            id: reg.applications[aIdx].id,
            photo: p.application.photo || prevPhoto
          };
          appliedCount++;
        }
      }
      if (p.actorRole === "member" || (Array.isArray(p.changedFields) && p.changedFields.length > 0)) {
        if (appendChangeLog(reg, {
          eventId: p.eventId || ev.dedupKey,
          timestamp: ev.ts || Date.now(),
          actorRole: "member",
          actorName: p.actorName || p.member?.fullName || p.application?.fullName || u,
          actorUsername: u,
          actionLabel: p.actionLabel || "Üzv profil məlumatlarını yenilədi",
          changedFields: p.changedFields || []
        })) appliedCount++;
      }
      processedSet.add(ev.dedupKey);
    } else if (p.action === "MEMBER_PASSWORD_CHANGED" && p.newPassword) {
      const u = normUser(p.username);
      const mIdx = findIndexByIdentity(reg.members, p.memberId, p.memberId, u, "");
      if (mIdx !== -1) { reg.members[mIdx].password = p.newPassword; appliedCount++; }
      const aIdx = findIndexByIdentity(reg.applications, "", p.memberId, u, "");
      if (aIdx !== -1) { reg.applications[aIdx].password = p.newPassword; appliedCount++; }
      appendChangeLog(reg, {
        eventId: p.eventId || ev.dedupKey,
        timestamp: ev.ts || Date.now(),
        actorRole: "member",
        actorName: p.actorName || (mIdx !== -1 ? reg.members[mIdx].fullName : u),
        actorUsername: u,
        actionLabel: "Giriş şifrəsini yenilədi",
        changedFields: ["Giriş şifrəsi"]
      });
      processedSet.add(ev.dedupKey);
    } else if (p.action === "MEMBER_PHOTO_UPDATED") {
      const u = normUser(p.username);
      const mIdx = findIndexByIdentity(reg.members, p.memberId, p.memberId, u, "");
      if (mIdx !== -1) { reg.members[mIdx].photo = p.photo || ""; appliedCount++; }
      const aIdx = findIndexByIdentity(reg.applications, "", p.memberId, u, "");
      if (aIdx !== -1) { reg.applications[aIdx].photo = p.photo || ""; appliedCount++; }
      appendChangeLog(reg, {
        eventId: p.eventId || ev.dedupKey,
        timestamp: ev.ts || Date.now(),
        actorRole: "member",
        actorName: p.actorName || (mIdx !== -1 ? reg.members[mIdx].fullName : u),
        actorUsername: u,
        actionLabel: p.photo ? "Profil şəklini yenilədi" : "Profil şəklini sildi",
        changedFields: ["Profil şəkli"]
      });
      processedSet.add(ev.dedupKey);
    } else if (p.action === "TEACHER_PROFILE_UPDATED" && p.teacher) {
      const ut = p.teacher;
      const u = normUser(ut.username || p.username);
      if (!isMisclassifiedStudent(ut)) {
        const tIdx = reg.teachers.findIndex((t) => t && (t.id === ut.id || (u && normUser(t.username) === u)));
        if (tIdx !== -1) {
          const prevPhoto = reg.teachers[tIdx].photo || "";
          reg.teachers[tIdx] = {
            ...reg.teachers[tIdx],
            ...ut,
            id: reg.teachers[tIdx].id,
            photo: ut.photo || prevPhoto
          };
          appliedCount++;
        }
        appendChangeLog(reg, {
          eventId: p.eventId || ev.dedupKey,
          timestamp: ev.ts || Date.now(),
          actorRole: "teacher",
          actorName: p.actorName || ut.fullName || u,
          actorUsername: u,
          actionLabel: p.actionLabel || "Müəllim öz profilini yenilədi",
          changedFields: p.changedFields || []
        });
      }
      processedSet.add(ev.dedupKey);
    } else if (p.action === "CUSTOM_TASK_ADDED" || p.action === "MEMBER_NOTE_ADDED") {
      if (appendChangeLog(reg, {
        eventId: p.eventId || ev.dedupKey,
        timestamp: ev.ts || Date.now(),
        actorRole: "member",
        actorName: p.actorName || p.username || "Üzv",
        actorUsername: p.actorUsername || p.username || "",
        actionLabel: p.actionLabel || (p.action === "CUSTOM_TASK_ADDED" ? "Yeni fərdi tapşırıq əlavə etdi" : "Yeni qeyd əlavə etdi"),
        changedFields: p.changedFields || []
      })) appliedCount++;
      processedSet.add(ev.dedupKey);
    }
  }

  // Final safety cleanup: zero misclassified students in teachers & zero removed former members anywhere
  reg.members = reg.members.filter((m) => m && !isRemovedFormerMember(m));
  reg.applications = reg.applications.filter((a) => a && !isRemovedFormerMember(a));
  reg.pendingApplications = reg.pendingApplications.filter((a) => a && !isRemovedFormerMember(a));
  reg.teachers = reg.teachers.filter((t) => t && !isMisclassifiedStudent(t) && !isRemovedFormerMember(t));
  reg.profileChangeLog = reg.profileChangeLog.filter((c) => c && !isRemovedFormerMember(c));
  reg.totalApprovedMembers = reg.members.length;
  reg.totalApplications = reg.applications.length;
  reg.totalPendingApplications = reg.pendingApplications.length;
  reg.totalTeachers = reg.teachers.length;
  reg.processedEventIds = Array.from(processedSet).slice(-500);

  const afterSnap = snapshotWithoutMeta(reg);
  if (afterSnap === beforeSnap) {
    console.log("[AutoSync] No registry changes detected.");
    setOutput("changed", "false");
    return;
  }

  reg.lastUpdated = new Date().toISOString();
  fs.writeFileSync(REGISTRY_PATH, JSON.stringify(reg, null, 2) + "\n", "utf8");
  console.log(`[AutoSync] Updated data/members_registry.json (${appliedCount} event(s) applied; totalApprovedMembers=${reg.totalApprovedMembers}, pending=${reg.totalPendingApplications}).`);
  setOutput("changed", "true");
}

main().catch((err) => {
  console.error("[AutoSync] Fatal error:", err);
  process.exit(1);
});

// WCU Bioinformatika Klubu - Klub Üzvləri Paneli Modulu (Members Hub)

const MembersPortal = {
  renderDiscussions() {
    const container = document.getElementById("memberDiscussionsContainer");
    if (!container) return;

    const data = getClubData();
    const discussions = data.discussions || [];

    if (discussions.length === 0) {
      container.innerHTML = `<div class="text-slate-400 text-sm py-4">Hələlik heç bir müzakirə yoxdur. İlk müzakirəni siz başlayın!</div>`;
      return;
    }

    container.innerHTML = discussions.map(d => `
      <div class="bg-slate-900/60 border border-slate-800 rounded-xl p-4 space-y-3 transition hover:border-slate-700">
        <div class="flex items-start justify-between">
          <div class="flex items-center gap-2.5">
            <span class="w-8 h-8 rounded-full bg-slate-800 flex items-center justify-center text-lg border border-slate-700">
              ${d.avatar || '🧬'}
            </span>
            <div>
              <div class="flex items-center gap-2">
                <span class="font-semibold text-white text-sm">${d.author}</span>
                <span class="text-[11px] px-2 py-0.5 rounded-full ${
                  d.role === 'Sədr' ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30' : 'bg-teal-500/20 text-teal-300 border border-teal-500/30'
                }">${d.role}</span>
              </div>
              <span class="text-[11px] text-slate-400">${d.date}</span>
            </div>
          </div>
        </div>

        <div>
          <h5 class="font-bold text-slate-100 text-sm mb-1">${d.title}</h5>
          <p class="text-slate-300 text-xs leading-relaxed">${d.content}</p>
        </div>

        ${d.replies && d.replies.length > 0 ? `
          <div class="pl-4 border-l-2 border-slate-800 space-y-2 pt-2">
            ${d.replies.map(r => `
              <div class="bg-slate-950/50 p-2.5 rounded-lg border border-slate-800/80 text-xs">
                <div class="flex items-center justify-between text-slate-400 text-[11px] mb-1">
                  <span class="font-medium text-teal-300">${r.author}</span>
                  <span>${r.date}</span>
                </div>
                <p class="text-slate-300">${r.text}</p>
              </div>
            `).join('')}
          </div>
        ` : ''}

        <div class="pt-2 flex items-center gap-2">
          <input type="text" id="replyInput_${d.id}" placeholder="Cavab yazın..." class="flex-1 bg-slate-950/80 border border-slate-800 rounded-lg px-3 py-1.5 text-xs text-white focus:outline-none focus:border-teal-500" />
          <button onclick="MembersPortal.addReply('${d.id}')" class="px-3 py-1.5 bg-teal-600/80 hover:bg-teal-500 text-white rounded-lg text-xs font-medium transition">
            Cavabla
          </button>
        </div>
      </div>
    `).join('');
  },

  addDiscussion(title, content) {
    if (!title.trim() || !content.trim()) {
      showToast("Zəhmət olmasa başlıq və mətn daxil edin.", "warning");
      return;
    }

    const data = getClubData();
    data.discussions = data.discussions || [];

    const currentUser = window.currentRole === "president" ? "Klub Sədri" : (window.currentMemberName || "Klub Üzvü");
    const currentRole = window.currentRole === "president" ? "Sədr" : "Üzv";
    const avatar = window.currentRole === "president" ? "👑" : "🧪";

    data.discussions.unshift({
      id: "disc-" + Date.now(),
      author: currentUser,
      role: currentRole,
      avatar: avatar,
      date: "İndi",
      title: title.trim(),
      content: content.trim(),
      replies: []
    });

    saveClubData(data);
    this.renderDiscussions();
    showToast("Müzakirə uğurla dərc olundu!", "success");
  },

  addReply(discId) {
    const input = document.getElementById("replyInput_" + discId);
    if (!input || !input.value.trim()) return;

    const data = getClubData();
    const disc = (data.discussions || []).find(d => d.id === discId);
    if (!disc) return;

    const currentUser = window.currentRole === "president" ? "Klub Sədri" : (window.currentMemberName || "Klub Üzvü");
    disc.replies = disc.replies || [];
    disc.replies.push({
      author: currentUser,
      date: "İndi",
      text: input.value.trim()
    });

    saveClubData(data);
    input.value = "";
    this.renderDiscussions();
    showToast("Cavabınız əlavə edildi!", "success");
  },

  renderProgressTracker() {
    const container = document.getElementById("memberChecklistContainer");
    if (!container) return;

    const items = [
      { id: "step1", label: "Klub Əsasnaməsi ilə tanışlıq", defaultChecked: true },
      { id: "step2", label: "Python və Biopython mühitinin quraşdırılması", defaultChecked: true },
      { id: "step3", label: "NCBI və UniProt bazalarından FASTA çəkilməsi", defaultChecked: true },
      { id: "step4", label: "PyMOL ilə 3D zülal vizuallaşdırma laboratoriyası", defaultChecked: false },
      { id: "step5", label: "Journal Club elmi məqalə təhlilində iştirak", defaultChecked: false },
      { id: "step6", label: "Daxili Bio-Data Hakatonuna qoşulmaq", defaultChecked: false }
    ];

    const savedProgress = JSON.parse(localStorage.getItem("wcu_member_progress") || "{}");

    container.innerHTML = items.map(item => {
      const isChecked = savedProgress[item.id] !== undefined ? savedProgress[item.id] : item.defaultChecked;
      return `
        <label class="flex items-center gap-3 p-2.5 rounded-lg bg-slate-900/60 border border-slate-800/80 hover:border-teal-500/40 cursor-pointer transition">
          <input type="checkbox" onchange="MembersPortal.toggleProgress('${item.id}', this.checked)" ${isChecked ? 'checked' : ''} class="w-4 h-4 rounded text-teal-600 focus:ring-teal-500 bg-slate-800 border-slate-700" />
          <span class="text-xs text-slate-200 ${isChecked ? 'line-through text-slate-400' : ''}">${item.label}</span>
        </label>
      `;
    }).join('');

    this.updateProgressBar();
  },

  toggleProgress(id, checked) {
    const savedProgress = JSON.parse(localStorage.getItem("wcu_member_progress") || "{}");
    savedProgress[id] = checked;
    localStorage.setItem("wcu_member_progress", JSON.stringify(savedProgress));
    this.renderProgressTracker();
  },

  updateProgressBar() {
    const savedProgress = JSON.parse(localStorage.getItem("wcu_member_progress") || "{}");
    const total = 6;
    let completed = 0;
    const defaults = { step1: true, step2: true, step3: true };
    for (let i = 1; i <= total; i++) {
      const key = "step" + i;
      const isDone = savedProgress[key] !== undefined ? savedProgress[key] : (defaults[key] || false);
      if (isDone) completed++;
    }

    const pct = Math.round((completed / total) * 100);
    const bar = document.getElementById("memberProgressBar");
    const text = document.getElementById("memberProgressPercent");
    if (bar) bar.style.width = pct + "%";
    if (text) text.innerText = `${completed}/${total} Tapşırıq (${pct}%)`;
  }
};

window.MembersPortal = MembersPortal;

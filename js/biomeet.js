// WCU Bioinformatika Klubu - BioMeet Studio & Live Lecture Room Engine
// Canlı Görüntülü, Səsli Dərs Zalı, Ekran Paylaşımı və Dərslərin Canlı Yazılması (Video/Audio Recorder)

const BIOMEET_ROOMS = [
  {
    id: "general-lecture",
    name: "Ümumi Elmi Mühazirə Zalı",
    code: "WCU_Bioinformatics_Club_General_Lecture",
    description: "Klubun həftəlik elmi mühazirələri, açılış dərsləri və ümumi tələbə görüşləri.",
    badge: "Əsas Zal",
    badgeColor: "bg-teal-500/20 text-teal-300 border-teal-500/30"
  },
  {
    id: "bioc-lab",
    name: "Bioconductor & Kodlaşdırma Laboratoriyası",
    code: "WCU_Bioinformatics_Club_Bioc_Lab",
    description: "R, Python, Bash, NGS və AlphaFold üzrə praktiki kompüter laboratoriyası və canlı kod paylaşımı.",
    badge: "Praktiki Kod",
    badgeColor: "bg-cyan-500/20 text-cyan-300 border-cyan-500/30"
  },
  {
    id: "guest-seminars",
    name: "Beynəlxalq Alimlər & Qonaq Seminarı",
    code: "WCU_Bioinformatics_Club_Guest_Seminars",
    description: "Dünya şöhrətli alimlər (Prof. Qərib Mürşüdov və s.) ilə onlayn elmi müzakirələr və ustad dərsləri.",
    badge: "Xüsusi Zal",
    badgeColor: "bg-indigo-500/20 text-indigo-300 border-indigo-500/30"
  },
  {
    id: "journal-club",
    name: "Journal Club & Elmi Debat Otağı",
    code: "WCU_Bioinformatics_Club_Journal_Club",
    description: "Nature, Cell, Science jurnallarındakı ən son bioinformatika məqalələrinin müzakirəsi.",
    badge: "Elmi Debat",
    badgeColor: "bg-purple-500/20 text-purple-300 border-purple-500/30"
  }
];

const BioMeetEngine = {
  currentRoom: BIOMEET_ROOMS[0],
  activeStream: null,
  screenStream: null,
  mediaRecorder: null,
  recordedChunks: [],
  isRecording: false,
  recordingType: "video", // "video" or "audio"
  recordingTimerInterval: null,
  recordingSeconds: 0,
  isVideoMuted: false,
  isAudioMuted: false,
  isScreenSharing: false,
  audioContext: null,
  analyser: null,
  animFrameId: null,

  init() {
    this.renderRoomsList();
    this.bindEvents();
  },

  renderRoomsList() {
    const container = document.getElementById("biomeetRoomsList");
    if (!container) return;

    container.innerHTML = BIOMEET_ROOMS.map(room => {
      const isSelected = room.id === this.currentRoom.id;
      return `
        <button onclick="BioMeetEngine.selectRoom('${room.id}')" class="w-full text-left p-3.5 rounded-2xl border transition flex flex-col gap-1.5 ${isSelected ? 'bg-teal-950/60 border-teal-500/60 text-white shadow-lg' : 'bg-slate-900/80 border-slate-800 hover:border-slate-700 text-slate-300'}">
          <div class="flex items-center justify-between gap-2">
            <span class="font-bold text-xs ${isSelected ? 'text-teal-300' : 'text-white'}">${room.name}</span>
            <span class="px-2 py-0.5 rounded text-[10px] font-bold border ${room.badgeColor}">${room.badge}</span>
          </div>
          <p class="text-[11px] text-slate-400 line-clamp-2 leading-relaxed">${room.description}</p>
        </button>
      `;
    }).join("");

    const activeRoomTitle = document.getElementById("activeRoomTitle");
    const activeRoomCode = document.getElementById("activeRoomCode");
    if (activeRoomTitle) activeRoomTitle.innerText = this.currentRoom.name;
    if (activeRoomCode) activeRoomCode.innerText = this.currentRoom.code;
  },

  selectRoom(roomId) {
    const r = BIOMEET_ROOMS.find(item => item.id === roomId);
    if (!r) return;
    this.currentRoom = r;
    this.renderRoomsList();
    showToast(`"${r.name}" seçildi!`, "info");
  },

  // 1. LOCAL WEBRTC CAMERA & AUDIO
  async startCamera() {
    try {
      if (this.activeStream) {
        this.stopCamera();
      }

      const stream = await navigator.mediaDevices.getUserMedia({
        video: { width: { ideal: 1280 }, height: { ideal: 720 } },
        audio: true
      });

      this.activeStream = stream;
      const videoEl = document.getElementById("biomeetVideoPreview");
      if (videoEl) {
        videoEl.srcObject = stream;
        videoEl.play();
      }

      this.updateStatusPill(true);
      this.initAudioVisualizer(stream);
      showToast("Kamera və mikrofon aktivləşdirildi!", "success");
    } catch (err) {
      console.warn("Media devices error:", err);
      showToast("Kamera və ya mikrofona icazə verilmədi.", "warning");
    }
  },

  stopCamera() {
    if (this.activeStream) {
      this.activeStream.getTracks().forEach(track => track.stop());
      this.activeStream = null;
    }
    if (this.screenStream) {
      this.screenStream.getTracks().forEach(track => track.stop());
      this.screenStream = null;
    }
    const videoEl = document.getElementById("biomeetVideoPreview");
    if (videoEl) videoEl.srcObject = null;

    if (this.animFrameId) cancelAnimationFrame(this.animFrameId);
    this.updateStatusPill(false);
  },

  toggleVideo() {
    if (!this.activeStream) {
      this.startCamera();
      return;
    }
    const videoTrack = this.activeStream.getVideoTracks()[0];
    if (videoTrack) {
      videoTrack.enabled = !videoTrack.enabled;
      this.isVideoMuted = !videoTrack.enabled;
      const btn = document.getElementById("btnToggleVideo");
      if (btn) {
        btn.classList.toggle("bg-rose-600", this.isVideoMuted);
        btn.classList.toggle("bg-slate-800", !this.isVideoMuted);
        btn.innerHTML = this.isVideoMuted ? '<i class="fa-solid fa-video-slash text-white"></i>' : '<i class="fa-solid fa-video text-teal-400"></i>';
      }
      showToast(this.isVideoMuted ? "Kamera söndürüldü" : "Kamera yandırıldı", "info");
    }
  },

  toggleAudio() {
    if (!this.activeStream) {
      this.startCamera();
      return;
    }
    const audioTrack = this.activeStream.getAudioTracks()[0];
    if (audioTrack) {
      audioTrack.enabled = !audioTrack.enabled;
      this.isAudioMuted = !audioTrack.enabled;
      const btn = document.getElementById("btnToggleAudio");
      if (btn) {
        btn.classList.toggle("bg-rose-600", this.isAudioMuted);
        btn.classList.toggle("bg-slate-800", !this.isAudioMuted);
        btn.innerHTML = this.isAudioMuted ? '<i class="fa-solid fa-microphone-slash text-white"></i>' : '<i class="fa-solid fa-microphone text-teal-400"></i>';
      }
      showToast(this.isAudioMuted ? "Mikrofon səssizləşdirildi" : "Mikrofon aktiv edildi", "info");
    }
  },

  async toggleScreenShare() {
    if (this.isScreenSharing) {
      // Revert to camera
      if (this.screenStream) {
        this.screenStream.getTracks().forEach(t => t.stop());
        this.screenStream = null;
      }
      this.isScreenSharing = false;
      this.startCamera();
      const btn = document.getElementById("btnToggleScreen");
      if (btn) btn.classList.remove("bg-cyan-600");
      showToast("Ekran paylaşımı dayandırıldı.", "info");
      return;
    }

    try {
      const screenStream = await navigator.mediaDevices.getDisplayMedia({
        video: { cursor: "always" },
        audio: true
      });

      this.screenStream = screenStream;
      this.isScreenSharing = true;

      const videoEl = document.getElementById("biomeetVideoPreview");
      if (videoEl) {
        videoEl.srcObject = screenStream;
        videoEl.play();
      }

      const btn = document.getElementById("btnToggleScreen");
      if (btn) btn.classList.add("bg-cyan-600");

      screenStream.getVideoTracks()[0].onended = () => {
        this.toggleScreenShare();
      };

      showToast("Ekran canlı paylaşıldı!", "success");
    } catch (err) {
      console.warn("Screen share error:", err);
      showToast("Ekran paylaşımı ləğv edildi.", "warning");
    }
  },

  // 2. LIVE LECTURE RECORDING ENGINE (MediaRecorder API)
  async startRecording(type = "video") {
    if (this.isRecording) return;

    if (!this.activeStream && !this.screenStream) {
      await this.startCamera();
      if (!this.activeStream) return;
    }

    this.recordingType = type;
    const streamToRecord = this.screenStream || this.activeStream;
    this.recordedChunks = [];

    try {
      let mimeType = "video/webm;codecs=vp8,opus";
      if (type === "audio") {
        mimeType = "audio/webm;codecs=opus";
      }

      if (!MediaRecorder.isTypeSupported(mimeType)) {
        mimeType = type === "audio" ? "audio/webm" : "video/webm";
      }

      const recorder = new MediaRecorder(streamToRecord, { mimeType });
      this.mediaRecorder = recorder;

      recorder.ondataavailable = (e) => {
        if (e.data && e.data.size > 0) {
          this.recordedChunks.push(e.data);
        }
      };

      recorder.onstop = () => {
        this.handleRecordingStopped();
      };

      recorder.start(1000); // chunk every second
      this.isRecording = true;
      this.startRecordingTimer();
      this.updateRecordingUI(true);
      showToast(type === "audio" ? "Səsli dərs yazılması başladı (REC)" : "Görüntülü dərs yazılması başladı (REC)", "success");
    } catch (err) {
      console.error("Recording error:", err);
      showToast("Yazma mühərriki işə düşmədi: " + err.message, "warning");
    }
  },

  stopRecording() {
    if (!this.isRecording || !this.mediaRecorder) return;
    this.mediaRecorder.stop();
    this.isRecording = false;
    this.stopRecordingTimer();
    this.updateRecordingUI(false);
  },

  startRecordingTimer() {
    this.recordingSeconds = 0;
    const timerEl = document.getElementById("recordingTimerBadge");
    if (timerEl) timerEl.innerText = "00:00:00";

    this.recordingTimerInterval = setInterval(() => {
      this.recordingSeconds++;
      const hrs = String(Math.floor(this.recordingSeconds / 3600)).padStart(2, "0");
      const mins = String(Math.floor((this.recordingSeconds % 3600) / 60)).padStart(2, "0");
      const secs = String(this.recordingSeconds % 60).padStart(2, "0");
      if (timerEl) timerEl.innerText = `${hrs}:${mins}:${secs}`;
    }, 1000);
  },

  stopRecordingTimer() {
    if (this.recordingTimerInterval) {
      clearInterval(this.recordingTimerInterval);
      this.recordingTimerInterval = null;
    }
  },

  handleRecordingStopped() {
    const isAudio = this.recordingType === "audio";
    const mimeType = isAudio ? "audio/webm" : "video/webm";
    const extension = isAudio ? "webm" : "webm";
    const blob = new Blob(this.recordedChunks, { type: mimeType });
    const url = URL.createObjectURL(blob);

    const downloadSection = document.getElementById("recordedDownloadSection");
    const downloadBtn = document.getElementById("btnDownloadRecording");
    const previewEl = document.getElementById("recordedPlaybackVideo");

    if (downloadSection) downloadSection.classList.remove("hidden");
    if (previewEl) {
      previewEl.src = url;
      previewEl.load();
    }

    if (downloadBtn) {
      const now = new Date();
      const dateStr = `${now.getFullYear()}_${String(now.getMonth() + 1).padStart(2, '0')}_${String(now.getDate()).padStart(2, '0')}`;
      const filename = `WCU_Bioinformatics_Club_${this.currentRoom.id}_${dateStr}.${extension}`;
      downloadBtn.href = url;
      downloadBtn.download = filename;
    }

    showToast("Dərs qeydi uğurla tamamlandı! Aşağıdan dinləyə və kompüterinizə yükləyə bilərsiniz.", "success");
  },

  updateRecordingUI(isRec) {
    const badge = document.getElementById("recIndicatorBadge");
    const startVideoBtn = document.getElementById("btnStartRecordVideo");
    const startAudioBtn = document.getElementById("btnStartRecordAudio");
    const stopBtn = document.getElementById("btnStopRecord");

    if (badge) badge.classList.toggle("hidden", !isRec);
    if (startVideoBtn) startVideoBtn.classList.toggle("hidden", isRec);
    if (startAudioBtn) startAudioBtn.classList.toggle("hidden", isRec);
    if (stopBtn) stopBtn.classList.toggle("hidden", !isRec);
  },

  updateStatusPill(isActive) {
    const pill = document.getElementById("biomeetStatusPill");
    if (pill) {
      pill.innerHTML = isActive 
        ? '<span class="w-2 h-2 rounded-full bg-emerald-400 animate-pulse"></span><span class="text-emerald-300">Kamera & Mikrofon Aktivdir</span>'
        : '<span class="w-2 h-2 rounded-full bg-slate-500"></span><span class="text-slate-400">Gözləmə Rejimi</span>';
    }
  },

  // 3. LIVE AUDIO WAVEFORM VISUALIZER
  initAudioVisualizer(stream) {
    try {
      const canvas = document.getElementById("biomeetAudioCanvas");
      if (!canvas) return;

      const audioTrack = stream.getAudioTracks()[0];
      if (!audioTrack) return;

      const AudioContext = window.AudioContext || window.webkitAudioContext;
      this.audioContext = new AudioContext();
      const source = this.audioContext.createMediaStreamSource(stream);
      this.analyser = this.audioContext.createAnalyser();
      this.analyser.fftSize = 64;
      source.connect(this.analyser);

      const bufferLength = this.analyser.frequencyBinCount;
      const dataArray = new Uint8Array(bufferLength);
      const ctx = canvas.getContext("2d");

      const draw = () => {
        this.animFrameId = requestAnimationFrame(draw);
        this.analyser.getByteFrequencyData(dataArray);

        ctx.clearRect(0, 0, canvas.width, canvas.height);
        const barWidth = (canvas.width / bufferLength) * 1.5;
        let x = 0;

        for (let i = 0; i < bufferLength; i++) {
          const barHeight = (dataArray[i] / 255) * canvas.height;
          ctx.fillStyle = `rgba(45, 212, 191, ${dataArray[i] / 255 + 0.2})`;
          ctx.fillRect(x, canvas.height - barHeight, barWidth, barHeight);
          x += barWidth + 2;
        }
      };

      draw();
    } catch (e) {
      console.warn("Audio visualizer error:", e);
    }
  },

  // 4. EMBEDDED JITSI GROUP MEETING ROOM
  launchGroupConference() {
    const iframeContainer = document.getElementById("jitsiConferenceContainer");
    const localStudioContainer = document.getElementById("localStudioContainer");
    const frame = document.getElementById("jitsiMeetingIframe");

    if (!iframeContainer || !frame) return;

    // Stop local camera to avoid hardware lock
    this.stopCamera();

    const roomCode = encodeURIComponent(this.currentRoom.code);
    frame.src = `https://meet.jit.si/${roomCode}#config.prejoinPageEnabled=false&config.disableDeepLinking=true&interfaceConfig.APP_NAME=WCU+Bioinformatics+Club`;

    if (localStudioContainer) localStudioContainer.classList.add("hidden");
    iframeContainer.classList.remove("hidden");

    showToast(`"${this.currentRoom.name}" qrup konfrans zalına qoşuldunuz!`, "success");
  },

  returnToLocalStudio() {
    const iframeContainer = document.getElementById("jitsiConferenceContainer");
    const localStudioContainer = document.getElementById("localStudioContainer");
    const frame = document.getElementById("jitsiMeetingIframe");

    if (frame) frame.src = "";
    if (iframeContainer) iframeContainer.classList.add("hidden");
    if (localStudioContainer) localStudioContainer.classList.remove("hidden");
  },

  copyRoomLink() {
    const url = `${window.location.origin}${window.location.pathname}#biomeet?room=${this.currentRoom.id}`;
    navigator.clipboard.writeText(url).then(() => {
      showToast("Dərs zalının dəvət linki kopyalandı!", "success");
    }).catch(() => {
      copyText(url, "Dərs Zalı Linki");
    });
  },

  bindEvents() {
    // Check if URL hash has room parameter
    const hash = window.location.hash;
    if (hash && hash.includes("room=")) {
      const match = hash.match(/room=([a-zA-Z0-9_-]+)/);
      if (match && match[1]) {
        this.selectRoom(match[1]);
      }
    }
  }
};

// Global Export
if (typeof window !== "undefined") {
  window.BioMeetEngine = BioMeetEngine;
  window.BIOMEET_ROOMS = BIOMEET_ROOMS;
}

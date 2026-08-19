(function () {
  "use strict";

  const idle = document.getElementById("wm-idle");
  const blackLayer = document.getElementById("wm-black-layer");
  const photoLayer = document.getElementById("wm-photo-layer");
  const photoImg = document.getElementById("wm-photo-img");
  const fullscreenBtn = document.getElementById("wm-fullscreen-btn");
  const micBtn = document.getElementById("wm-mic-btn");
  const settingsBtn = document.getElementById("wm-settings-btn");
  const fileInput = document.getElementById("wm-file-input");
  const statusEl = document.getElementById("wm-status");
  const manualPhotoBtn = document.getElementById("wm-manual-photo");
  const manualBlackBtn = document.getElementById("wm-manual-black");

  let recognition = null;
  let listening = false;

  const DEFAULT_PHOTO = "images/sketch.png";

  function setStatus(text, isError) {
    statusEl.textContent = text || "";
    statusEl.classList.toggle("wm-error", !!isError);
  }

  function loadPhoto() {
    chrome.storage.local.get(["customPhoto"], (res) => {
      photoImg.src = (res && res.customPhoto) ? res.customPhoto : DEFAULT_PHOTO;
    });
  }
  loadPhoto();

  function showBlack() {
    idle.classList.add("wm-hidden");
    photoLayer.classList.add("wm-hidden");
    blackLayer.classList.remove("wm-hidden");
    setStatus("Çalışma modu kapatıldı (siyah ekran).");
  }
  function showPhoto() {
    idle.classList.add("wm-hidden");
    blackLayer.classList.add("wm-hidden");
    photoLayer.classList.remove("wm-hidden");
    setStatus("Çalışma modu başlatıldı (fotoğraf gösteriliyor).");
  }

  // ---------- Tam ekran ----------
  function updateFullscreenBtnState() {
    fullscreenBtn.classList.toggle("wm-active", !!document.fullscreenElement);
  }
  document.addEventListener("fullscreenchange", updateFullscreenBtnState);

  fullscreenBtn.addEventListener("click", () => {
    if (!document.fullscreenElement) {
      document.documentElement.requestFullscreen()
        .then(() => setStatus("Tam ekran modu açık."))
        .catch((err) => setStatus("Tam ekran açılamadı: " + err.message, true));
    } else {
      document.exitFullscreen().catch(() => {});
    }
  });

  // ---------- Fotoğraf değiştirme ----------
  settingsBtn.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    const file = fileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      chrome.storage.local.set({ customPhoto: reader.result }, () => {
        loadPhoto();
        setStatus("Yeni fotoğraf kaydedildi.");
      });
    };
    reader.readAsDataURL(file);
  });

  // ---------- Manuel butonlar (ses tanıma olmadan test için) ----------
  manualPhotoBtn.addEventListener("click", showPhoto);
  manualBlackBtn.addEventListener("click", showBlack);

  // ---------- Sesli komut ----------
  function normalize(t) { return t.toLowerCase().trim(); }

  function handleTranscript(text) {
    const t = normalize(text);
    setStatus('Duyulan: "' + text + '"');
    if (t.includes("çalışma modunu kapat") || t.includes("calisma modunu kapat") || (t.includes("modu") && t.includes("kapat"))) {
      showBlack();
    } else if (t.includes("çalışma modunu başlat") || t.includes("calisma modunu baslat") || (t.includes("modu") && t.includes("başlat"))) {
      showPhoto();
    }
  }

  function createRecognition() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) {
      setStatus("Bu tarayıcı sesli komutu desteklemiyor.", true);
      return null;
    }
    const r = new SR();
    r.lang = "tr-TR";
    r.continuous = true;
    r.interimResults = false;

    r.onresult = (e) => {
      for (let i = e.resultIndex; i < e.results.length; i++) {
        handleTranscript(e.results[i][0].transcript);
      }
    };

    r.onerror = (e) => {
      if (e.error === "not-allowed" || e.error === "service-not-allowed") {
        setStatus("Mikrofon izni verilmedi. Tarayıcı izin istemini onaylayın.", true);
        listening = false;
        micBtn.classList.remove("wm-active");
      } else if (e.error === "no-speech") {
        // sessizlik, sorun değil - onend zaten yeniden başlatacak
      } else {
        setStatus("Ses tanıma hatası: " + e.error, true);
      }
    };

    r.onend = () => {
      if (listening) {
        try { r.start(); } catch (e) { /* zaten çalışıyor olabilir */ }
      }
    };

    r.onstart = () => {
      setStatus("Dinleniyor…");
    };

    return r;
  }

  function startListening() {
    if (!recognition) {
      recognition = createRecognition();
      if (!recognition) return;
    }
    listening = true;
    try { recognition.start(); } catch (e) { /* zaten başlamış olabilir */ }
    micBtn.classList.add("wm-active");
  }

  function stopListening() {
    listening = false;
    if (recognition) { try { recognition.stop(); } catch (e) {} }
    micBtn.classList.remove("wm-active");
    setStatus("Sesli komut kapatıldı.");
  }

  micBtn.addEventListener("click", () => {
    listening ? stopListening() : startListening();
  });

})();

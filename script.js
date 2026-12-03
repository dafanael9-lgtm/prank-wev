const startOverlay = document.getElementById('startOverlay');
const btnStart = document.getElementById('btnStart');
const statusText = document.getElementById('statusText');
const stopBtn = document.getElementById('stopBtn');
const suaraDesah = document.getElementById('suaraDesah');

// Fungsi Text-to-Speech (suara robot)
function speakWarning() {
  if ('speechSynthesis' in window) {
    const msg = new SpeechSynthesisUtterance("Peringatan. Handphone anda telah terkunci. Jangan coba coba membukanya, atau data anda akan dihapus.");
    msg.lang = 'id-ID';
    msg.rate = 0.8;
    msg.pitch = 0.5;
    window.speechSynthesis.speak(msg);
  }
}

// Fungsi Fullscreen
function requestFullscreen() {
  const el = document.documentElement;
  if (el.requestFullscreen) {
    el.requestFullscreen().catch(() => {});
  } else if (el.webkitRequestFullscreen) {
    el.webkitRequestFullscreen();
  }
}

// Aksi saat tombol mulai diklik
btnStart.addEventListener('click', () => {
  startOverlay.style.display = 'none';
  
  requestFullscreen();

  // MAININ SUARA DESAH DARI FILE MP3
  suaraDesah.play().catch(e => {
    console.log("Gagal mainin audio. Pastikan nama file MP3 di HTML sama dengan yang di folder.");
  });

  // Suara robot TTS
  setTimeout(speakWarning, 300);

  // Update status
  setTimeout(() => {
    statusText.textContent = "SISTEM TERKUNCI. JANGAN MATIKAN LAYAR.";
    statusText.style.color = "#ff003c";
  }, 2000);
});

// Cegah scroll
document.addEventListener('touchmove', (e) => {
  if (!e.target.classList.contains('secret-stop')) {
    e.preventDefault();
  }
}, { passive: false });

// Tombol rahasia (klik 5x di pojok kanan bawah untuk stop)
let clickCount = 0;
stopBtn.addEventListener('click', () => {
  clickCount++;
  if (clickCount >= 5) {
    // Matiin audionya
    suaraDesah.pause();
    suaraDesah.currentTime = 0;

    window.speechSynthesis.cancel();
    document.exitFullscreen().catch(() => {});
    document.body.innerHTML = "<h1 style='color:#fff; text-align:center; margin-top:40vh; font-family:sans-serif;'>Prank Selesai.</h1>";
  }
});
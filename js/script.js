// js/script.js (FINAL VERSION SESUAI STRUKTUR TERBARU)

// =======================
// SPLASH SCREEN FADE EFFECT
// =======================
window.addEventListener("load", () => {
  const splash = document.getElementById("splash");
  const splashText = document.querySelector(".splash-text");

  // Teks yang akan ditampilkan berurutan
  const texts = ["The Wedding of", "Tiara & Andri"];
  let currentIndex = 0;

  function showText() {
    splashText.textContent = texts[currentIndex];
    splashText.style.opacity = 1; // fade in

    // Setelah tampil 2 detik, fade out
    setTimeout(() => {
      splashText.style.opacity = 0; // fade out

      // Setelah fade out, lanjut ke teks berikutnya
      setTimeout(() => {
        currentIndex++;

        if (currentIndex < texts.length) {
          showText();
        } else {
          // Setelah semua teks selesai → hilangkan splash
          setTimeout(() => {
            splash.style.transition = "opacity 1s ease";
            splash.style.opacity = 0;
            setTimeout(() => {
              splash.style.display = "none";
            }, 1000);
          }, 500);
        }
      }, 1000); // jeda antara fade out dan teks berikut
    }, 2000); // waktu tampil tiap teks
  }

  // Mulai efek
  splashText.style.transition = "opacity 1s ease";
  showText();
});


// =======================
// OVERLAY DI HALAMAN VIDEO
// =======================
document.addEventListener("DOMContentLoaded", () => {
  const openBtn = document.getElementById("openInvitation");
  const overlay = document.querySelector(".intro-overlay");
  const videoSection = document.getElementById("videoSection");

  if (openBtn && overlay && videoSection) {
    openBtn.addEventListener("click", () => {
      // Hilangkan overlay dengan animasi halus
      overlay.classList.add("hidden");

      // Scroll ke bagian video (tetap di halaman teratas)
      videoSection.scrollIntoView({ behavior: "smooth" });

      // Putar musik otomatis setelah overlay hilang
      const music = document.getElementById("bgMusic");
      const status = document.getElementById("musicStatus");
      if (music) {
        music.play().catch(() => {
          console.log("Auto-play musik diblokir oleh browser.");
        });
        if (status) status.textContent = "Hentikan Musik";
      }
    });
  }

  // =======================
  // TOMBOL KONTROL MUSIK
  // =======================
  const musicControl = document.getElementById("musicControl");
  const music = document.getElementById("bgMusic");
  const musicStatus = document.getElementById("musicStatus");

  if (musicControl && music && musicStatus) {
    musicControl.addEventListener("click", () => {
      if (music.paused) {
        music.play().catch(() => console.log("Autoplay musik diblokir."));
        musicStatus.textContent = "Hentikan Musik";
      } else {
        music.pause();
        musicStatus.textContent = "Putar Musik";
      }
    });
  }

  

  // =======================
  // ANIMASI AOS
  // =======================
  if (window.AOS) {
    AOS.init({
      duration: 900,
      once: true,
      offset: 120,
    });
  }
});

// =======================
// COUNTDOWN WEDDING DATE
// =======================
document.addEventListener("DOMContentLoaded", () => {
  const countdownDate = new Date("2025-11-09T09:00:00").getTime(); // ubah jam sesuai acara kamu

  const updateCountdown = () => {
    const now = new Date().getTime();
    const distance = countdownDate - now;

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((distance % (1000 * 60)) / 1000);

    const d = document.getElementById("days");
    const h = document.getElementById("hours");
    const m = document.getElementById("minutes");
    const s = document.getElementById("seconds");

    if (!d || !h || !m || !s) return;

    if (distance < 0) {
      clearInterval(timer);
      document.getElementById("timer").innerHTML = "<p>Selamat menempuh hidup baru 💍</p>";
    } else {
      d.textContent = String(days).padStart(2, "0");
      h.textContent = String(hours).padStart(2, "0");
      m.textContent = String(minutes).padStart(2, "0");
      s.textContent = String(seconds).padStart(2, "0");
    }
  };

  const timer = setInterval(updateCountdown, 1000);
  updateCountdown(); // panggil pertama kali agar langsung tampil
});




document.addEventListener("DOMContentLoaded", function () {
  const musik = document.getElementById("musik");
  const tombolMusik = document.getElementById("tombol-musik");

  // 1. Mesin Confetti Bawaan
  function ledakkanConfetti() {
    const canvas = document.createElement("canvas");
    canvas.style.position = "fixed";
    canvas.style.top = "0";
    canvas.style.left = "0";
    canvas.style.width = "100vw";
    canvas.style.height = "100vh";
    canvas.style.pointerEvents = "none";
    canvas.style.zIndex = "3000";
    document.body.appendChild(canvas);

    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const warna = [
      "#ff4d6d",
      "#c9184a",
      "#f9d689",
      "#ffffff",
      "#ffb3c1",
      "#ffd166",
    ];
    const partikel = [];

    for (let i = 0; i < 130; i++) {
      partikel.push({
        x: canvas.width / 2,
        y: canvas.height * 0.55,
        vx: (Math.random() - 0.5) * 18,
        vy: Math.random() * -16 - 4,
        ukuran: Math.random() * 8 + 5,
        warna: warna[Math.floor(Math.random() * warna.length)],
        rotasi: Math.random() * 360,
        kecepatanPutar: (Math.random() - 0.5) * 12,
        gravitasi: 0.35,
      });
    }

    function animasi() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      let masihAktif = false;

      partikel.forEach((p) => {
        p.x += p.vx;
        p.y += p.vy;
        p.vy += p.gravitasi;
        p.vx *= 0.98;
        p.rotasi += p.kecepatanPutar;

        if (p.y < canvas.height + 20) {
          masihAktif = true;
          ctx.save();
          ctx.translate(p.x, p.y);
          ctx.rotate((p.rotasi * Math.PI) / 180);
          ctx.fillStyle = p.warna;
          ctx.fillRect(-p.ukuran / 2, -p.ukuran / 2, p.ukuran, p.ukuran * 0.6);
          ctx.restore();
        }
      });

      if (masihAktif) {
        requestAnimationFrame(animasi);
      } else {
        canvas.remove();
      }
    }

    animasi();
  }

  // 2. Kontrol Musik
  function putarMusik() {
    if (musik && musik.paused) {
      musik.volume = 0.7;
      musik.play();
      if (tombolMusik) {
        tombolMusik.classList.add("berputar");
        tombolMusik.textContent = "🎵";
      }
    }
  }

  function jedaMusik() {
    if (musik && !musik.paused) {
      musik.pause();
      if (tombolMusik) {
        tombolMusik.classList.remove("berputar");
        tombolMusik.textContent = "🔇";
      }
    }
  }

  if (tombolMusik && musik) {
    tombolMusik.addEventListener("click", function () {
      if (musik.paused) {
        putarMusik();
      } else {
        jedaMusik();
      }
    });
  }

  // 3. Fungsi Setup untuk Kedua Amplop (Amplop 1 & Amplop 2)
  function siapkanAmplop(nomor) {
    const area = document.getElementById("area-amplop-" + nomor);
    const amplop = document.getElementById("amplop-" + nomor);
    const surat = document.getElementById("surat-" + nomor);
    const tombolTutup = document.querySelector(
      '.tutup-surat[data-target="' + nomor + '"]',
    );

    let sudahBuka = false;
    let sudahPenuh = false;

    if (amplop && surat) {
      amplop.addEventListener("click", function () {
        if (!sudahBuka) {
          amplop.classList.add("buka");
          sudahBuka = true;
          putarMusik();
        }
      });

      surat.addEventListener("click", function (e) {
        e.stopPropagation();

        if (sudahBuka && !sudahPenuh) {
          surat.classList.add("penuh");
          if (area) {
            area.classList.add("penuh");
          }
          sudahPenuh = true;
          ledakkanConfetti();
        }
      });

      if (tombolTutup) {
        tombolTutup.addEventListener("click", function (e) {
          e.stopPropagation();
          surat.classList.remove("penuh");
          if (area) {
            area.classList.remove("penuh");
          }
          sudahPenuh = false;
        });
      }
    }
  }

  siapkanAmplop(1);
  siapkanAmplop(2);

  // 4. Logika Confess Yes / No & Kirim ke WhatsApp (6285692661078)
  const nomorWA = "6285692661078";

  const btnYes = document.getElementById("btn-yes");
  const btnNo = document.getElementById("btn-no");
  const formJawaban = document.getElementById("form-jawaban");
  const teksRespon = document.getElementById("teks-respon");
  const pesanBalasan = document.getElementById("pesan-balasan");

  let pilihanJawaban = "";

  if (btnYes && btnNo && formJawaban) {
    btnYes.addEventListener("click", function () {
      pilihanJawaban = "YES! ❤️";
      teksRespon.textContent =
        "Yeay!! 🎉 Tulis pesan singkat buat aku di bawah ya:";
      formJawaban.classList.add("muncul");
      ledakkanConfetti();
    });

    btnNo.addEventListener("click", function () {
      pilihanJawaban = "No 😢";
      teksRespon.textContent =
        "Oke nggak apa-apa, makasih udah jujur 😊 Boleh tulis pesan di bawah:";
      formJawaban.classList.add("muncul");
    });

    formJawaban.addEventListener("submit", function (e) {
      e.preventDefault();

      const isiPesan = pesanBalasan.value.trim();
      const formatTeks =
        "Hai! Aku udah baca suratnya 💌\n\n*Jawaban aku:* " +
        pilihanJawaban +
        "\n*Pesan:* " +
        isiPesan;

      const domainWA = "https://api." + "whatsapp.com";
      const pathWA =
        "/send?phone=" + nomorWA + "&text=" + encodeURIComponent(formatTeks);

      window.location.href = domainWA + pathWA;
    });
  }
});

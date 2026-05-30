# 🌟 INA-C — Interactive Narrative Application Core

> **Kenali Perasaanmu** · Sebuah cerita interaktif untuk remaja tunarungu

[![GitHub Pages](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-4c73c0?style=for-the-badge&logo=github)](https://dhikapradanaaa.github.io/LIDM/ina-c-website/)
[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/en-US/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)

---

## 📖 Tentang INA-C

**INA-C** (*Interactive Narrative Application — Core*) adalah **visual novel berbasis web** yang dirancang khusus untuk **remaja tunarungu** usia 13–18 tahun. Platform ini menyediakan ruang aman digital di mana pengguna dapat menjelajahi, memahami, dan merefleksikan emosi mereka melalui pilihan-pilihan cerita yang bermakna.

### 🎯 Misi
Membantu remaja tunarungu mengenali dan memahami perasaan mereka sendiri melalui narasi interaktif — **tanpa menghakimi**, tanpa tekanan, tanpa jawaban salah.

---

## ✨ Fitur Utama

| Fitur | Deskripsi |
|---|---|
| 🎭 **Visual Novel Interaktif** | Cerita bergambar dengan karakter Indonesia yang relatable |
| 🌿 **Branching Storyline** | Setiap pilihan membuka jalur cerita yang berbeda |
| 🤟 **Dukungan BISINDO** | Integrasi Bahasa Isyarat Indonesia di scene penting |
| 🎨 **Personalisasi Avatar** | Pilih karakter & tema warna yang sesuai selera |
| 📊 **Dashboard Guru** | Pantau perkembangan emosi siswa secara anonim & etis |
| 🌅 **Refleksi Emosi** | Insight personal di akhir setiap skenario |
| ♿ **Aksesibel** | ARIA compliant, teks adaptif, visual-first design |

---

## 🗺️ Skenario Tersedia

### 1. 🍽️ Jam Istirahat di Kantin *(Tersedia)*
> *Emosi: Keterasingan → Keberanian*

Teman-teman asyik ngobrol, tapi kamu merasa tidak termasuk. Apa yang akan kamu lakukan ketika tembok kaca itu hadir di antara kalian?
- ⏱ 10–12 menit · ⭐ Pemula · 🌿 3 Cabang Cerita

### 2. 😠 Pertengkaran dengan Sahabat *(Terkunci — selesaikan Skenario 1)*
> *Emosi: Amarah → Rekonsiliasi*

Dika tidak menyampaikan pesan penting. Dadamu terasa panas. Bagaimana kamu merespons sahabat yang telah mengecewakanmu?
- ⏱ 12–15 menit · ⭐⭐ Menengah · 🌿 4 Cabang Cerita

### 3. 😨 Presentasi di Depan Kelas *(Terkunci — selesaikan Skenario 1 atau 2)*
> *Emosi: Kecemasan → Kebanggaan*

Momen yang sudah kamu takutkan tiba. Jantungmu berdebar, kakimu membeku. Dua puluh pasang mata menatapmu menunggu...
- ⏱ 10–14 menit · ⭐⭐ Menengah · 🌿 4 Cabang Cerita

---

## 🖥️ Cara Membuka Website

### 🌐 Lewat GitHub Pages (Direkomendasikan)
Akses langsung tanpa instalasi apapun:

**👉 [https://dhikapradanaaa.github.io/LIDM/ina-c-website/](https://dhikapradanaaa.github.io/LIDM/ina-c-website/)**

### 💻 Jalankan Secara Lokal
```bash
# 1. Clone repository ini
git clone https://github.com/DhikaPradanaaa/LIDM.git

# 2. Masuk ke folder website
cd LIDM/ina-c-website

# 3. Buka index.html di browser favorit kamu
# Bisa double-click langsung atau gunakan Live Server (VS Code)
```

> ⚠️ **Catatan:** Karena website ini menggunakan aset gambar lokal, buka melalui server lokal (misal Live Server di VS Code) atau langsung lewat GitHub Pages agar gambar tampil dengan benar.

---

## 🗂️ Struktur Proyek

```
LIDM/
├── ina-c-website/               # Folder utama website
│   ├── index.html               # Halaman utama (entry point)
│   ├── css/
│   │   └── style.css            # Semua styling & animasi
│   ├── js/
│   │   └── game.js              # Engine naratif & logika game
│   └── assets/
│       └── img/                 # Gambar karakter & background
│           ├── hero_landing.png
│           ├── mc_girl_happy.png
│           ├── mc_girl_calm.png
│           ├── mc_girl_confused.png
│           ├── mc_girl_sad.png
│           ├── dika_character.png
│           ├── rina_character.png
│           ├── bg_kantin_siang.png
│           ├── bg_koridor_pagi.png
│           ├── bg_sunset_school.png
│           └── emotion_wheel.png
├── INA-C_Blueprint_Website_Visual_Novel.md   # Dokumen blueprint teknis
├── INA-C_AI_Image_Style_Guide.md             # Panduan gaya visual AI
└── README.md                    # File ini
```

---

## 🎮 Cara Bermain

```
1. 📖 BACA CERITA
   Ikuti narasi bergambar setting sekolah Indonesia.
   Teks ditampilkan dengan efek typewriter.

2. ✋ PILIH RESPONMU
   Saat muncul pilihan, klik kartu yang paling
   mencerminkan perasaanmu. Tidak ada jawaban salah!

3. 🌅 TEMUKAN MAKNA
   Di akhir cerita, dapatkan refleksi emosi personal
   beserta tips kecil untuk kehidupan sehari-hari.
```

---

## 🎭 Sistem 7 Respons Emosi

Setiap pilihan dalam game mencerminkan salah satu dari 7 gaya respons emosi:

| Emosi | Deskripsi |
|---|---|
| 🌧️ Menarik Diri | Menghindar dari situasi yang tidak nyaman |
| ✨ Proaktif | Mengambil inisiatif dan langkah maju |
| 🔍 Observasi | Mengamati situasi sebelum bertindak |
| 💕 Empati | Merasakan dan memahami perasaan orang lain |
| 💬 Asertif | Mengungkapkan perasaan secara langsung & jelas |
| 🌿 Regulasi Diri | Mengelola emosi sebelum bereaksi |
| ⚡ Reaktif | Merespons secara spontan dan impulsif |

---

## 🏫 Fitur untuk Guru

Dashboard guru menyediakan gambaran mendalam tentang pola emosi siswa secara **anonim dan etis**:

- 📊 **Heatmap emosi kelas** secara real-time
- 📈 **Tren perkembangan** 30/60/90 hari
- 🔒 **Data anonim** — privasi siswa terjaga sepenuhnya
- 📄 **Laporan PDF** bulanan otomatis
- 👨‍🎓 **Tabel aktivitas** siswa terbaru

Akses melalui tombol **"Guru →"** di navigasi atas, atau klik **"Akses Dashboard Guru"** di bagian bawah landing page.

---

## 🎨 Teknologi & Desain

### Stack Teknis
- **HTML5** — Struktur semantik & ARIA accessibility
- **CSS3** — Custom Properties, Grid, Flexbox, Animasi
- **Vanilla JavaScript** — Engine naratif, typewriter effect, state management

### Filosofi Desain
- **Visual-First** — Informasi disampaikan via gambar & ikon, bukan teks panjang
- **Zero Judgment** — Tidak ada scoring, tidak ada "jawaban benar"
- **Emotionally Safe** — Tidak ada timer, tidak ada notifikasi kegagalan
- **Culturally Rooted** — Setting Indonesia, nama karakter Indonesia, situasi lokal
- **Deaf-Centered** — Dirancang khusus untuk kebutuhan komunitas tunarungu

### Palet Warna
| Token | Warna | Makna |
|---|---|---|
| Primary | `#6C63FF` | Ungu hangat — kepercayaan, kreativitas |
| Joy | `#FFD93D` | Kuning cerah — kebahagiaan |
| Calm | `#55EFC4` | Hijau mint — ketenangan |
| Sad | `#74B9FF` | Biru muda — kesedihan |
| Anger | `#FF6B6B` | Merah karang — kemarahan |
| Surprise | `#FD79A8` | Pink — kejutan |

---

## 🖼️ Screenshot

### Landing Page
![Landing Page INA-C](ina-c-website/assets/img/hero_landing.png)

---

## 👥 Target Pengguna

| Pengguna | Deskripsi |
|---|---|
| **Primer** | Siswa SLB-B dan kelas inklusi, usia 13–18 tahun |
| **Sekunder** | Guru pendamping khusus, orang tua, terapis wicara |
| **Tersier** | Peneliti pendidikan inklusif |

---

## 📋 Roadmap

- [x] Landing page dengan hero section & animasi
- [x] Karakter creation (nama, avatar, tema warna)
- [x] Game engine dengan skenario Kantin
- [x] Sistem refleksi emosi di akhir cerita
- [x] Teacher Dashboard (prototype)
- [x] Sistem penguncian skenario progresif
- [ ] Skenario 2: Pertengkaran dengan Sahabat (konten penuh)
- [ ] Skenario 3: Presentasi di Depan Kelas (konten penuh)
- [ ] Integrasi klip video BISINDO
- [ ] Backend API (FastAPI + Firebase)
- [ ] Adaptive AI routing engine
- [ ] Export laporan PDF otomatis

---

## 📄 Lisensi

Proyek ini dikembangkan oleh **LIDM ITDP** sebagai bagian dari riset pendidikan inklusif.

---

<div align="center">

**INA-C Visual Novel · Blueprint v2.1.0 · LIDM ITDP**

*Dibuat dengan ❤️ untuk komunitas tunarungu Indonesia*

</div>

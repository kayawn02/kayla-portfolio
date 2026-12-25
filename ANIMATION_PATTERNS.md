# Referensi Pola Animasi & Komponen UI (Diadaptasi dari portfolio-gojo)

Catatan ini merangkum pola animasi, komponen interaktif, dan teknik tata letak yang dapat langsung dipakai ulang untuk proyek website berikutnya.

## 1. GooeyNav (`src/components/GooeyNav.jsx`)
- **Konsep:** Navigasi kapsul dengan efek pil cair (*gooey liquid*) dan partikel menyebar saat berpindah menu aktif.
- **Teknik:** Filter SVG `<feGaussianBlur>` + `<feColorMatrix>` (`1 0 0 0 0 ... 18 -7`) pada kontainer `.gn-blob`, dikombinasikan dengan transisi `left`, `top`, `width`, `height` dan *scroll-spy* yang terkunci sementara saat klik agar tidak berkedip.

## 2. SpecularButton (`src/components/SpecularButton.jsx`)
- **Konsep:** Tombol kaca dengan kilau *specular* yang mengikuti kursor di permukaan dan garis tepi tombol, ditambah kilatan cahaya diagonal berkala.
- **Teknik:** Variabel CSS `--sx`, `--sy`, `--so` yang diperbarui lewat `onPointerMove`, `radial-gradient` pada `.sb-surface` dan `.sb-rim` memakai `mask-composite: exclude` untuk efek bingkai tipis bercahaya.

## 3. Scroll-Driven ExperienceTimeline (`src/components/Experience.jsx`)
- **Konsep:** Garis waktu vertikal yang terisi cahaya dari atas ke bawah mengikuti posisi *scroll* halaman, menyalakan titik *milestone* dan memunculkan kartu pengalaman satu per satu.
- **Teknik:** Listener `scroll` pasif menghitung `window.innerHeight * 0.62 - rect.top`, memperbarui tinggi garis isi (`.fill`), posisi bola cahaya (`.head`), dan status aktif setiap item.

## 4. FitText Watermark (`src/components/Footer.jsx`)
- **Konsep:** Teks display raksasa di bagian bawah halaman yang otomatis menyesuaikan ukuran font agar pas selebar kontainer di semua ukuran layar.
- **Teknik:** Mengukur lebar `span` pada `100px`, lalu menghitung `(100 * containerWidth) / spanWidth` setiap kali *resize* atau *font ready*, dipadukan dengan gradasi pudar vertikal.

## 5. Pola Lain dari Referensi `portfolio-gojo` (Tersedia untuk Proyek Berikutnya)
- **IntroOpening:** Tirai pembuka dengan *morphing* dan *zoom* huruf SVG raksasa menuju halaman utama.
- **FlexCarousel:** Karusel kartu akordeon yang melebar halus saat diklik atau digeser dengan penghitung angka bergulir (*reel counter*).
- **HalftoneReveal:** Efek transisi gambar berbasis pola titik *halftone*.
- **GlowCursor:** Jejak cahaya kursor berbasis WebGL (`ogl`) yang bereaksi di latar belakang.

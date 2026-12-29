# Audit Gelombang 4A (Konten Artikel)

- Tanggal audit: 2026-12-29
- Total artikel (ID): 104
- Metode: scan otomatis frontmatter/body (heuristik). Butuh review manual untuk keputusan final (terutama "topik nyata" dan relevansi video/foto).

## Ringkasan isu

| Isu | Jumlah |
|---|---:|
| tanpa-youtube | 21 |
| topik-nyata-tanpa-foto-real | 6 |
| tanpa-catat-akses | 1 |

## Prioritas saran

- **P1 (kepatuhan aturan skill, mudah diverifikasi):** `ada-referensi-manual-di-body` (harus 0), `sumber-kosong` (harus 0).
- **P2 (perlu verifikasi per artikel):** `tanpa-youtube` (21) — tambah video relevan/kredibel atau label `Perlu verifikasi: video belum ditambahkan` dengan keputusan pengguna.
- **P3 (heuristik, cek manual):** `topik-nyata-tanpa-foto-real` (6) — hanya wajib jika topik benar-benar objek/proses/perangkat nyata; jika tidak ada foto layak, pakai label perlu-verifikasi dan minta keputusan. (Catatan: 55 artikel tidak punya foto jpg/png/webp sama sekali, tapi kebanyakan bukan topik objek nyata; yang ditandai di sini hanya yang terdeteksi "nyata" secara heuristik.)
- **P4:** `tanpa-catat-akses` (1) — lengkapi catatan akses/versi di `sumber.catatan` atau body, terutama untuk topik AI/cepat berubah. (Selain itu, banyak artikel sudah punya catatan akses di frontmatter; tetap layak diaudit manual untuk kualitas/kelengkapan tanggal akses.)

## Daftar per artikel

| Kelas | Artikel | Sumber | YouTube | Foto real | SVG | Catatan akses | AI/cepat berubah | Topik nyata (heuristik) | Isu |
|---|---|---:|:---:|:---:|:---:|:---:|:---:|:---:|---|
| Umum | AI Agents di Kehidupan Sehari-hari: Dari Chatbot ke Asisten yang Benar-benar Bekerja (`artikel/2026/12/ai-agents-di-kehidupan-sehari-hari.md`) | 6 | ya | ya | ya | ya | ya | tidak | - |
| Umum | AI dan Agent di Omarchy: Dari Chatbot ke Asisten yang Bekerja (`artikel/2026/12/ai-dan-agent-di-omarchy.md`) | 4 | tidak | tidak | ya | ya | ya | tidak | tanpa-youtube |
| Umum | AI di Dunia Kerja: Profesi Baru yang Muncul karena AI (`artikel/2026/12/ai-dunia-kerja-profesi-baru-karir-siswa-sma.md`) | 5 | ya | tidak | ya | ya | ya | tidak | - |
| Umum | AI Hallucination: Mengapa AI Bisa 'Bohong' dengan Percaya Diri (`artikel/2026/12/ai-hallucination-mengapa-ai-bohong.md`) | 4 | ya | tidak | ya | ya | ya | tidak | - |
| Umum | AI Menjelaskan Materi Sulit dengan Analogi Sehari-hari: Cara Praktis (`artikel/2026/12/ai-menjelaskan-materi-sulit-dengan-analogi-sehari-hari.md`) | 4 | ya | tidak | ya | ya | ya | tidak | - |
| Umum | AI untuk Membuat Infografis & Presentasi (`artikel/2026/12/ai-untuk-membuat-infografis-dan-presentasi.md`) | 5 | ya | ya | ya | ya | ya | tidak | - |
| Umum | AI untuk Mendeteksi Berita Palsu dan Deepfake: Latihan Critical Thinking (`artikel/2026/12/ai-untuk-mendeteksi-berita-palsu-dan-deepfake.md`) | 7 | tidak | tidak | ya | ya | ya | tidak | tanpa-youtube |
| XI | Algoritma & Flowchart: Dari Ide ke Diagram yang Benar (`artikel/2026/12/algoritma-flowchart-dari-ide-diagram-yang-benar.md`) | 5 | tidak | tidak | tidak | ya | ya | tidak | tanpa-youtube |
| Umum | Cara Membuat Asisten Belajar Pribadi dengan Custom GPT / Claude Project (`artikel/2026/12/asisten-belajar-custom-gpt-claude-project.md`) | 7 | ya | ya | ya | ya | ya | tidak | - |
| X | Berpikir Komputasional: 4 Pilar Fondasi Informatika (`artikel/2026/12/berpikir-komputasional-4-pilar.md`) | 3 | ya | tidak | ya | ya | tidak | tidak | - |
| Umum | Bertanya ke AI Tanpa Membuat Kita Malas Berpikir (`artikel/2026/12/bertanya-ke-ai-tanpa-membuat-kita-malas-berpikir.md`) | 3 | ya | tidak | ya | ya | ya | tidak | - |
| Umum | AI Praktik: Bertanya ke PDF Panjang Tanpa Membaca Semuanya (`artikel/2026/12/bertanya-ke-pdf-panjang-dengan-ai.md`) | 3 | ya | ya | ya | ya | ya | tidak | - |
| Umum | Bias dalam AI: Mengapa Hasil AI Bisa Tidak Adil & Bagaimana Mendeteksinya (`artikel/2026/12/bias-dalam-ai-mengapa-hasil-tidak-adil.md`) | 7 | tidak | tidak | ya | ya | ya | tidak | tanpa-youtube |
| XII | Big Data & Visualisasi Data dengan Looker Studio / Google Sheets: Praktik Dashboard Sekolah (Kelas XII) (`artikel/2026/12/big-data-visualisasi-data-looker-studio-google-sheets.md`) | 15 | ya | ya | tidak | ya | tidak | tidak | - |
| X | Bilangan Biner: Dasar Bit dan Konversi (`artikel/2026/12/bilangan-biner-dasar-bit-pengenalan-kelas-x.md`) | 4 | tidak | tidak | ya | ya | tidak | tidak | tanpa-youtube |
| XI | Bilangan Biner Lanjutan: DEC2BIN, BIN2DEC, dan Padding Bit (`artikel/2026/12/bilangan-biner-lanjutan-dec2bin-bin2dec-kelas-xi.md`) | 4 | tidak | tidak | ya | ya | tidak | tidak | tanpa-youtube |
| Umum | Cara AI Belajar dari Data: Supervised Learning Sederhana untuk Siswa SMA (`artikel/2026/12/cara-ai-belajar-dari-data-supervised-learning.md`) | 5 | tidak | tidak | ya | ya | ya | tidak | tanpa-youtube |
| XI | Cara Menggunakan Google Colab untuk Pembelajaran Python & AI di Kelas (Kelas XI) (`artikel/2026/12/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas.md`) | 12 | ya | ya | tidak | ya | ya | tidak | - |
| Umum | AI Praktik: Mengubah Catatan Berantakan Jadi Ringkasan dan Flashcard (`artikel/2026/12/catatan-berantakan-jadi-ringkasan-flashcard-ai.md`) | 3 | ya | ya | ya | ya | ya | tidak | - |
| X | Cek Kecepatan dan Koneksi Internet: Ping, Speed Test, dan Artinya (`artikel/2026/12/cek-kecepatan-dan-koneksi-internet-ping-speed-test-kelas-x.md`) | 5 | ya | ya | ya | ya | tidak | ya | - |
| X | Cek Spesifikasi Komputer Sendiri: CPU, RAM, dan Storage yang Terpasang (`artikel/2026/12/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x.md`) | 4 | ya | ya | ya | ya | tidak | ya | - |
| Umum | Contoh: Pengenalan AI untuk Pembelajaran (`artikel/2026/12/contoh-pengenalan-ai.md`) | 1 | tidak | tidak | tidak | tidak | ya | tidak | tanpa-youtube, tanpa-catat-akses |
| XI | CSS Pertama: Mengubah Halaman Polos Jadi Enak Dilihat (Kelas XI) (`artikel/2026/12/css-pertama-halaman-profil-kelas-xi.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| XI | Dasar Pemrograman Python untuk Pemula (Bagian 1: Variabel, Tipe Data, Input-Output) (`artikel/2026/12/dasar-pemrograman-python-pemula-bagian-1.md`) | 3 | ya | tidak | ya | ya | tidak | tidak | - |
| XI | Dasar Pemrograman Python untuk Pemula (Bagian 2: Operator, Percabangan, dan Logika Boolean) (`artikel/2026/12/dasar-pemrograman-python-pemula-bagian-2.md`) | 4 | ya | tidak | ya | ya | tidak | tidak | - |
| XI | Dasar Pemrograman Python untuk Pemula (Bagian 3: Perulangan dan List) (`artikel/2026/12/dasar-pemrograman-python-pemula-bagian-3.md`) | 5 | ya | tidak | ya | ya | tidak | tidak | - |
| XI | Dasar Pemrograman Python untuk Pemula (Bagian 4: Fungsi) (`artikel/2026/12/dasar-pemrograman-python-pemula-bagian-4.md`) | 4 | ya | tidak | ya | ya | tidak | tidak | - |
| XI | Dasar Pemrograman Python untuk Pemula (Bagian 5: String Lanjutan & Dictionary) (`artikel/2026/12/dasar-pemrograman-python-pemula-bagian-5.md`) | 4 | ya | tidak | ya | ya | tidak | tidak | - |
| XI | Dasar Pemrograman Python untuk Pemula (Bagian 6: Error Handling & File) (`artikel/2026/12/dasar-pemrograman-python-pemula-bagian-6.md`) | 4 | ya | tidak | ya | ya | tidak | tidak | - |
| XI | Dasar Pemrograman Python untuk Pemula (Bagian 7: Mini Proyek Aplikasi Nilai) (`artikel/2026/12/dasar-pemrograman-python-pemula-bagian-7.md`) | 4 | ya | tidak | ya | ya | tidak | tidak | - |
| XI | Dashboard Spreadsheet Sederhana: Angka Penting dalam Satu Layar (Kelas XI) (`artikel/2026/12/dashboard-spreadsheet-sederhana-kelas-xi.md`) | 5 | ya | ya | ya | ya | tidak | tidak | - |
| Umum | Data Privacy & AI: Apa yang Boleh dan Tidak Boleh Diunggah ke ChatGPT (`artikel/2026/12/data-privacy-ai-apa-yang-boleh-diunggah-ke-chatgpt.md`) | 5 | ya | tidak | ya | ya | ya | tidak | - |
| XII | Deploy Website ke Cloud: Dari File Lokal Jadi Bisa Dibuka Semua Orang (Kelas XII) (`artikel/2026/12/deploy-website-statis-cloud-github-pages-kelas-xii.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| XI | DNS, DHCP, dan NAT: Layanan di Balik Jaringan Sekolah (`artikel/2026/12/dns-dhcp-nat-layanan-di-balik-jaringan-sekolah-kelas-xi.md`) | 5 | ya | tidak | ya | ya | tidak | ya | topik-nyata-tanpa-foto-real |
| Umum | Etika Penggunaan AI di Sekolah: Aturan Kelas yang Bisa Disepakati Bersama (`artikel/2026/12/etika-penggunaan-ai-di-sekolah.md`) | 5 | tidak | tidak | ya | ya | ya | tidak | tanpa-youtube |
| X | Fitur Lanjut Pengolah Kata: Daftar Isi Otomatis, Sitasi, dan Mail Merge (Kelas X) (`artikel/2026/12/fitur-lanjut-pengolah-kata-daftar-isi-sitasi-mail-merge-kelas-x.md`) | 13 | tidak | tidak | ya | ya | tidak | tidak | tanpa-youtube |
| X | Menghitung Rata-Rata, Nilai Tertinggi, dan Terendah dengan AVERAGE, MAX, MIN (Kelas X) (`artikel/2026/12/fungsi-average-max-min-nilai-ulangan-kelas-x.md`) | 6 | ya | ya | ya | ya | tidak | tidak | - |
| X | Membuat Grafik Batang dan Lingkaran dari Data Survei Kelas (Kelas X) (`artikel/2026/12/grafik-batang-lingkaran-data-survei-kelas-x.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| Umum | HTML & CSS Dasar untuk Membuat Website Portofolio Siswa (`artikel/2026/12/html-css-dasar-portofolio-siswa.md`) | 5 | ya | ya | ya | ya | tidak | tidak | - |
| XI | HTML Pertama: Membuat Halaman Profil Diri (Kelas XI) (`artikel/2026/12/html-pertama-halaman-profil-diri-kelas-xi.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| XII | Informatika Sekarang dan Masa Depan: Tren untuk Lulusan SMA (`artikel/2026/12/informatika-sekarang-dan-masa-depan-tren-untuk-lulusan-sma-kelas-xii.md`) | 5 | ya | tidak | ya | ya | ya | tidak | - |
| X | Integrasi Aplikasi Perkantoran: Data dari Sheets Jadi Laporan di Docs dan Slides (Kelas X) (`artikel/2026/12/integrasi-aplikasi-perkantoran-sheets-docs-slides-kelas-x.md`) | 8 | tidak | tidak | ya | ya | tidak | tidak | tanpa-youtube |
| XI | Jaringan Komputer Lanjutan: IP Address, Subnetting Sederhana, dan Troubleshooting (`artikel/2026/12/jaringan-komputer-lanjutan-ip-subnetting-troubleshooting.md`) | 4 | ya | tidak | ya | ya | tidak | ya | topik-nyata-tanpa-foto-real |
| XI | Jaringan Komputer: Kabel UTP/STP, Standar T568A/T568B, dan Praktik Crimping RJ-45 (`artikel/2026/12/jaringan-komputer-utp-t568a-t568b-crimping-rj45.md`) | 4 | ya | tidak | ya | ya | tidak | ya | topik-nyata-tanpa-foto-real |
| X | Jenis Koneksi Data via HP: Seluler, Wi-Fi, dan Tethering (`artikel/2026/12/jenis-koneksi-data-via-hp-seluler-wifi-tethering.md`) | 3 | ya | tidak | ya | ya | tidak | ya | topik-nyata-tanpa-foto-real |
| XII | Kabel Jumper, VCC, dan GND: Jalur Daya dalam Rangkaian (`artikel/2026/12/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii.md`) | 6 | ya | ya | ya | ya | tidak | ya | - |
| X | Keamanan Siber untuk Siswa: Kelas X — Akun Aman Sejak Awal (`artikel/2026/12/keamanan-siber-siswa-kelas-x-akun-aman.md`) | 3 | ya | tidak | ya | ya | tidak | tidak | - |
| XI | Keamanan Siber untuk Siswa: Kelas XI — Jejak Digital & Rekayasa Sosial (`artikel/2026/12/keamanan-siber-siswa-kelas-xi-jejak-digital-rekayasa-sosial.md`) | 3 | ya | tidak | ya | ya | tidak | tidak | - |
| XII | Keamanan Siber untuk Siswa: Kelas XII — Proyek, Kolaborasi & Siap Kuliah/Kerja (`artikel/2026/12/keamanan-siber-siswa-kelas-xii-proyek-kolaborasi.md`) | 3 | ya | tidak | ya | ya | tidak | tidak | - |
| Umum | Keamanan Siber untuk Siswa: Password, Phishing, dan 2FA (`artikel/2026/12/keamanan-siber-siswa-password-phishing-2fa.md`) | 4 | ya | tidak | ya | ya | tidak | tidak | - |
| XII | Komputasi Awan: IaaS, PaaS, SaaS dan Contohnya di Sekolah (`artikel/2026/12/komputasi-awan-iaas-paas-saas-contoh-sekolah-kelas-xii.md`) | 3 | ya | tidak | ya | ya | tidak | tidak | - |
| X | Komputer dan Komponennya: CPU, RAM, Storage, dan Periferal (`artikel/2026/12/komputer-dan-komponen-kelas-x.md`) | 3 | ya | tidak | ya | ya | tidak | ya | topik-nyata-tanpa-foto-real |
| XII | Lampu Lalu Lintas dengan 3 LED di Wokwi: Merah, Kuning, Hijau Bergantian (`artikel/2026/12/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii.md`) | 6 | ya | ya | ya | ya | tidak | ya | - |
| Umum | Machine Learning vs Generative AI: Apa Bedanya? (`artikel/2026/12/machine-learning-vs-generative-ai.md`) | 4 | tidak | tidak | ya | ya | ya | tidak | tanpa-youtube |
| XI | Mail Merge Lanjut: Membuat Sertifikat Massal dari Data Spreadsheet (Kelas XI) (`artikel/2026/12/mail-merge-sertifikat-massal-spreadsheet-kelas-xi.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| Umum | Memahami AI Generatif: Cara Kerja, Manfaat, dan Kapan Tidak Boleh Dipercaya (`artikel/2026/12/memahami-ai-generatif.md`) | 6 | tidak | tidak | tidak | ya | ya | tidak | tanpa-youtube |
| X | Membersihkan Data Kotor di Spreadsheet: Hapus Duplikat dan Perbaiki Salah Ketik (`artikel/2026/12/membersihkan-data-kotor-di-spreadsheet-hapus-duplikat-kelas-x.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| Umum | Membuat Classifier Sederhana dengan Teachable Machine (Praktik Kelas) (`artikel/2026/12/membuat-classifier-teachable-machine.md`) | 4 | ya | ya | ya | ya | ya | tidak | - |
| X | Membuat Dokumen Rapi dengan Styles: Judul, Subjudul, dan Paragraf Konsisten (`artikel/2026/12/membuat-dokumen-rapi-dengan-styles-kelas-x.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| X | Membuat Formulir Survei dengan Google Forms dan Membaca Hasilnya (`artikel/2026/12/membuat-formulir-survei-google-forms-dan-membaca-hasilnya-kelas-x.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| Umum | Membuat Mind Map Otomatis dari Materi Pelajaran dengan AI: Langkah Praktis (`artikel/2026/12/membuat-mind-map-otomatis-dari-materi-pelajaran-dengan-ai.md`) | 4 | ya | tidak | ya | ya | ya | tidak | - |
| X | Membuat Slide Presentasi 5 Slide yang Enak Dibaca (`artikel/2026/12/membuat-slide-presentasi-5-slide-yang-enak-dibaca-kelas-x.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| XII | Mengatur Kecerahan LED dengan PWM dan Potensiometer (`artikel/2026/12/mengatur-kecerahan-led-pwm-potensiometer-wokwi-kelas-xii.md`) | 6 | ya | ya | ya | ya | tidak | ya | - |
| XII | Mengenal Arduino dan ESP32: Otak Kecil di Balik Proyek IoT (`artikel/2026/12/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii.md`) | 5 | ya | ya | ya | ya | tidak | ya | - |
| XII | Mengenal Arduino Uno dan Bagian-Bagiannya: Dari Port USB sampai Pin Analog (`artikel/2026/12/mengenal-arduino-uno-dan-bagian-bagiannya-kelas-xii.md`) | 5 | ya | ya | ya | ya | tidak | ya | - |
| XII | Mengenal Big Data: Karakteristik dan Tantangannya (`artikel/2026/12/mengenal-big-data.md`) | 3 | tidak | tidak | ya | ya | tidak | tidak | tanpa-youtube |
| XII | Mengenal Breadboard: Papan Lubang yang Menghubungkan Rangkaian Tanpa Solder (`artikel/2026/12/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii.md`) | 6 | ya | ya | ya | ya | tidak | ya | - |
| XII | Mengenal ESP32 dan Bagian-Bagiannya (`artikel/2026/12/mengenal-esp32-dan-bagian-bagiannya-kelas-xii.md`) | 5 | ya | ya | ya | ya | tidak | ya | - |
| X | Mengenali Phishing: Memeriksa Tautan dan Email Palsu Langkah demi Langkah (`artikel/2026/12/mengenali-phishing-memeriksa-tautan-email-palsu-kelas-x.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| X | Mengompres dan Mengekstrak File ZIP: Mengirim Banyak Tugas dalam Satu File (`artikel/2026/12/mengompres-dan-mengekstrak-zip-mengirim-banyak-tugas-kelas-x.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| Umum | Mengubah Materi Pelajaran Jadi Podcast untuk Didengar di Perjalanan dengan AI (`artikel/2026/12/mengubah-materi-pelajaran-jadi-podcast-untuk-didengar-di-perjalanan-dengan-ai.md`) | 3 | ya | tidak | ya | ya | ya | tidak | - |
| X | Mengurutkan dan Menyaring Data dengan Sort dan Filter (Kelas X) (`artikel/2026/12/mengurutkan-menyaring-data-sort-filter-kelas-x.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| X | Merapikan Folder Tugas: Membuat Struktur Folder dan Nama File yang Benar (`artikel/2026/12/merapikan-folder-tugas-struktur-folder-dan-nama-file-kelas-x.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| XI | Model OSI dan TCP/IP: Perjalanan Paket Data (`artikel/2026/12/model-osi-dan-tcp-ip-perjalanan-paket-data-jaringan-komputer-kelas-xi.md`) | 6 | tidak | tidak | ya | ya | tidak | tidak | tanpa-youtube |
| X | Otomasi Spreadsheet Dasar: Rumus IF, XLOOKUP, dan Conditional Formatting (Kelas X) (`artikel/2026/12/otomasi-spreadsheet-dasar-if-xlookup-conditional-formatting-kelas-x.md`) | 9 | tidak | tidak | ya | ya | tidak | tidak | tanpa-youtube |
| XI | Otomasi Spreadsheet Lanjutan: IF Bertingkat, IFS, IFERROR, dan XLOOKUP Fleksibel (Kelas XI) (`artikel/2026/12/otomasi-spreadsheet-lanjutan-if-ifs-iferror-xlookup-kelas-xi.md`) | 12 | tidak | tidak | ya | ya | tidak | tidak | tanpa-youtube |
| X | Pengenalan Internet dan Jaringan Komputer untuk Kelas X (`artikel/2026/12/pengenalan-internet-jaringan-komputer-kelas-x.md`) | 4 | tidak | tidak | ya | ya | tidak | ya | tanpa-youtube, topik-nyata-tanpa-foto-real |
| X | Peran Sistem Operasi: Penghubung Hardware, Software, dan Pengguna (`artikel/2026/12/peran-sistem-operasi-penghubung-hardware-software-pengguna-kelas-x.md`) | 3 | ya | tidak | ya | ya | tidak | tidak | - |
| XII | Pin Digital sebagai Output: LED Berkedip dengan Pola Sendiri (`artikel/2026/12/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii.md`) | 5 | ya | ya | ya | ya | tidak | ya | - |
| XI | Pivot Table Pertama: Merangkum 100 Baris Data Jadi Satu Tabel (Kelas XI) (`artikel/2026/12/pivot-table-pertama-rangkum-penjualan-kantin-kelas-xi.md`) | 3 | ya | ya | ya | ya | tidak | tidak | - |
| XII | Portofolio Digital: Menyusun Karya Jadi Satu Halaman Web (Kelas XII) (`artikel/2026/12/portofolio-digital-satu-halaman-web-kelas-xii.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |
| XI | Praktik Melihat DNS dan DHCP di Jaringan Sekolah (`artikel/2026/12/praktik-melihat-dns-dan-dhcp-di-jaringan-sekolah-kelas-xi.md`) | 6 | ya | ya | ya | ya | tidak | ya | - |
| X | Praktik Mengenal Isi Komputer: CPU, RAM, SSD, dan Fungsinya (`artikel/2026/12/praktik-mengenal-isi-komputer-cpu-ram-ssd-dan-fungsinya-kelas-x.md`) | 5 | ya | ya | ya | ya | tidak | ya | - |
| X | Praktik Searching dan Sorting Pakai Kartu Nama Siswa (`artikel/2026/12/praktik-searching-dan-sorting-pakai-kartu-nama-siswa-kelas-x.md`) | 5 | ya | ya | ya | ya | tidak | tidak | - |
| Umum | Prompt Engineering Lanjutan: Dari Prompt Biasa ke Chain-of-Thought & Role Prompting (`artikel/2026/12/prompt-engineering-lanjutan.md`) | 6 | ya | tidak | ya | ya | ya | tidak | - |
| Umum | Prompt Engineering untuk Siswa: Cara Bertanya ke AI yang Baik (`artikel/2026/12/prompt-engineering-untuk-siswa.md`) | 3 | tidak | tidak | ya | ya | ya | tidak | tanpa-youtube |
| Umum | AI Praktik: Prompt yang Jelas dalam 4 Bagian — Peran, Tugas, Batasan, Contoh (`artikel/2026/12/prompt-jelas-4-bagian-peran-tugas-batasan-contoh.md`) | 3 | ya | ya | ya | ya | ya | tidak | - |
| XII | Proyek Lintas Bidang: Informatika Bertemu Biologi, Ekonomi, atau Bahasa (`artikel/2026/12/proyek-lintas-bidang-informatika-biologi-ekonomi-bahasa-kelas-xii.md`) | 4 | ya | tidak | ya | ya | tidak | tidak | - |
| XII | Proyek Otomasi Bilangan Biner: Konversi DEC2BIN/BIN2DEC di Spreadsheet (`artikel/2026/12/proyek-otomasi-bilangan-biner-konversi-dec2bin-bin2dec-kelas-xii.md`) | 4 | tidak | tidak | ya | ya | tidak | tidak | tanpa-youtube |
| XII | Proyek Otomasi Spreadsheet: Dashboard dan Laporan Sekolah dengan IF, XLOOKUP, dan Conditional Formatting (Kelas XII) (`artikel/2026/12/proyek-otomasi-spreadsheet-dashboard-sekolah-kelas-xii.md`) | 13 | tidak | tidak | ya | ya | tidak | tidak | tanpa-youtube |
| XII | Pin Digital sebagai Input: Tombol Push Button Menyalakan LED (Kelas XII) (`artikel/2026/12/push-button-led-input-digital-kelas-xii.md`) | 4 | ya | ya | ya | ya | tidak | ya | - |
| Umum | Reinforcement Learning: Cara AI Belajar dari Reward (dengan Analogi Game) (`artikel/2026/12/reinforcement-learning-ai-belajar-dari-reward.md`) | 5 | ya | tidak | ya | ya | ya | tidak | - |
| Umum | AI Praktik: Membuat Rencana Pembelajaran dari Tujuan Belajar (`artikel/2026/12/rencana-pembelajaran-dari-tujuan-belajar-ai.md`) | 3 | ya | ya | ya | ya | ya | tidak | - |
| XI | Representasi Data: Teks, Gambar, dan Suara Jadi Bit (`artikel/2026/12/representasi-data-teks-gambar-suara-jadi-bit-kelas-xi.md`) | 6 | ya | tidak | ya | ya | tidak | tidak | - |
| XII | Resistor dan LED: Kenapa LED Tidak Boleh Langsung ke Pin? (`artikel/2026/12/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii.md`) | 6 | ya | ya | ya | ya | tidak | ya | - |
| Umum | Scaffolding dalam Pembelajaran Informatika: Dari Dibantu Total ke Mandiri (`artikel/2026/12/scaffolding-pembelajaran-informatika.md`) | 5 | ya | tidak | ya | ya | ya | tidak | - |
| X | Searching dan Sorting: Strategi Algoritmik Standar Kelas X (`artikel/2026/12/searching-sorting-strategi-algoritmik-standar-kelas-x.md`) | 4 | ya | tidak | ya | ya | tidak | tidak | - |
| XII | Simulasi IoT dengan Wokwi: Praktik Arduino dan ESP32 Tanpa Alat Fisik (`artikel/2026/12/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik-kelas-xii.md`) | 6 | ya | ya | ya | ya | tidak | ya | - |
| XII | Struktur Program Arduino: setup() Sekali, loop() Berulang (`artikel/2026/12/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii.md`) | 5 | ya | ya | ya | ya | tidak | ya | - |
| XII | Logika Tombol: Sekali Tekan Nyala, Sekali Tekan Mati (Kelas XII) (`artikel/2026/12/toggle-led-push-button-debounce-kelas-xii.md`) | 4 | ya | ya | ya | ya | tidak | ya | - |
| XII | Tombol Toggle: Sekali Tekan LED Menyala, Tekan Lagi LED Mati (`artikel/2026/12/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii.md`) | 6 | ya | ya | ya | ya | tidak | ya | - |
| Umum | Unsupervised Learning Sederhana: Clustering dengan Contoh Sehari-hari (`artikel/2026/12/unsupervised-learning-sederhana-clustering-contoh-sehari-hari.md`) | 7 | ya | tidak | ya | ya | ya | tidak | - |
| XII | Virtualisasi: Satu Komputer Fisik, Banyak Mesin Virtual (`artikel/2026/12/virtualisasi-satu-komputer-fisik-banyak-mesin-virtual-kelas-xii.md`) | 5 | ya | ya | ya | ya | tidak | ya | - |
| XI | Membuat Website Satu Halaman untuk Ekstrakurikuler (Kelas XI) (`artikel/2026/12/website-satu-halaman-ekstrakurikuler-kelas-xi.md`) | 4 | ya | ya | ya | ya | tidak | tidak | - |

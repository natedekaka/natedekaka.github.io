---
title: "Cara Menggunakan Google Colab untuk Pembelajaran Python & AI di Kelas (Kelas XI)"
date: 2026-12-24
publishedAt: "2026-12-24T03:30:00Z"
description: "Panduan praktis Google Colab untuk Kelas XI Informatika: setup notebook, runtime CPU/GPU/TPU, data dummy, model klasifikasi dengan scikit-learn, simpan/bagikan notebook dengan aman, tips lab, dan unduhan siap pakai."
kelas: "XI"
elemen: "AP"
topik: ["google-colab", "python", "ai", "machine-learning"]
tags: ["informatika-sma", "google-colab", "python", "ai", "machine-learning", "kelas-xi", "algoritma-dan-pemrograman"]
sumber:
  - nama: "Kemendikdasmen - Sistem Informasi Kurikulum Nasional: Koding dan KA"
    url: "https://kurikulum.kemendikdasmen.go.id/koding-ka"
    catatan: "Halaman resmi kurikulum; Koding dan KA dapat disediakan sebagai mata pelajaran pilihan; diakses 2026-12-24"
  - nama: "Kemendikdasmen - Panduan Mata Pelajaran"
    url: "https://kurikulum.kemendikdasmen.go.id/panduan-mapel"
    catatan: "Acuan penerjemahan capaian pembelajaran; diakses 2026-12-24"
  - nama: "Kemendikdasmen - Naskah Akademik Pembelajaran Koding dan Kecerdasia Artifisial (Februari 2025)"
    url: "https://kurikulum.kemendikdasmen.go.id/service/download.php?kategori=rujukan&id=117"
    catatan: "Dokumen resmi; diakses 2026-12-24"
  - nama: "Kemendikdasmen - Pedoman Implementasi Koding dan Kecerdasia Artifisial (4 September 2025)"
    url: "https://kurikulum.kemendikdasmen.go.id/service/download.php?kategori=rujukan&id=124"
    catatan: "Dokumen resmi; diakses 2026-12-24"
  - nama: "Google - Colab FAQ"
    url: "https://research.google.com/colaboratory/faq.html"
    catatan: "Sumber resmi; diakses 2026-12-24; resource dan batas tidak dijamin"
  - nama: "Google - Welcome to Colab (notebook)"
    url: "https://colab.research.google.com/notebooks/welcome.ipynb"
    catatan: "Dokumentasi resmi; diakses 2026-12-24"
  - nama: "Google - External data: Local Files, Drive, Sheets, and Cloud Storage (notebook)"
    url: "https://colab.research.google.com/notebooks/io.ipynb"
    catatan: "Dokumentasi resmi untuk upload, download, dan Drive mount; diakses 2026-12-24"
  - nama: "Google Colab tools - userdata.py source"
    url: "https://raw.githubusercontent.com/googlecolab/colabtools/main/google/colab/userdata.py"
    catatan: "Sumber kode terverifikasi untuk API secrets; diakses 2026-12-24"
  - nama: "Google Workspace Admin Help - Turn Google Colab on or off for users"
    url: "https://support.google.com/a/answer/11254550?hl=en"
    catatan: "Dokumentasi admin; akses Colab dikontrol admin; diakses 2026-12-24"
  - nama: "Wikimedia Commons - Computer Lab Baraboo"
    url: "https://commons.wikimedia.org/wiki/File:Computer_Lab_Baraboo.jpg"
    catatan: "Foto CC0; diakses 2026-12-24"
  - nama: "scikit-learn - LogisticRegression"
    url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html"
    catatan: "API model yang dipakai; diakses 2026-12-24"
  - nama: "BPK - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "Dasar hukum; diakses 2026-12-24"
image: "/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/cover.svg"
draft: false
---

Di artikel [Mengenal Python (seri bagian 1)](/artikel/2026/12/dasar-pemrograman-python-pemula-bagian-1) kita melihat bahwa Python bisa dijalankan di komputer. Artikel ini lanjut ke alur kerja Google Colab: tempat menjalankan notebook Python di browser, memuat data dummy, melatih model klasifikasi dengan scikit-learn, dan menyimpan hasil dengan aman. Jika konsep supervised learning masih baru, baca dulu [Cara AI Belajar dari Data: Supervised Learning Sederhana untuk Siswa SMA](/artikel/2026/12/cara-ai-belajar-dari-data-supervised-learning). Karena semua data yang dipakai adalah dummy sintetis, artikel ini bisa diikuti tanpa data siswa nyata.

<picture>
  <source srcset="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/cover.webp" type="image/webp">
  <img src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/cover.svg" alt="Ilustrasi: notebook Google Colab berisi sel kode Python dan output akurasi model 91,7%, terhubung ke kartu sel kode, data dummy, dan evaluasi model AI.">
</picture>

*Ilustrasi orisinal: alur dari notebook Colab ke data dummy, model AI, dan evaluasi model. Seluruh angka berasal dari data dummy pada artikel ini.*

## Tujuan belajar

Setelah membaca dan mempraktikkan artikel ini, siswa diharapkan dapat:

- Menjelaskan apa itu Google Colab, kondisi tanpa setup, dan di mana notebook Colab disimpan.
- Memilih antara Google Colab dan Python lokal berdasarkan kebutuhan, data, dan akses internet.
- Menjalankan setup Colab: buka notebook, pilih runtime CPU/GPU/TPU, muat data, dan jalankan sel.
- Memuat data dummy 120 baris, memeriksa kualitanya, dan membangun model klasifikasi `LogisticRegression`.
- Menafsirkan akurasi model (0,917), baseline (0,625), confusion matrix, dan prediksi pada profil baru.
- Menyimpan, berbagi, dan mengekspor notebook dengan aman, termasuk opsi membuang output sel kode.
- Menjelaskan batas sumber daya Colab, fitur AI di Colab, dan prinsip etika data.

## Apa itu Google Colab?

Google Colab (Colaboratory) adalah layanan notebook berbasis Jupyter yang berjalan di server Google dan bisa digunakan dengan browser. Berdasarkan [FAQ resmi Google Colab](https://research.google.com/colaboratory/faq.html), Colab "requires no setup" dan "is able to provide resources free of charge in part by having dynamic usage limits". Artinya:

- **Tidak perlu instalasi Python** di komputer; semua yang dibutuhkan adalah browser dan akun Google yang disetujui sekolah.
- **Notebook berbasis Jupyter**: kamu bisa menulis sel kode dan sel teks (Markdown) dalam satu dokumen, lalu menjalankan sel kode baris demi baris. Sel teks tidak dijalankan; sel kode dijalankan dan outputnya muncul di bawah sel.
- **Runtime di cloud**: kode dieksekusi pada VM (virtual machine) milik akun, sehingga variabel yang didefinisikan di satu sel bisa dipakai di sel berikutnya selama runtime terhubung.
- **Notebooks disimpan di Google Drive**: notebook yang kamu buat tersimpan di Drive, dan dapat diimpor dari GitHub. Notebook disimpan dalam format terbuka `.ipynb`.
- **Batas sumber daya**: sumber daya tidak dijamin dan tidak boleh dianggap tak terbatas. Runtime idle berhenti, VM punya masa hidup maksimum, dan batas 12 jam untuk tier gratis (fitur Pro+ bisa sampai 24 jam bila ada compute unit yang cukup). Jadi anggap Colab sebagai alat praktik, bukan solusi untuk tugas skala besar.

Gambar anatomi antarmuka Colab (ilustrasi orisinal):

<picture>
  <source srcset="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/anatomi-colab.webp" type="image/webp">
  <img src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/anatomi-colab.svg" alt="Ilustrasi anatomi antarmuka Google Colab: menu dan judul notebook, toolbar sel, sel kode dan tombol play, sel teks Markdown, sidebar dengan Secrets dan Files, daftar isi, status runtime, serta tombol Share.">
</picture>

*Ilustrasi orisinal: delapan bagian penting antarmuka Colab; tampilannya bisa berubah.*

Di balik antarmuka ada **lab komputer**. Foto berikut menunjukkan suasana laboratorium komputer (sumber [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Computer_Lab_Baraboo.jpg), lisensi [CC0](https://creativecommons.org/publicdomain/zero/1.0/)):

![Foto laboratorium komputer University of Wisconsin Platteville-Baraboo Sauk County; foto CC0 oleh JackFromWisconsin](/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/foto-lab-komputer.webp)

*Foto: "Computer Lab Baraboo" oleh JackFromWisconsin, sumber [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Computer_Lab_Baraboo.jpg), lisensi [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), diakses 2026-12-24. Foto menunjukkan laboratorium komputer, bukan bukti peristiwa di sekolah.*

## Kapan memakai Google Colab, bukan Python lokal?

Colab memang gratis untuk dicoba, tetapi ada kondisi di mana Python lokal lebih tepat. Ilustrasi panduan keputusan (orisinal):

<picture>
  <source srcset="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/panduan-memilih-colab.webp" type="image/webp">
  <img src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/panduan-memilih-colab.svg" alt="Ilustrasi keputusan: tiga pertanyaan untuk memilih Colab atau Python lokal, perbandingan kelebihan, dan panduan memilih runtime CPU, GPU, atau TPU.">
</picture>

*Ilustrasi orisinal: penerima keputusan sederhana; lihat sumber [Colab FAQ](https://research.google.com/colaboratory/faq.html) untuk batas yang berubah.*

Pertimbangannya:

- **Pakai Google Colab** bila: kamu butuh menjalankan Python di browser tanpa instalasi; semua kelas menggunakan perangkat sama; kamu ingin memakai GPU/TPU sesekali; kamu menyimpan pekerjaan di Drive; atau kamu ingin konsisten dengan kolaborasi antar siswa.
- **Pakai Python lokal** bila: komputermu sudah punya Python dan pustaka yang dibutuhkan; kamu butuh akses offline (tanpa internet) setelah instalasi; data sensitif tidak boleh keluar dari perangkat; atau kamu ingin mengontrol VM, file, dan lingkungan sepenuhnya.

Untuk artikel ini, kita memakai Colab dengan runtime CPU karena model pada data dummy 120 baris cukup ringan untuk CPU.

## AI-First Colab: Gemini dan Data Science Agent

Colab kini menyediakan fitur AI yang aktif secara default untuk pengguna yang memenuhi syarat (akun Google umur **18+** dan locale yang didukung). Fitur-fitur berikut sudah terverifikasi di [FAQ Colab](https://research.google.com/colaboratory/faq.html):

- **Gemini spark icon** di footer notebook: buka panel chat untuk menanyakan, membuat kode, mengubah kode antar sel, dan memperbaiki error.
- **Iterative querying**: dialog berkomunikasi untuk membuat kode, menjelaskan konsep, dan memperbaiki error.
- **Code transformation**: ubah atau refaktorisasi kode di notebook dengan deskripsi alami.
- **Data Science Agent (DSA)**: agen autonom yang dapat membuat rencana, mengeksekusi kode, dan melaporkan temuan dari tujuan tinggi (mis. "analisis kolom ini").
- AI tidak boleh menggantikan peninjauan manusia: pengguna tetap harus meninjau, menguji, dan memvalidasi kode yang dihasilkan.

Batasan penting:

- Akses Colab AI **tidak memiliki akses oleh default** ke Google Drive files atau user secrets. AI hanya bisa mengakses data melalui kode yang kamu minta secara eksplisit.
- Saat memakai fitur AI, Google mengumpulkan prompt, kode terkait, output, dan feedback. Reviewer internal Google mungkin membaca dan memproses data tersebut. Jangan masukkan data sensitif atau pribadi (nama, NISN, nilai siswa nyata) ke fitur AI.

## Setup di Colab

Tangkapan layar berikut diambil dari halaman publik Colab tanpa login; digunakan untuk edukasi dan status merek Google bisa berubah.

![Tangkapan layar beranda Colab: kolom "New notebook", "Upload notebook", contoh notebook, What's new, dan Downloads](/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/screenshot-beranda-colab.webp)

*Tangkapan layar: beranda Colab yang menampilkan "New notebook", "Upload notebook", contoh notebook, What's new, dan Downloads. Sumber: [Google Colab](https://colab.research.google.com) (tangkapan oleh penulis), diakses 2026-12-24. Tampilan dapat berubah.*

Langkah:

1. Buka [colab.research.google.com](https://colab.research.google.com) dan masuk dengan akun Google yang disetujui sekolah.
2. Buat notebook baru (**New notebook**) atau unggah notebook dari file (`File → Upload notebook`).
3. Pilih sel kode atau teks; teks (Markdown) hanya berfungsi untuk menjelaskan.
4. Hubungkan runtime: **Runtime → Connect** (ikon koneksi di bilah atas). Pilih runtime **CPU** untuk latihan ini; runtime **GPU** dan **TPU** tersedia bila ketersediaan memungkinkan dan berubah sewaktu-waktu.

![Tangkapan layar antarmuka notebook "Welcome To Colab": menu File/Edit/View/Insert/Runtime/Tools/Help, sel kode dan teks, tombol Share dan Sign in](/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/screenshot-antarmuka-colab.webp)

*Tangkapan layar: antarmuka notebook Colab yang menampilkan menu File/Edit/View/Insert/Runtime/Tools/Help, sel kode dan teks, serta tombol Share dan Sign in. Sumber: [Welcome To Colab notebook](https://colab.research.google.com/notebooks/welcome.ipynb) (tangkapan oleh penulis), diakses 2026-12-24. Tampilan dapat berubah.*

Menguji lingkungan: jalankan sel cek lingkungan (diunduh template notebook) untuk mencetak versi Python, pandas, dan scikit-learn. Jika sebuah pustaka belum tersedia, instal dengan `!pip install <paket>` atau lewat menu **Runtime → Install packages**.

## Praktik: klasifikasi dengan scikit-learn

Artikel ini memakai data dummy 120 baris (`data-belajar-dummy.csv`: `siswa_id`, `jam_belajar`, `kehadiran`, `tugas_selesai`, `lulus`) dan template notebook yang sudah disiapkan. Semua kode berjalan di Colab dengan pustaka scikit-learn; kita verifikasi hasil dengan eksekusi kode (scikit-learn 1.9.1, akses 2026-12-24).

Unduhan template dan data:

- [`template-notebook-python-ai-id.ipynb`](/files/google-colab/template-notebook-python-ai-id.ipynb)
- [`template-notebook-python-ai-en.ipynb`](/files/google-colab/template-notebook-python-ai-en.ipynb)
- [`data-belajar-dummy.csv`](/files/google-colab/data-belajar-dummy.csv)

Peta sel template notebook (ilustrasi orisinal):

<picture>
  <source srcset="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/peta-sel-template.webp" type="image/webp">
  <img src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/peta-sel-template.svg" alt="Ilustrasi peta 18 sel notebook: 9 sel teks dan 9 sel kode, dikelompokkan menjadi langkah sel.">
</picture>

*Ilustrasi orisinal: satu notebook, satu alur; variabel diwariskan antar sel selama runtime terhubung.*

Alur kerja (ilustrasi orisinal):

<picture>
  <source srcset="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/alur-belajar.webp" type="image/webp">
  <img src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/alur-belajar.svg" alt="Ilustrasi enam langkah: buka dan salin notebook, connect dan kenali sel, muat data dummy, pisahkan data, baca hasil dan perbaiki error, lalu simpan dan bagikan dengan aman.">
</picture>

*Ilustrasi orisinal: alokasi waktu saran untuk praktik inti; sesuaikan dengan kondisi kelas.*

Langkah singkat:

1. Muat data dummy (sel "Muat data dummy").
2. Periksa kualitas data (sel "Periksa kualitas data").
3. Eksplorasi singkat (sel "Eksplorasi singkat").
4. Pisahkan data: `train_test_split(X, y, test_size=0.2, random_state=42)` → 96 baris latih, 24 baris uji.
5. Latih model `LogisticRegression(max_iter=1000)`.
6. Evaluasi: akurasi, baseline, confusion matrix, dan laporan klasifikasi pada data uji.

Hasil yang diharapkan (dengan data dummy dan seed `42`):

| Ukuran | Nilai |
|---|---|
| Data | 120 baris × 5 kolom, 0 nilai kosong |
| Latih / uji | 96 / 24 |
| Akurasi | 0,917 (22 dari 24 benar) |
| Baseline | 0,625 (15 dari 24) |
| Confusion matrix | `[[9, 0], [2, 13]]` |
| Koefisien utama | `jam_belajar` 1,661; `kehadiran` 0,098; `tugas_selesai` 1,578 |

Angka-angka ini berasal dari eksekusi notebook pada data dummy; bila versi pandas/scikit-learn di Colab berubah, angka koefisien bisa sedikit berbeda, tetapi struktur alur dan strategi evaluasi tetap sama.

Prediksi pada tiga profil baru (dari sel "Uji prediksi data baru"):

| Profil (jam, kehadiran, tugas) | Prediksi | Peluang lulus |
|---|---|---|
| (6, 90, 8) | Lulus | ≈ 0,979 |
| (4, 80, 4) | Belum lulus | ≈ 0,001 |
| (8, 95, 9) | Lulus | ≈ 1,000 |

Karena model hanya melihat data latih (96 baris), prediksi di atas bukan kesimpulan pasti tentang "siswa baru"; ia adalah keluaran model dari fitur yang diberikan.

## Menyimpan, berbagi, dan mengekspor notebook dengan aman

- **Simpan**: notebook Colab tersimpan di Google Drive secara otomatis (atau `File → Save a copy in Drive`).
- **Berbagi**: tombol **Share** di kolom kanan atas. Jika kamu membagikan notebook, isi notebook **seluruhnya ikut dibagikan**: teks, kode, output, dan komentar. VM dan library tidak ikut dibagikan. Untuk menyembunyikan output sel kode, aktifkan **Edit → Notebook settings → Omit code cell output when saving this notebook**.
- **Ekspor**: `File → Download` atau menu **⋮ → Download** → **Download .ipynb** untuk menyimpan notebook sebagai file `.ipynb`; notebook juga bisa diimpor dari GitHub.
- **Drive**: `from google.colab import drive; drive.mount('/content/drive')` membuat Drive tersedia di runtime. Mount hanya mendukung membaca, menulis, dan memindahkan file; tidak bisa mengubah pengaturan berbagi atau metadata.
- **Secrets**: `from google.colab import userdata` lalu `userdata.get('NAMA_RAHSIA')`. Nama secret tidak boleh mengandung spasi. Jika secret tidak ada, Colab menaikan `SecretNotFoundError`; jika notebook tidak punya akses, `NotebookAccessError`; dan saat di luar UI Colab, `TimeoutException`.

## Tips lab guru

- Fokus pada satu alur (muat → pisah → latih → evaluasi) agar kelas tidak kewalahan.
- Gunakan runtime CPU untuk latihan model pada data kecil; biarkan siswa memilih GPU hanya bila ada proyek khusus.
- Beri template notebook dan data CSV; siswa cukup menjalankan sel tanpa menulis semua kode dari nol.
- Diskusikan interpretasi hasil: akurasi 0,917 dan baseline 0,625 tidak sama; prediksi pada profil baru tidak harus disimpulkan sebagai kepastian.
- Tekankan aturan data: semua data dummy; jangan mengganti dengan nama, NISN, atau nilai siswa nyata.

## Kesalahan umum

| Kesalahan | Akibat | Perbaikan |
|---|---|---|
| Runtime belum terhubung | Sel kode tidak bisa dijalankan | Klik **Connect** / **Runtime → Connect** |
| Runtime terputus saat idle | Variabel hilang saat dijalankan ulang | Jalankan ulang dari sel pertama; simpan di Drive |
| Menggunakan sel teks untuk kode | Kode tidak dijalankan | Pastikan sel bengkok (kode), bukan sel teks |
| `ModuleNotFoundError: No module named 'pandas'` | Pustaka tidak terpasang | Instal via `!pip install pandas` atau menu Runtime → Install packages |
| Salah membaca akurasi | Skor tampak buruk padahal baik | Baca akurasi, baseline, confusion matrix, dan classification report sekaligus |
| Menghitung baseline dengan model | Angka baseline tidak adil | Baseline = nilai tertinggi tanpa model (0,625 pada data ini) |
| Menyalahgunakan output saat membagikan | Output sensitif ikut terkirim | Aktifkan "Omit code cell output when saving" bila tidak ingin output dibagikan |

## Etika, privasi, dan keamanan data

Mengolah data sekolah berarti mungkin menyentuh **data pribadi**. Undang-Undang No. 27 Tahun 2022 tentang Pelindungan Data Pribadi mengatur pemrosesan data pribadi, termasuk kewajiban memakai data sesuai tujuan, membatasi pengumpulan, dan menjaga keamanannya. Prinsip praktis untuk praktik Colab:

- **Pakai data dummy atau agregat.** Nama, NISN, nilai individu, kehadiran per tanggal, foto, dan kondisi kesehatan siswa tidak boleh dimasukkan ke notebook, dashboard, atau tautan publik.
- **Minimalkan data.** Ambil hanya kolom yang diperlukan. Gunakan kode anonim (seperti `S001`) jika identitas tidak dibutuhkan.
- **Minta izin dan ikuti kebijakan sekolah.** Data nyata hanya boleh diakses pihak berwenang sesuai prosedur sekolah.
- **Hati-hati fitur AI di Colab.** Jangan masukkan data sensitif ke Gemini atau Data Science Agent; Google mengumpulkan prompt, kode, output, dan feedback, dan reviewer internal Google dapat memprosesnya.
- **Batasi berbagi.** Membagikan notebook membagikan isi notebook; pilih opsi "Omit code cell output" bila output tidak ingin dibagikan.

Data dalam artikel ini—120 baris dummy, 5 kolom, dan model pada data dummy—seluruhnya **dummy dan sintetis**. Tidak ada siswa nyata yang direpresentasikan.

## Video demo lokal

<video controls muted loop playsinline preload="metadata" poster="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/demo-colab-ai-poster.webp" style="width:100%; max-width:720px; display:block; border-radius:12px; margin:0 auto;">
  <source src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/demo-colab-ai.mp4" type="video/mp4">
  Browser kamu tidak mendukung pemutar video HTML5. <a href="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/demo-colab-ai.mp4">Unduh video demo</a>.
</video>

*Video demo (animasi orisinal, tanpa suara): satu alur dari muat data dummy, pisah 96/24, latih model, evaluasi akurasi 91,7%, dan prediksi tiga profil baru. Semua angka dihitung dari `data-belajar-dummy.csv`; data dummy sintetis.*

## Video lanjasan

Ingin melihat Colab dari sisi tim Google dan komunitas? Empat video berikut berisi konteks tambahan; cek langkahnya dengan dokumentasi resmi yang sudah tercantum di sumber.

[Supercharge Your Workflows with AI-First Colab](https://www.youtube.com/watch?v=SThT9rw0sPU)

*Video Google for Developers (459 dtk, 9 Oktober 2025, bahasa Inggris) via YouTube; diakses 2026-12-24. Menunjukkan fitur AI di Colab.*

[Upgrading Colab: Pro, Pro+, and Enterprise](https://www.youtube.com/watch?v=tZAu76U9NG8)

*Video Google Cloud Tech (202 dtk, 11 Februari 2025, bahasa Inggris) via YouTube; diakses 2026-12-24. Membahas rencana berbayar dan batas free tier.*

[Get started with Google Colaboratory (Coding TensorFlow)](https://www.youtube.com/watch?v=inN8seMm7UI)

*Video TensorFlow (190 dtk, 30 Januari 2019, bahasa Inggris) via YouTube; diakses 2026-12-24. Mengenal Colab untuk pemula.*

[Cara Menggunakan Google Colab - Kelas Data Science - Python #01](https://www.youtube.com/watch?v=E_hNf-fmRTw)

*Video HaloTech Academy (922 dtk, 19 November 2026, bahasa Indonesia) via YouTube; diakses 2026-12-24. Bukan kanal resmi Google; cocok sebagai pembanding.*

## Unduhan dan lembar kerja

Semua berkas praktik tersedia untuk diunduh:

- [`data-belajar-dummy.csv`](/files/google-colab/data-belajar-dummy.csv) — 120 baris data dummy (5 kolom).
- [`template-notebook-python-ai-id.ipynb`](/files/google-colab/template-notebook-python-ai-id.ipynb) — template notebook (ID).
- [`template-notebook-python-ai-en.ipynb`](/files/google-colab/template-notebook-python-ai-en.ipynb) — versi bahasa Inggris dari template yang sama.
- [Lembar kerja siswa — Bahasa Indonesia](/files/google-colab/lembar-kerja-google-colab-id.md) — kegiatan 1–5, tabel pengamatan, dan daftar periksa.
- [Student worksheet — English](/files/google-colab/google-colab-worksheet-en.md) — versi bahasa Inggris dari lembar kerja siswa.
- [Kunci guru — Bahasa Indonesia](/files/google-colab/kunci-guru-google-colab-id.md) — kunci jawaban, rencana pembelajaran, miskonsepsi, dan diferensiasi.

## Latihan dan refleksi

1. Jelaskan dengan bahasa sendiri perbedaan antara Colab, Python lokal, dan runtime CPU/GPU/TPU.
2. Ubah `test_size` dari `0.2` menjadi `0.5`, lalu bandingkan akurasi dan baseline. Apa yang berubah dan mengapa?
3. Buat tiga profil baru dengan nilai berbeda. Tentukan prediksi dan peluang lulus, lalu jelaskan keterbatasan prediksi tersebut.
4. Aktifkan opsi "Omit code cell output" dan bagikan notebook ke teman. Apa yang berubah dan apa yang tidak ikut berbagi?
5. **Etika:** temanmu menempelkan tautan notebook berisi nama dan nilai siswa nyata ke grup kelas. Apa risikonya, dan langkah apa yang harus segera dilakukan?

## Ringkasan

- Google Colab menjalankan notebook Python di browser dengan runtime di cloud, tanpa instalasi di komputer.
- Colab menyimpan notebook di Drive; berbagi notebook membagikan isi notebook, dan VM tidak ikut berbagi.
- Untuk latihan model pada data dummy, runtime CPU sudah cukup; model `LogisticRegression` mencapai akurasi 0,917 (22/24) dengan baseline 0,625 (15/24).
- Prediksi pada profil baru memberi gambaran keluaran model, bukan kepastian tentang individu.
- Batas Colab (resource tidak dijamin, idle timeout, batas 12 jam pada tier gratis) harus dipahami sebelum menugaskan tugas.

> **Catatan untuk guru (Perlu verifikasi):** alokasi waktu resmi untuk mata pelajaran Koding dan KA di SMA kelas 11 perlu dicek dengan kebijakan sekolah (Naskah Akademik menyebutkan 2 jam per minggu dengan kenaikan bertahap). Rincian bab dan halaman buku teks Informatika Kelas XI belum diverifikasi; kaitkan praktik ini dengan elemen Algoritma dan Pemrograman (AP) dan periksa capaian resmi pada buku teks terbitan Kemendikdasmen.

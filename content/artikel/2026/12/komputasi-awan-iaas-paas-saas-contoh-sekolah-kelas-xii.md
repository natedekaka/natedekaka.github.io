---
title: "Komputasi Awan: IaaS, PaaS, SaaS dan Contohnya di Sekolah"
date: 2026-12-25
publishedAt: "2026-12-25T04:41:00Z"
description: "Materi Informatika Kelas XII (SK): memahami komputasi awan dan perbedaan IaaS, PaaS, SaaS—tanggung jawab pengguna vs penyedia, contoh layanan di sekolah, serta hal yang perlu diperhatikan."
kelas: "XII"
elemen: "SK"
topik: ["komputasi-awan"]
tags: ["informatika-sma", "kelas-xii", "sk", "komputasi-awan", "cloud-computing", "iaas", "paas", "saas"]
sumber:
  - nama: "NIST - The NIST Definition of Cloud Computing (SP 800-145)"
    url: "https://csrc.nist.gov/pubs/sp/800/145/final"
    catatan: "sumber primer; definisi cloud computing, SaaS/PaaS/IaaS; akses 2026-12-25"
  - nama: "Google Cloud - PaaS vs. IaaS vs. SaaS vs. CaaS"
    url: "https://cloud.google.com/learn/paas-vs-iaas-vs-saas"
    catatan: "pelengkap; perbandingan model layanan cloud; akses 2026-12-25"
  - nama: "AWS - Types of Cloud Computing"
    url: "https://aws.amazon.com/types-of-cloud-computing/"
    catatan: "pelengkap; penjelasan IaaS/PaaS/SaaS; akses 2026-12-25"
image: "/images/artikel/komputasi-awan-iaas-paas-saas-contoh-sekolah-kelas-xii/cover.svg"
draft: false
---

Saat kamu membuka email sekolah di browser, mengerjakan dokumen bersama secara online, atau menyimpan file di penyimpanan cloud, kamu sedang memakai **komputasi awan**. Kamu tidak perlu punya server sendiri di rumah—cukup perangkat dan koneksi internet.

Di materi ini, kita bahas konsep komputasi awan dan tiga model layanan utamanya: **IaaS, PaaS, dan SaaS**, lengkap dengan contoh yang dekat dengan dunia sekolah.

![Komputasi Awan: IaaS, PaaS, SaaS dan Contohnya di Sekolah](/images/artikel/komputasi-awan-iaas-paas-saas-contoh-sekolah-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan pengertian komputasi awan (cloud computing) dengan bahasa sederhana.
- Membedakan model layanan **IaaS**, **PaaS**, dan **SaaS**.
- Menjelaskan pembagian tanggung jawab antara pengguna dan penyedia cloud.
- Memberi contoh penerapan IaaS/PaaS/SaaS di lingkungan sekolah.
- Menyebutkan keuntungan dan hal yang perlu diperhatikan saat memakai layanan cloud.

## 1. Apa itu komputasi awan?

**Komputasi awan (cloud computing)** adalah model penyediaan sumber daya komputasi (seperti server, penyimpanan, jaringan, dan aplikasi) melalui internet secara *on-demand* (sesuai kebutuhan). Pengguna bisa memakai sumber daya tersebut tanpa harus mengelola infrastruktur fisik sendiri secara langsung.

Inti praktisnya:

- **Lewat internet**: akses dari laptop/HP selama ada koneksi.
- **On-demand**: dipakai saat dibutuhkan.
- **Sumber daya bersama/terkelola**: penyedia mengelola infrastruktur di balik layanan.
- **Skala fleksibel**: kapasitas bisa naik/turun sesuai kebutuhan (tergantung layanan).

Bandingkan dengan *on-premise* (server sendiri di sekolah/rumah): semua perangkat, listrik, perawatan, keamanan fisik, dan konfigurasi ditangani sendiri.

## 2. Tiga model layanan: IaaS, PaaS, SaaS

### 2.1 IaaS (Infrastructure as a Service)

**IaaS** menyediakan infrastruktur komputasi dasar lewat cloud: misalnya mesin virtual (VM), penyimpanan, dan jaringan.

- **Penyedia mengelola:** pusat data, hardware, virtualisasi, jaringan dasar.
- **Pengguna mengelola:** sistem operasi, konfigurasi, aplikasi, dan data (tergantung layanan).
- **Cocok untuk:** admin/tim IT yang butuh kontrol lebih besar.

**Analogi:** seperti menyewa "komputer/server kosong" di internet, lalu kamu pasang dan atur sendiri isinya.

### 2.2 PaaS (Platform as a Service)

**PaaS** menyediakan platform siap pakai untuk mengembangkan, menjalankan, dan mengelola aplikasi.

- **Penyedia mengelola:** infrastruktur + sistem operasi/runtime/platform.
- **Pengguna mengelola:** aplikasi dan data (umumnya).
- **Cocok untuk:** pengembang yang ingin fokus membuat aplikasi tanpa repot mengurus server.

**Analogi:** seperti menyewa "dapur yang sudah lengkap" — kamu fokus memasak (membuat aplikasi), bukan membangun dapurnya.

### 2.3 SaaS (Software as a Service)

**SaaS** menyediakan aplikasi siap pakai yang bisa langsung digunakan lewat browser/aplikasi.

- **Penyedia mengelola:** hampir seluruh stack (aplikasi, platform, infrastruktur).
- **Pengguna mengelola:** akun, data milik sendiri, dan pengaturan yang tersedia.
- **Cocok untuk:** pengguna akhir yang butuh langsung pakai.

**Analogi:** seperti memakai aplikasi "siap jadi" — tinggal login dan pakai.

## 3. Perbandingan IaaS vs PaaS vs SaaS

![Perbandingan tanggung jawab pada On-Premise, IaaS, PaaS, dan SaaS](/images/artikel/komputasi-awan-iaas-paas-saas-contoh-sekolah-kelas-xii/perbandingan-iaas-paas-saas.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate. Pembagian tanggung jawab bisa bervariasi tergantung layanan/kontrak.*

| Aspek | IaaS | PaaS | SaaS |
|---|---|---|---|
| Yang disediakan | Infrastruktur virtual | Platform + infrastruktur | Aplikasi siap pakai |
| Kontrol pengguna | Paling tinggi | Menengah | Paling rendah |
| Kemudahan pakai | Perlu kemampuan teknis | Untuk pengembang | Paling mudah |
| Contoh umum | VM, storage cloud | Platform deploy app | Email, dokumen online, LMS |
| Contoh di sekolah | VM untuk lab/simulasi server | Hosting proyek web siswa | Email sekolah, dokumen kolaboratif, LMS |

> Catatan: contoh nama produk bisa berbeda antar sekolah/vendor. Fokus pahami model layanannya, bukan mereknya.

## 4. Contoh di sekolah

### Contoh SaaS (paling sering ditemui)

- **Email sekolah**: guru/siswa login lewat browser.
- **Dokumen kolaboratif**: ngetik bersama, simpan otomatis di cloud.
- **LMS (Learning Management System)**: pengumpulan tugas, materi, nilai.
- **Form/kuis online**: membuat kuis tanpa mengelola server.

Mengapa ini SaaS? Karena pengguna langsung memakai aplikasinya; pengelolaan server/aplikasi ditangani penyedia.

### Contoh PaaS

- Siswa kelas XII mengerjakan proyek web, lalu **deploy** ke platform yang sudah menyediakan runtime/database.
- Guru ingin siswa fokus ke kode aplikasi, bukan setup server dari nol.

Mengapa ini PaaS? Karena ada platform siap pakai untuk menjalankan aplikasi.

### Contoh IaaS

- Lab informatika butuh **mesin virtual** untuk latihan sistem operasi/jaringan.
- Sekolah/organisasi butuh server uji sementara tanpa membeli hardware fisik.

Mengapa ini IaaS? Karena yang disewa infrastruktur dasarnya, lalu diatur sendiri sesuai kebutuhan.

## 5. Kapan memilih yang mana?

| Kebutuhan | Model yang cenderung cocok |
|---|---|
| Ingin langsung pakai aplikasi | SaaS |
| Ingin membuat/deploy aplikasi tanpa urus server | PaaS |
| Butuh kontrol penuh atas OS/server virtual | IaaS |
| Tim non-teknis, butuh cepat | SaaS |
| Tim IT/developer, butuh fleksibilitas | PaaS/IaaS |

Dalam praktik, sekolah bisa memakai kombinasi: SaaS untuk email/dokumen, PaaS untuk proyek aplikasi, IaaS untuk lab tertentu.

## 6. Keuntungan dan hal yang perlu diperhatikan

### Keuntungan

- Akses dari mana saja (dengan internet).
- Tidak harus beli/kelola semua hardware sendiri.
- Skalabilitas lebih mudah (naik/turun sesuai kebutuhan).
- Kolaborasi lebih cepat (terutama SaaS).

### Hal yang perlu diperhatikan

- **Koneksi internet:** tanpa internet, akses bisa terganggu.
- **Privasi & keamanan data:** pahami siapa pemilik data, izin akses, dan kebijakan layanan.
- **Biaya jangka panjang:** biaya langganan/pemakaian perlu dipantau.
- **Ketergantungan vendor (lock-in):** pindah layanan bisa tidak mudah.
- **Tanggung jawab bersama:** meski cloud, pengguna tetap bertanggung jawab atas data/akun/pengaturan (terutama password dan izin akses).

## 7. Kesalahan umum

- Mengira semua cloud itu sama (padahal IaaS/PaaS/SaaS berbeda).
- Mengira cloud selalu gratis (banyak yang berbayar/berbatas).
- Mengira data otomatis aman tanpa pengaturan (izin akses dan password tetap penting).
- Memilih IaaS padahal kebutuhan hanya aplikasi siap pakai (terlalu rumit).
- Menaruh data pribadi/sensitif ke layanan tanpa mengecek kebijakan dan izin.

## 8. Video pembelajaran

[#MakelTEasy Vol 8.2: IaaS vs PaaS vs SaaS | Cloud untuk Bisnis](https://www.youtube.com/watch?v=0FjcMt1Z6wo)

[01 Apa itu Cloud Computing | Belajar Cloud Computing bersama AWS Indonesia | Petra Novandi Barus](https://www.youtube.com/watch?v=ehL5xb6DUcQ)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-25. Judul/penyedia/ketersediaan dapat berubah. Video dipilih karena relevan dengan konsep cloud computing dan perbedaan IaaS/PaaS/SaaS.

## 9. Ceklist pemahaman

- [ ] Saya bisa menjelaskan komputasi awan dengan kalimat sendiri.
- [ ] Saya bisa membedakan IaaS, PaaS, dan SaaS.
- [ ] Saya bisa menyebutkan contoh IaaS/PaaS/SaaS di sekolah.
- [ ] Saya bisa menjelaskan siapa yang mengelola apa (penyedia vs pengguna).
- [ ] Saya bisa menyebutkan minimal 2 risiko/hal yang perlu diperhatikan.

## 10. Latihan singkat

1. Kelompokkan layanan berikut ke IaaS, PaaS, atau SaaS: email sekolah, VM lab, platform deploy web. Jelaskan alasannya.
2. Jika sekolah ingin siswa langsung mengumpulkan tugas online tanpa mengelola server, model mana yang paling cocok?
3. Jika tim IT ingin menguji server Linux untuk praktikum jaringan, model mana yang lebih cocok?
4. Sebutkan 2 data yang **tidak boleh** kamu unggah sembarangan ke layanan cloud.

## Ringkasan

Komputasi awan adalah model pemakaian sumber daya komputasi lewat internet secara sesuai kebutuhan. Tiga model layanan utamanya adalah **IaaS** (infrastruktur), **PaaS** (platform), dan **SaaS** (aplikasi). Perbedaannya terlihat dari seberapa banyak bagian yang dikelola penyedia vs pengguna. Di sekolah, SaaS paling sering dipakai untuk email/dokumen/LMS, sedangkan PaaS/IaaS berguna untuk proyek aplikasi dan lab teknis. Meski praktis, penggunaan cloud tetap perlu memperhatikan internet, biaya, privasi, dan keamanan akun/data.

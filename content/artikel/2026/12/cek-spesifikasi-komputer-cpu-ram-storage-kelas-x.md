---
title: "Cek Spesifikasi Komputer Sendiri: CPU, RAM, dan Storage yang Terpasang"
date: 2026-12-27
publishedAt: "2026-12-27T20:00:00Z"
description: "Tutorial praktik Kelas X mengecek spesifikasi komputer: teori CPU, RAM, storage, lalu praktik membuka Settings/Task Manager dan mencatat spesifikasi perangkat."
kelas: "X"
elemen: "TIK"
topik: ["sistem-komputer", "hardware", "literasi-digital"]
tags: ["informatika-sma", "kelas-x", "cpu", "ram", "storage", "spesifikasi-komputer", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase E"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "sumber resmi; Fase E (Kelas X) mencakup pemahaman sistem komputer/TIK; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Microsoft Support - Find information about your Windows device"
    url: "https://support.microsoft.com/en-us/windows/find-information-about-your-windows-device-a66d52c8-3323-44fd-8f34-a9497bb935e1"
    catatan: "panduan resmi Microsoft; cara melihat spesifikasi perangkat Windows; akses 2026-12-27"
  - nama: "GCFGlobal - Inside a Computer"
    url: "https://edu.gcfglobal.org/en/computerbasics/inside-a-computer/1/"
    catatan: "sumber edukasi kredibel; pengenalan komponen komputer (CPU, RAM, storage); akses 2026-12-27"
image: "/images/artikel/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x/cover.svg"
draft: false
---

Sebelum install aplikasi berat atau mengeluh "laptop lemot", ada langkah dasar yang sering terlupakan: **cek dulu spesifikasi komputermu**.

Tutorial ini menjelaskan teori singkat CPU, RAM, dan storage, lalu praktik mengecek spesifikasi lewat Settings/Task Manager dan mencatatnya.

![Ilustrasi CPU, RAM, dan storage](/images/artikel/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan fungsi dasar CPU, RAM, dan storage.
- Mengecek spesifikasi komputer melalui Settings dan Task Manager.
- Mencatat spesifikasi perangkat dengan benar.
- Membaca arti angka spesifikasi (GB, GHz, core).

## Prasyarat

- Memiliki laptop/PC (Windows direkomendasikan untuk langkah utama).
- Bisa membuka menu Settings.

## Alat & bahan

- Laptop/PC.
- Aplikasi bawaan: **Settings** dan **Task Manager** (Windows).
- Catatan (Notepad/Word/kertas).

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 15–25 menit.
- Tingkat: pemula (Kelas X).

## Teori dasar

**Spesifikasi komputer** adalah informasi tentang komponen dan kemampuan perangkat.

| Komponen | Fungsi sederhana | Satuan umum | Contoh |
|---|---|---|---|
| **CPU (processor)** | "Otak" yang memproses instruksi/perhitungan | GHz, core/thread | AMD Ryzen 3, 4 CPU (2 core/4 thread) |
| **RAM (memory)** | Memori kerja sementara saat aplikasi berjalan | GB | 8 GB, 16 GB |
| **Storage (penyimpanan)** | Tempat menyimpan file & sistem jangka panjang | GB/TB | SSD 512 GB, HDD 1 TB |
| **GPU (grafis)** | Mengolah tampilan/grafis (sekilas) | - | Intel/AMD/NVIDIA |

**Kenapa penting?**
- Mengetahui apakah aplikasi/game bisa berjalan.
- Memahami penyebab lambat (RAM kecil, storage penuh, CPU berat).
- Jadi dasar saat upgrade atau membeli perangkat.

![Diagram peran CPU, RAM, dan storage](/images/artikel/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x/diagram-cpu-ram-storage.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

![Foto hard disk laptop (contoh perangkat storage nyata)](/images/artikel/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x/foto-laptop-hard-drive.jpg)

*Foto: hard disk laptop (contoh perangkat storage nyata). Sumber: Evan-Amos/Wikimedia Commons, [Laptop-hard-drive-exposed](https://commons.wikimedia.org/wiki/File:Laptop-hard-drive-exposed.jpg), lisensi [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), akses 2026-12-27.*

## Langkah-langkah

### Langkah 1 — Cek lewat Settings (Windows)

**Lakukan:**
1. Buka **Start** → **Settings**.
2. Masuk ke **System** → **About**.
3. Catat informasi penting:
   - *Device specifications*: Processor, Installed RAM, System type.
   - *Windows specifications*: edisi/versi (opsional).

**Hasil yang diharapkan:** Kamu melihat CPU dan RAM terpasang.

### Langkah 2 — Cek lewat Task Manager

**Lakukan:**
1. Tekan **Ctrl + Shift + Esc** untuk membuka **Task Manager**.
2. Klik tab **Performance** (ikon grafik).
3. Klik **CPU**: lihat nama CPU, kecepatan dasar (GHz), core/logical processors.
4. Klik **Memory**: lihat total RAM, yang terpakai, dan tersedia.
5. Klik **Disk**: lihat jenis/kapasitas disk (SSD/HDD).

**Hasil yang diharapkan:** Kamu melihat detail penggunaan dan komponen secara real-time.

### Langkah 3 — Cek storage

**Lakukan:**
1. Buka **File Explorer** → **This PC**.
2. Lihat drive (mis. `C:`) kapasitas total dan sisa ruang.
3. Atau buka **Settings > System > Storage** untuk rincian pemakaian.

**Hasil yang diharapkan:** Kamu tahu kapasitas storage dan sisa ruang.

### Langkah 4 — (Opsional) Cek via command/terminal

**Windows (PowerShell/Command Prompt):**
```powershell
systeminfo
```

**Linux (contoh):**
```bash
lscpu
free -h
lsblk -d -o NAME,MODEL,SIZE,TYPE,ROTA
```

**Hasil yang diharapkan:** Kamu bisa melihat spesifikasi lewat teks/command.

![Contoh tangkapan layar hasil cek spesifikasi](/images/artikel/cek-spesifikasi-komputer-cpu-ram-storage-kelas-x/screenshot-cek-spesifikasi.png)

*Gambar: tangkapan layar contoh hasil cek spesifikasi (karya sendiri, diambil 2026-12-27, contoh perangkat Linux/terminal). Tampilan dan nilai berbeda di tiap perangkat.*

### Langkah 5 — Catat spesifikasi

**Lakukan:** Isi tabel seperti ini:

| Komponen | Spesifikasi perangkatku |
|---|---|
| CPU | (contoh: AMD Ryzen 3 3250U, 2 core / 4 thread) |
| RAM | (contoh: 8 GB) |
| Storage | (contoh: SSD NVMe 512 GB) |
| Sistem operasi | (contoh: Windows 11 / Linux) |

**Hasil yang diharapkan:** Kamu punya catatan spesifikasi sendiri.

## Verifikasi hasil

- [ ] Kamu bisa menyebut nama CPU.
- [ ] Kamu tahu total RAM (GB).
- [ ] Kamu tahu kapasitas storage dan sisa ruang.
- [ ] Kamu bisa membedakan CPU, RAM, dan storage.
- [ ] Kamu sudah mencatat spesifikasi ke tabel.

## Troubleshooting / kesalahan umum

- **Gejala:** Bingung RAM "terpakai" vs "total". → **Penyebab:** melihat angka usage. → **Solusi:** lihat "Installed RAM"/"Total".
- **Gejala:** Storage terlihat kecil. → **Penyebab:** hanya lihat drive C:. → **Solusi:** cek semua drive/disk di Task Manager/Storage.
- **Gejala:** Angka beda (GB vs GiB). → **Penyebab:** satuan konversi berbeda. → **Solusi:** wajar beda sedikit; fokus ke angka utama.
- **Gejala:** Tidak tahu ini cepat/lambat. → **Penyebab:** belum ada pembanding. → **Solusi:** bandingkan dengan kebutuhan aplikasi.

## Tantangan lanjutan

1. Bandingkan spesifikasi laptopmu dengan teman (tanpa data pribadi).
2. Cek aplikasi yang paling banyak memakai RAM di Task Manager.
3. Cari kebutuhan minimal 1 aplikasi (mis. browser/editor) dan bandingkan dengan spekmu.
4. Catat kapan perlu upgrade RAM atau ganti ke SSD.

## Video pembelajaran

[EASY! How to Check PC Specs on Windows 11 (CPU, GPU, RAM) (Lifey Guy)](https://www.youtube.com/watch?v=QmLl5lVRUWs)

[How to Check your PC Specs [EASY] (How Do I David)](https://www.youtube.com/watch?v=Dq5--ynekbk)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- **CPU** memproses, **RAM** ruang kerja sementara, **Storage** penyimpanan jangka panjang.
- Di Windows, spesifikasi bisa dicek lewat **Settings > About** dan **Task Manager > Performance**.
- Mencatat spesifikasi membantu memahami performa dan kebutuhan aplikasi.
- Jangan hanya lihat satu angka: pahami CPU, RAM, dan storage bersama-sama.

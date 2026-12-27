---
title: "Kabel Jumper, VCC, dan GND: Jalur Daya dalam Rangkaian"
date: 2026-12-27
publishedAt: "2026-12-27T10:00:00Z"
description: "Tutorial praktik Kelas XII memahami kabel jumper, VCC/5V, dan GND: membuat jalur daya rapi di breadboard Wokwi, distribusi daya ke LED, dan troubleshooting."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "elektronika-dasar", "wokwi"]
tags: ["informatika-sma", "kelas-xii", "breadboard", "kabel-jumper", "vcc", "gnd", "arduino", "wokwi", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Arduino Docs - Arduino Uno Rev3"
    url: "https://docs.arduino.cc/hardware/uno-rev3/"
    catatan: "dokumentasi resmi Arduino; referensi pin daya (5V, 3.3V, GND); akses 2026-12-27"
  - nama: "Wokwi Docs - Breadboard"
    url: "https://docs.wokwi.com/parts/wokwi-breadboard"
    catatan: "dokumentasi resmi Wokwi; komponen breadboard; akses 2026-12-27"
  - nama: "Science Buddies - How to Use a Breadboard"
    url: "https://www.sciencebuddies.org/science-fair-projects/references/how-to-use-a-breadboard"
    catatan: "sumber edukasi kredibel; power rails dan wiring; akses 2026-12-27"
  - nama: "SparkFun Learn - How to Use a Breadboard"
    url: "https://learn.sparkfun.com/tutorials/how-to-use-a-breadboard/all"
    catatan: "sumber edukasi kredibel; jalur daya breadboard; akses 2026-12-27"
image: "/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/cover.svg"
draft: false
---

Rangkaian elektronik yang “jalan” bukan cuma soal kode. Kabel juga harus benar: mana yang membawa daya, mana yang jadi jalur kembali. Tiga istilah yang paling sering muncul adalah **kabel jumper**, **VCC (tegangan positif)**, dan **GND (ground)**.

Tutorial ini membantu kamu merapikan jalur daya di breadboard Wokwi agar rangkaian mudah dipahami dan tidak berantakan.

![Ilustrasi kabel jumper, VCC, dan GND](/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan fungsi kabel jumper, VCC/5V, dan GND.
- Membuat jalur daya rapi di breadboard (rail + dan -).
- Menghubungkan lebih dari satu komponen ke jalur daya yang sama.
- Menghindari kesalahan umum koneksi daya.

## Prasyarat

- Sudah paham breadboard dan rangkaian LED + resistor.
- Sudah bisa menjalankan simulasi dasar di Wokwi.

## Alat & bahan

- Komputer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Board virtual: **Arduino Uno**.
- Komponen virtual: breadboard, 2 LED, 2 resistor 220Ω, kabel jumper.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 25–35 menit.
- Tingkat: pemula (Kelas XII).

## Konsep singkat

![Diagram perbedaan jumper, VCC, dan GND](/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/diagram-jumper-vcc-gnd.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

- **Kabel jumper**: kabel penghubung antar titik (pin, breadboard, komponen). Jenis umum: male-male, male-female, female-female.
- **VCC / 5V**: jalur tegangan positif/sumber daya. Pada Arduino Uno sering dipakai pin **5V** (atau 3.3V sesuai kebutuhan). “VCC” adalah istilah umum untuk tegangan suplai positif.
- **GND (Ground)**: referensi 0V / jalur kembali arus. Semua komponen yang perlu “kembali” ke sumber biasanya terhubung ke GND.

Kebiasaan baik (konvensi warna, bukan aturan listrik mutlak):
- **merah** untuk VCC/5V
- **hitam/biru tua** untuk GND

![Foto kabel jumper nyata](/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/foto-kabel-jumper.jpg)

*Foto: kabel jumper (contoh nyata). Sumber: oomlout (Flickr)/Wikimedia Commons, [A few Jumper Wires](https://commons.wikimedia.org/wiki/File:A_few_Jumper_Wires.jpg), lisensi [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), akses 2026-12-27.*

## Langkah-langkah

### Langkah 1 — Siapkan proyek Wokwi

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → proyek baru **Arduino Uno**.
2. Tambahkan breadboard, 2 LED, 2 resistor 220Ω.

**Hasil yang diharapkan:** Area kerja siap.

![Tangkapan layar proyek Arduino Uno di Wokwi](/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/screenshot-wokwi-arduino.png)

*Gambar: tangkapan layar proyek Arduino Uno di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Buat jalur daya di rail breadboard

**Lakukan:**
1. Hubungkan pin **5V** Arduino ke **rail +** (merah) breadboard pakai jumper merah.
2. Hubungkan pin **GND** Arduino ke **rail -** (biru/hitam) breadboard pakai jumper hitam.

**Hasil yang diharapkan:** Breadboard punya jalur daya utama yang rapi.

### Langkah 3 — Hubungkan LED pertama ke jalur daya

**Lakukan:**
1. Ambil daya dari rail + ke resistor → anoda LED.
2. Hubungkan katoda LED ke rail -.
3. (Alternatif) Jika ingin dikontrol pin, sambungkan lewat pin digital; tapi untuk latihan jalur daya ini, kita fokus ke distribusi VCC/GND yang rapi.

Untuk versi yang tetap bisa dikontrol kode, gunakan:
- pin 13 → resistor → anoda LED
- katoda LED → rail - (GND)

**Hasil yang diharapkan:** LED mendapat jalur GND yang rapi lewat rail.

### Langkah 4 — Tambah LED kedua dari rail yang sama

**Lakukan:**
1. Tambah LED kedua + resistor.
2. Hubungkan katoda LED kedua ke **rail - yang sama**.
3. Hubungkan anoda LED kedua lewat resistor ke pin lain (mis. pin 12) atau sumber yang sesuai.

Contoh kode dua LED:

```cpp
void setup() {
  pinMode(13, OUTPUT);
  pinMode(12, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  digitalWrite(12, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  digitalWrite(12, LOW);
  delay(500);
}
```

**Hasil yang diharapkan:** Dua LED bisa memakai rail GND yang sama; rangkaian lebih rapi.

![Diagram distribusi jalur daya di breadboard](/images/artikel/kabel-jumper-vcc-gnd-jalur-daya-rangkaian-kelas-xii/diagram-jalur-daya-breadboard.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### Langkah 5 — Cek kesalahan umum

**Lakukan:**
- Pastikan jumper 5V benar-benar ke rail +, bukan ke rail -.
- Pastikan GND ke rail -.
- Pastikan tidak ada kaki komponen nyasar ke baris yang salah.

**Hasil yang diharapkan:** Kamu bisa mendeteksi kesalahan jalur daya sebelum menyalahkan kode.

## Verifikasi hasil

- [ ] Rail + terhubung ke 5V, rail - terhubung ke GND.
- [ ] LED menyala sesuai rangkaian/kode.
- [ ] Kamu bisa menjelaskan beda VCC/5V, GND, dan jumper.
- [ ] Kamu paham manfaat rail daya untuk banyak komponen.

## Troubleshooting / kesalahan umum

- **Gejala:** Tidak ada yang menyala. → **Penyebab:** rail daya belum terhubung ke 5V/GND. → **Solusi:** cek jumper dari Arduino ke rail.
- **Gejala:** Rangkaian kacau. → **Penyebab:** warna/koneksi tidak konsisten. → **Solusi:** biasakan merah=5V/VCC, hitam=GND.
- **Gejala:** Satu LED nyala, lainnya tidak. → **Penyebab:** jalur komponen kedua salah baris. → **Solusi:** cek koneksi baris breadboard.
- **Gejala:** Komponen panas/rusak (hardware nyata). → **Penyebab:** salah sambung daya/short. → **Solusi:** selalu cek jalur sebelum memberi daya; pakai simulasi dulu.

## Tantangan lanjutan

1. Rapikan rangkaian lampu lalu lintas 3 LED dengan rail GND bersama.
2. Tambah tombol yang memakai GND rail yang sama.
3. Buat peta kabel: tandai mana jalur 5V, mana GND, mana sinyal pin.
4. Jelaskan kenapa GND harus “common/bersama” dalam satu rangkaian.

## Video pembelajaran

[Breadboard tutorial: How to use a breadboard (for beginners) (LeftyMaker)](https://www.youtube.com/watch?v=W6mixXsn-Vc)

[How to use a BreadBoard - Electronics Basics 10 (Simply Electronics)](https://www.youtube.com/watch?v=fq6U5Y14oM4)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- **Jumper** menghubungkan, **VCC/5V** memberi daya positif, **GND** jadi referensi/jalur kembali.
- Rail + dan - di breadboard membantu distribusi daya yang rapi.
- Konvensi warna (merah/hitam) membantu mencegah salah sambung.
- Jalur daya yang rapi membuat debugging rangkaian lebih mudah.

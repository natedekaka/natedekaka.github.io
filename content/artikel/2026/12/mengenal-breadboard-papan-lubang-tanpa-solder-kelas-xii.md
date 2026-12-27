---
title: "Mengenal Breadboard: Papan Lubang yang Menghubungkan Rangkaian Tanpa Solder"
date: 2026-12-27
publishedAt: "2026-12-27T08:00:00Z"
description: "Tutorial praktik Kelas XII mengenal breadboard: peta koneksi rail/baris/celah tengah, cara pasang LED+resistor tanpa solder, simulasi di Wokwi, dan kesalahan umum."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "elektronika-dasar", "wokwi"]
tags: ["informatika-sma", "kelas-xii", "breadboard", "arduino", "wokwi", "elektronika-dasar", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Wokwi Docs - Breadboard"
    url: "https://docs.wokwi.com/parts/wokwi-breadboard"
    catatan: "dokumentasi resmi Wokwi; komponen breadboard; akses 2026-12-27"
  - nama: "Wokwi - Online ESP32, STM32, Arduino Simulator"
    url: "https://wokwi.com/"
    catatan: "sumber primer; platform simulator; akses 2026-12-27"
  - nama: "Science Buddies - How to Use a Breadboard"
    url: "https://www.sciencebuddies.org/science-fair-projects/references/how-to-use-a-breadboard"
    catatan: "sumber edukasi kredibel; penjelasan peta koneksi breadboard; akses 2026-12-27"
  - nama: "Arduino Docs - Built-in Examples / Blink"
    url: "https://docs.arduino.cc/built-in-examples/basics/Blink/"
    catatan: "dokumentasi resmi Arduino; contoh dasar LED; akses 2026-12-27"
image: "/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/cover.svg"
draft: false
---

Sebelum merakit rangkaian yang lebih ramai (misalnya 3 LED lampu lalu lintas), ada satu alat yang wajib dipahami: **breadboard**. Dengan breadboard, kita bisa menyambung komponen elektronik **tanpa solder**.

Artikel ini adalah tutorial pengenalan praktik: pahami peta koneksinya, lalu pasang rangkaian LED sederhana di Wokwi. Disarankan dibaca setelah praktik simulasi Wokwi dasar, dan sebelum merakit rangkaian 3 LED yang lebih rapi.

![Ilustrasi breadboard](/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan fungsi breadboard dan kenapa bisa tanpa solder.
- Membaca peta koneksi breadboard (rail daya, baris terminal, celah tengah).
- Memasang LED + resistor di breadboard dengan koneksi yang benar.
- Menghubungkan breadboard ke Arduino Uno di Wokwi dan menjalankan simulasi.
- Menghindari kesalahan umum pemasangan.

## Prasyarat

- Sudah mencoba simulasi Wokwi dasar (LED blink).
- Paham konsep sederhana: LED butuh resistor, ada pin dan GND.

## Alat & bahan

- Komputer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Board virtual: **Arduino Uno**.
- Komponen virtual: 1 breadboard, 1 LED, 1 resistor 220Ω, kabel jumper.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–40 menit.
- Tingkat: pemula (Kelas XII).

## Konsep singkat: apa itu breadboard?

**Breadboard** adalah papan berlubang dengan konektor logam di dalamnya. Lubang-lubang tertentu sudah saling terhubung, sehingga kita bisa menyambung komponen hanya dengan menancapkan kaki komponen/kabel — **tanpa solder**.

Manfaatnya:
- cepat merakit dan membongkar,
- aman untuk belajar,
- cocok untuk prototipe.

![Foto breadboard nyata](/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/foto-breadboard.jpg)

*Foto: breadboard 400 titik (contoh nyata). Sumber: oomlout (Flickr)/Wikimedia Commons, [400 points breadboard](https://commons.wikimedia.org/wiki/File:400_points_breadboard.jpg), lisensi [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/), akses 2026-12-27.*

## Peta koneksi breadboard (wajib paham)

Ini bagian paling penting. Kalau salah paham peta koneksi, rangkaian jadi tidak jalan (atau malah nyambung pendek).

![Diagram peta koneksi breadboard](/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/diagram-peta-breadboard.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

Aturan umum (breadboard standar):
- **Rail daya (+ dan -)**: biasanya terhubung **mendatar** sepanjang sisi. Dipakai untuk 5V/VCC dan GND.
- **Baris terminal a-b-c-d-e**: pada satu kolom, lubang a–e saling terhubung **vertikal**.
- **Baris terminal f-g-h-i-j**: terhubung vertikal juga di sisi bawah.
- **Celah tengah (center gap)**: memisahkan sisi atas (a-e) dan bawah (f-j). Jadi a-e **tidak nyambung** ke f-j.
- **Kolom berbeda**: terpisah satu sama lain.

> Catatan: beberapa breadboard punya rail yang terputus di tengah. Jika ragu, cek dengan skema/multimeter. Untuk belajar dasar, anggap rail mendatar satu sisi.

## Langkah-langkah

### Langkah 1 — Buka proyek Wokwi dan tambahkan breadboard

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → proyek baru **Arduino Uno**.
2. Tambahkan komponen **Breadboard** (half/full sesuai tersedia).
3. Lihat posisi rail (+/-), huruf kolom (a-j), dan celah tengah.

**Hasil yang diharapkan:** Breadboard muncul di diagram dan siap dipakai.

![Tangkapan layar proyek Arduino Uno di Wokwi](/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/screenshot-wokwi-arduino.png)

*Gambar: tangkapan layar proyek Arduino Uno di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Pasang LED dan resistor di breadboard

**Lakukan:**
1. Tancapkan **LED** melintasi celah tengah (mis. kaki anoda di sisi atas, katoda di sisi bawah) *atau* pastikan dua kakinya tidak berada di baris terhubung yang sama.
2. Tancapkan **resistor 220Ω** menghubungkan baris anoda LED ke baris kabel dari pin Arduino.
3. Prinsip: komponen terhubung jika berada di **baris/kolom yang sama yang memang terhubung**.

**Hasil yang diharapkan:** LED dan resistor terpasang rapi, tidak “nyasar” ke baris yang salah.

### Langkah 3 — Hubungkan ke Arduino Uno

**Lakukan:**
1. Hubungkan resistor (jalur anoda) ke **pin 13** Arduino (atau pin digital lain).
2. Hubungkan katoda LED ke **GND** Arduino (bisa langsung atau lewat rail -).
3. Gunakan kode blink sederhana:

```cpp
void setup() {
  pinMode(13, OUTPUT);
}

void loop() {
  digitalWrite(13, HIGH);
  delay(500);
  digitalWrite(13, LOW);
  delay(500);
}
```

4. Klik **Start**.

**Hasil yang diharapkan:** LED berkedip. Artinya koneksi breadboard sudah benar.

![Contoh pemasangan LED di breadboard](/images/artikel/mengenal-breadboard-papan-lubang-tanpa-solder-kelas-xii/diagram-led-di-breadboard.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate (contoh).*

### Langkah 4 — Uji pemahaman koneksi

**Lakukan (eksperimen kecil):**
1. Pindahkan salah satu kaki resistor ke kolom berbeda (tidak terhubung) → LED harus mati.
2. Kembalikan ke posisi benar → LED nyala lagi.
3. Coba pahami kenapa: “satu kolom sama = nyambung, kolom beda = putus”.

**Hasil yang diharapkan:** Kamu paham koneksi breadboard lewat percobaan, bukan hafalan.

## Verifikasi hasil

- [ ] Kamu bisa menjelaskan bedanya rail, baris a-e/f-j, dan celah tengah.
- [ ] LED+resistor terpasang di breadboard dengan benar.
- [ ] Simulasi blink berjalan.
- [ ] Kamu tahu kenapa memindah kaki ke kolom lain bisa memutus rangkaian.

## Troubleshooting / kesalahan umum

- **Gejala:** LED tidak nyala. → **Penyebab:** kaki komponen di baris yang tidak terhubung. → **Solusi:** cek peta koneksi; pastikan jalur resistor-pin-LED-GND nyambung.
- **Gejala:** LED tidak nyala tapi rangkaian terlihat “benar”. → **Penyebab:** polaritas LED terbalik. → **Solusi:** tukar kaki anoda/katoda.
- **Gejala:** Komponen “nyetrum” pendek. → **Penyebab:** dua kaki beda kutub masuk baris terhubung yang sama. → **Solusi:** pisahkan dengan pindah kolom / manfaatkan celah tengah.
- **Gejala:** Rangkaian berantakan saat 3 LED. → **Penyebab:** belum pakai rail rapi. → **Solusi:** gunakan rail + dan - untuk distribusi daya/GND.

## Tantangan lanjutan

1. Rakit ulang rangkaian **3 LED lampu lalu lintas** di breadboard (pakai rail GND bersama) — ini akan lebih rapi.
2. Tambahkan tombol di breadboard.
3. Buat 2 LED dengan 1 GND rail bersama.
4. Coba jelaskan ke teman: “kenapa lubang ini nyambung, tapi yang itu tidak?”

## Video pembelajaran

[How to Use a Breadboard (Science Buddies)](https://www.youtube.com/watch?v=6WReFkfrUIk)

[Everything You Need to Know about Breadboards (MakeUseOf)](https://www.youtube.com/watch?v=mE33WpRWrXs)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- Breadboard adalah papan lubang untuk merakit rangkaian tanpa solder.
- Kunci breadboard adalah peta koneksi: rail mendatar, baris a-e/f-j terhubung vertikal, celah tengah memisah.
- Dengan peta koneksi yang benar, rangkaian (termasuk 3 LED) jadi lebih rapi dan mudah diperbaiki.
- Saat gagal, cek koneksi baris dulu sebelum menyalahkan kode.

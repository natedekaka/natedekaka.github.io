---
title: "Pin Digital sebagai Output: LED Berkedip dengan Pola Sendiri"
date: 2026-12-27
publishedAt: "2026-12-27T14:00:00Z"
description: "Tutorial praktik Kelas XII memakai pin digital Arduino sebagai output untuk membuat LED berkedip dengan pola sendiri: blink dasar, pola ritme, dan 2 LED bergantian di Wokwi."
kelas: "XII"
elemen: "SK"
topik: ["arduino", "iot", "wokwi", "digital-output"]
tags: ["informatika-sma", "kelas-xii", "arduino", "digital-output", "led", "wokwi", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Arduino Docs - digitalWrite()"
    url: "https://docs.arduino.cc/language-reference/en/functions/digital/io/digitalwrite/"
    catatan: "dokumentasi resmi Arduino; referensi fungsi; akses 2026-12-27"
  - nama: "Arduino Docs - pinMode()"
    url: "https://docs.arduino.cc/language-reference/en/functions/digital/io/pinmode/"
    catatan: "dokumentasi resmi Arduino; referensi fungsi; akses 2026-12-27"
  - nama: "Arduino Docs - Blink"
    url: "https://docs.arduino.cc/built-in-examples/basics/Blink/"
    catatan: "dokumentasi resmi Arduino; contoh dasar; akses 2026-12-27"
image: "/images/artikel/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii/cover.svg"
draft: false
---

Kalau LED hanya nyala-mati dengan jeda sama, itu blink biasa. Tapi kita bisa membuat **pola sendiri**: cepat-cepat-lambat, bergantian, atau ritme khusus.

Kuncinya sederhana: pin digital dipakai sebagai **output**, lalu kita atur urutan `HIGH/LOW` dan durasi `delay()`.

![Ilustrasi LED berkedip dengan pola sendiri](/images/artikel/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Mengatur pin digital Arduino sebagai output.
- Menggunakan `digitalWrite()` untuk menyalakan/mematikan LED.
- Membuat pola kedip sendiri dengan kombinasi durasi.
- Membuat pola 2 LED bergantian.

## Prasyarat

- Paham struktur `setup()` dan `loop()`.
- Paham dasar rangkaian LED + resistor.

## Alat & bahan

- Komputer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Board virtual: **Arduino Uno**.
- Komponen: 2 LED, 2 resistor 220Ω, breadboard, jumper.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–40 menit.
- Tingkat: pemula (Kelas XII).

## Konsep singkat

- **Output digital**: pin mengeluarkan sinyal HIGH (nyala/tegangan) atau LOW (mati/0V).
- `pinMode(pin, OUTPUT)` menyiapkan pin sebagai output.
- `digitalWrite(pin, HIGH/LOW)` mengatur nyala/mati.
- **Pola** = urutan HIGH/LOW + lama waktu (`delay(ms)`).

![Diagram contoh pola blink cepat-cepat-panjang](/images/artikel/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii/diagram-pola-blink.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

![Foto LED nyata](/images/artikel/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii/foto-led.jpg)

*Foto: LED (komponen nyata). Sumber: PiccoloNamek/Wikimedia Commons, [RBG-LED](https://commons.wikimedia.org/wiki/File:RBG-LED.jpg), lisensi [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), akses 2026-12-27.*

## Langkah-langkah

### Langkah 1 — Rangkai LED di Wokwi

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → proyek **Arduino Uno**.
2. Pasang 1 LED + resistor 220Ω.
3. Hubungkan: **pin 8** → resistor → anoda LED, katoda LED → GND.

**Hasil yang diharapkan:** LED siap dikontrol dari pin 8.

![Tangkapan layar proyek Arduino Uno di Wokwi](/images/artikel/pin-digital-output-led-berkedip-pola-sendiri-kelas-xii/screenshot-wokwi-arduino.png)

*Gambar: tangkapan layar proyek Arduino Uno di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Blink dasar

**Lakukan:** Masukkan kode:

```cpp
const int LED_PIN = 8;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  digitalWrite(LED_PIN, HIGH);
  delay(500);
  digitalWrite(LED_PIN, LOW);
  delay(500);
}
```

Jalankan simulasi.

**Hasil yang diharapkan:** LED berkedip teratur (500 ms nyala, 500 ms mati).

### Langkah 3 — Buat pola sendiri

**Lakukan:** Ganti isi `loop()` dengan pola "cepat-cepat-panjang":

```cpp
const int LED_PIN = 8;

void setup() {
  pinMode(LED_PIN, OUTPUT);
}

void loop() {
  // cepat
  digitalWrite(LED_PIN, HIGH);
  delay(200);
  digitalWrite(LED_PIN, LOW);
  delay(200);

  // cepat
  digitalWrite(LED_PIN, HIGH);
  delay(200);
  digitalWrite(LED_PIN, LOW);
  delay(200);

  // panjang
  digitalWrite(LED_PIN, HIGH);
  delay(800);
  digitalWrite(LED_PIN, LOW);
  delay(600);
}
```

**Hasil yang diharapkan:** LED berkedip dengan ritme berbeda, bukan pola sama rata.

### Langkah 4 — Dua LED pola bergantian

**Lakukan:**
1. Tambah LED kedua + resistor ke **pin 9**.
2. Gunakan kode:

```cpp
const int LED1 = 8;
const int LED2 = 9;

void setup() {
  pinMode(LED1, OUTPUT);
  pinMode(LED2, OUTPUT);
}

void loop() {
  digitalWrite(LED1, HIGH);
  digitalWrite(LED2, LOW);
  delay(300);

  digitalWrite(LED1, LOW);
  digitalWrite(LED2, HIGH);
  delay(300);

  digitalWrite(LED1, HIGH);
  digitalWrite(LED2, HIGH);
  delay(200);

  digitalWrite(LED1, LOW);
  digitalWrite(LED2, LOW);
  delay(500);
}
```

**Hasil yang diharapkan:** Dua LED menampilkan pola bergantian lalu menyala bersama.

### Langkah 5 — Eksperimen pola kamu sendiri

**Lakukan:**
- Ubah angka `delay()` untuk ritme baru.
- Tambah urutan ON/OFF sendiri.
- Beri "tanda" pola (mis. 3 kedip cepat = sinyal).

**Hasil yang diharapkan:** Kamu bisa merancang pola output sendiri.

## Verifikasi hasil

- [ ] LED blink dasar berjalan.
- [ ] Pola custom (ritme berbeda) berjalan.
- [ ] 2 LED bisa dikontrol dengan pola berbeda.
- [ ] Kamu bisa menjelaskan peran `pinMode`, `digitalWrite`, `delay`.

## Troubleshooting / kesalahan umum

- **Gejala:** LED tidak nyala. → **Penyebab:** pinMode belum OUTPUT / wiring salah. → **Solusi:** cek `pinMode` dan jalur pin-resistor-LED-GND.
- **Gejala:** Pola tidak terasa beda. → **Penyebab:** delay terlalu mirip. → **Solusi:** buat selisih durasi jelas (mis. 100 vs 800 ms).
- **Gejala:** LED selalu nyala. → **Penyebab:** tidak ada `LOW` / delay. → **Solusi:** pastikan ada siklus HIGH dan LOW.
- **Gejala:** LED salah yang nyala. → **Penyebab:** nomor pin di kode beda dengan wiring. → **Solusi:** samakan konstanta pin.

## Tantangan lanjutan

1. Buat pola SOS sederhana (pendek-pendek-pendek, panjang-panjang-panjang, pendek-pendek-pendek).
2. Buat 3 LED dengan pola "running light".
3. Buat pola yang meniru lampu kedip sepeda/motor.
4. Simpan pola dalam komentar agar mudah dibaca.

## Video pembelajaran

[You can learn Arduino in 15 minutes. (Afrotechmods)](https://www.youtube.com/watch?v=nL34zDTPkcs)

[Arduino Tutorial 1: Setting Up and Programming the Arduino for Absolute Beginners (Paul McWhorter)](https://www.youtube.com/watch?v=fJWR7dBuc18)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- Pin digital bisa dipakai sebagai **output** untuk mengendalikan LED.
- `pinMode()` menyiapkan pin, `digitalWrite()` menyalakan/mematikan, `delay()` mengatur durasi.
- Pola LED dibuat dari kombinasi urutan HIGH/LOW dan timing.
- Dengan pola, LED bisa menyampaikan sinyal/ritme, bukan sekadar kedip biasa.

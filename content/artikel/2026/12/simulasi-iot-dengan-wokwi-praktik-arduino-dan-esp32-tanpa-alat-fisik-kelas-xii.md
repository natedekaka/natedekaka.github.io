---
title: "Simulasi IoT dengan Wokwi: Praktik Arduino dan ESP32 Tanpa Alat Fisik"
date: 2026-12-27
publishedAt: "2026-12-27T04:00:00Z"
description: "Tutorial praktik Kelas XII simulasi IoT di Wokwi: kenapa simulasi dulu, kenali area kerja, praktik LED berkedip, dan tombol mengendalikan LED dengan Arduino/ESP32."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "esp32", "simulasi", "wokwi"]
tags: ["informatika-sma", "kelas-xii", "iot", "arduino", "esp32", "wokwi", "simulasi", "tutorial"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Dasar"
  bagian: 2
  total: 6
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Wokwi - Online ESP32, STM32, Arduino Simulator"
    url: "https://wokwi.com/"
    catatan: "sumber primer; platform simulator yang digunakan dalam praktik; akses 2026-12-27"
  - nama: "Wokwi Docs - Getting Started / Simulator"
    url: "https://docs.wokwi.com/"
    catatan: "dokumentasi resmi Wokwi; panduan penggunaan simulator; akses 2026-12-27"
  - nama: "Arduino Docs - Arduino Uno Rev3"
    url: "https://docs.arduino.cc/hardware/uno-rev3/"
    catatan: "dokumentasi resmi Arduino; referensi board Uno; akses 2026-12-27"
  - nama: "Espressif - ESP32 Product Overview"
    url: "https://www.espressif.com/en/products/socs/esp32"
    catatan: "sumber resmi/primer Espressif; gambaran ESP32; akses 2026-12-27"
image: "/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/cover.svg"
draft: false
---

Belum punya board Arduino atau ESP32? Itu bukan halangan. Kamu tetap bisa belajar konsep IoT dengan **simulasi**. Rangkaian dan logika programnya sama seperti alat asli — bedanya kamu merangkai dan menjalankannya di browser.

Di tutorial ini kita akan praktik memakai **Wokwi**, simulator online untuk Arduino/ESP32, sampai membuat LED berkedip dan tombol yang mengendalikan LED.

![Ilustrasi simulasi IoT dengan Wokwi](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan manfaat simulasi sebelum praktik alat fisik.
- Mengenal area kerja Wokwi (diagram/rangkaian, editor kode, tombol simulasi).
- Membuat proyek simulasi LED berkedip (blink) dengan Arduino/ESP32.
- Membuat proyek tombol mengendalikan LED (konsep input-output).
- Menghubungkan konsep ini dengan proyek IoT sederhana.

## Prasyarat

- Pengetahuan: dasar konsep input-output dan mikrokontroler (lihat [Mengenal Arduino dan ESP32](/artikel/2026/12/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/)).
- Akun Wokwi **tidak wajib** untuk mencoba (tapi berguna jika ingin menyimpan proyek).
- Koneksi internet dan browser modern (Chrome/Firefox/Edge).

> Lanjutkan seri ini setelah latihan: [Tutorial Membaca Sensor DHT22 dengan ESP32 di Wokwi](/artikel/2027/01/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/).

## Alat & bahan

- Komputer/laptop + browser.
- Situs Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Tidak perlu board fisik, kabel, atau komponen asli.

![Foto papan Arduino Uno](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/foto-arduino-uno-dllu.jpg)

*Foto: papan Arduino Uno (contoh perangkat fisik nyata yang disimulasikan di Wokwi). Dllu (karya sendiri), via Wikimedia Commons, [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), https://commons.wikimedia.org/wiki/File:Arduino_Uno_dllu.jpg (akses 2027-01-02; diubah ukurannya).*

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–45 menit.
- Tingkat: pemula (Kelas XII).

## Konsep singkat: kenapa simulasi dulu?

- **Aman & murah:** tidak ada risiko salah sambung yang merusak komponen.
- **Cepat mencoba:** bisa ulang percobaan tanpa bongkar pasang alat.
- **Logika sama:** rangkaian dan program yang benar di simulasi umumnya bisa dipindah ke alat asli (dengan penyesuaian pin/board).
- **Keterbatasan:** simulasi tidak selalu 100% sama dengan kondisi fisik (noise sensor, kualitas kabel, daya). Jadi simulasi adalah langkah awal, bukan pengganti uji alat nyata.

![Tangkapan layar halaman Wokwi](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/screenshot-wokwi-home.png)

*Gambar: tangkapan layar halaman Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah seiring pembaruan Wokwi.*

## Langkah-langkah

### Langkah 1 — Buka Wokwi dan pilih board

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/).
2. Pilih **Start Simulating** / buat proyek baru.
3. Pilih board: **ESP32** atau **Arduino Uno** (keduanya bisa untuk latihan dasar).
4. Kenali area kerja:
   - **Diagram/rangkaian**: tempat menaruh board dan komponen (LED, resistor, tombol).
   - **Editor kode**: tempat menulis program.
   - **Tombol Start/Play**: menjalankan simulasi.
   - (Opsional) **Serial Monitor**: melihat output teks dari board.

**Hasil yang diharapkan:** Kamu melihat proyek baru dengan board virtual dan editor kode.

![Tangkapan layar proyek ESP32 baru di Wokwi](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/screenshot-wokwi-esp32.png)

*Gambar: tangkapan layar proyek ESP32 baru di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Praktik 1: LED berkedip (blink)

**Lakukan:**
1. Tambahkan komponen **LED** dan **Resistor** (220Ω/330Ω) dari menu komponen.
2. Sambungkan rangkaian:
   - Kaki LED **anoda (+, kaki panjang)** → resistor → pin GPIO (contoh ESP32: **GPIO 2**; Arduino Uno: **pin 13** atau pin digital lain).
   - Kaki LED **katoda (-, kaki pendek)** → **GND**.
3. Tulis kode sederhana (contoh ESP32, GPIO 2):

```cpp
void setup() {
  pinMode(2, OUTPUT); // atur pin 2 sebagai output
}

void loop() {
  digitalWrite(2, HIGH); // LED nyala
  delay(500);            // tunggu 500 ms
  digitalWrite(2, LOW);  // LED mati
  delay(500);            // tunggu 500 ms
}
```

4. Klik **Start** untuk menjalankan simulasi.

**Penjelasan kode (bahasa sederhana):**
- `setup()` berjalan **sekali** saat mulai: kita memberi tahu board bahwa pin 2 dipakai sebagai **OUTPUT** (keluaran).
- `loop()` berjalan **berulang-ulang**: nyalakan LED (`HIGH`), tunggu, matikan (`LOW`), tunggu — jadi LED berkedip.

**Hasil yang diharapkan:** LED pada simulasi berkedip (nyala-mati berulang).

![Diagram rangkaian LED berkedip di Wokwi](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/diagram-wokwi-led-blink.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate (contoh ESP32 GPIO 2). Untuk Arduino Uno, gunakan pin digital yang sesuai (mis. 13).*

### Langkah 3 — Praktik 2: Tombol mengendalikan LED (input-output)

**Lakukan:**
1. Tambahkan komponen **Pushbutton**.
2. Sambungkan tombol ke board:
   - Satu sisi tombol → pin GPIO input (contoh: **GPIO 4**).
   - Sisi lain → **GND**.
3. Pertahankan LED sebagai output (mis. GPIO 2).
4. Gunakan contoh kode (ESP32):

```cpp
const int PIN_TOMBOL = 4;
const int PIN_LED = 2;

void setup() {
  pinMode(PIN_TOMBOL, INPUT_PULLUP); // tombol sebagai input
  pinMode(PIN_LED, OUTPUT);          // LED sebagai output
}

void loop() {
  int statusTombol = digitalRead(PIN_TOMBOL);
  if (statusTombol == LOW) {         // tombol ditekan (INPUT_PULLUP)
    digitalWrite(PIN_LED, HIGH);     // LED nyala
  } else {
    digitalWrite(PIN_LED, LOW);      // LED mati
  }
}
```

5. Jalankan simulasi, lalu klik/tekan tombol di Wokwi.

**Penjelasan konsep:**
- Tombol = **input** (masukan). LED = **output** (keluaran).
- Board membaca input, lalu memutuskan output. Ini pola dasar IoT: **sensor/input → proses → aksi/output**. Nanti tombol bisa diganti sensor (suhu, cahaya, gerak).

**Hasil yang diharapkan:** Saat tombol ditekan, LED menyala; saat dilepas, LED mati (sesuai logika).

![Diagram tombol mengendalikan LED (input-output)](/images/artikel/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik/diagram-wokwi-tombol-led.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### Langkah 4 — Eksperimen kecil

**Lakukan:**
- Ubah nilai `delay(500)` menjadi `100` atau `1000`. Amati perubahan.
- Coba ganti board (ESP32 ↔ Arduino Uno) dan sesuaikan nomor pin.
- Lihat **Serial Monitor** (jika ingin menambah `Serial.println`) untuk memahami debug.

**Hasil yang diharapkan:** Kamu paham hubungan kode, pin, dan perilaku rangkaian.

## Verifikasi hasil

- [ ] Proyek Wokwi bisa dijalankan (simulasi Start).
- [ ] LED blink berhasil (nyala-mati berulang).
- [ ] Tombol berhasil mengendalikan LED.
- [ ] Kamu bisa menjelaskan fungsi `setup()` dan `loop()`.
- [ ] Kamu bisa menjelaskan konsep input-output.

## Troubleshooting / kesalahan umum

- **Gejala:** LED tidak menyala. → **Penyebab:** kaki LED terbalik / pin salah / belum ke GND. → **Solusi:** cek polaritas LED, nomor pin di kode dan rangkaian harus sama.
- **Gejala:** Error saat run. → **Penyebab:** salah nama board/pin atau typo kode. → **Solusi:** baca pesan error, cek penulisan `setup/loop`, pastikan pin valid.
- **Gejala:** Tombol tidak bereaksi. → **Penyebab:** pin tombol salah / mode input tidak tepat. → **Solusi:** gunakan `INPUT_PULLUP` dan sambungkan tombol ke GND; cek pin.
- **Gejala:** LED terlalu redup/aneh (di fisik). → **Penyebab:** tidak pakai resistor. → **Solusi:** selalu pakai resistor untuk LED.
- **Gejala:** Kode jalan di ESP32 tapi beda di Uno. → **Penyebab:** nomor pin/fitur berbeda. → **Solusi:** sesuaikan pin dengan board.

## Tantangan lanjutan

1. Tambah LED kedua dengan pola kedip bergantian.
2. Ganti tombol dengan sensor simulasi di Wokwi (mis. sensor jarak/suhu) dan tampilkan nilai di Serial Monitor.
3. Buat logika: tombol ditekan 1x LED nyala, tekan lagi LED mati (toggle).
4. Rancang ide IoT sederhana: sensor apa, data apa, aksi apa.

## Video pembelajaran

[Tutorial Wokwi Simulator: Belajar Arduino, ESP32, dan IoT Tanpa Hardware (Agus Mulyana | Tech & Education)](https://www.youtube.com/watch?v=RtznFe8hoQM)

[Test Arduino & ESP32 Codes in Your Browser: WokWi Simulator Unveiled! (atomic14)](https://www.youtube.com/watch?v=LohlCfYLQQE)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video 1 berbahasa Indonesia, video 2 berbahasa Inggris (keduanya pelengkap praktik).

## Ringkasan

- Simulasi Wokwi memungkinkan belajar Arduino/ESP32 tanpa alat fisik dengan logika yang sama.
- Kenali area kerja: diagram rangkaian, editor kode, dan tombol Start/Serial Monitor.
- Praktik blink melatih konsep **output**; praktik tombol+LED melatih **input-output**.
- Pola input → proses → output ini adalah dasar proyek IoT.

---
title: "Logika Tombol: Sekali Tekan Nyala, Sekali Tekan Mati (Kelas XII)"
date: 2026-12-28
publishedAt: "2026-12-28T11:00:00Z"
description: "Belajar logika toggle pada push button Arduino: simpan keadaan LED dengan variabel dan atasi bouncing/debounce agar sekali tekan menghasilkan satu aksi."
kelas: "XII"
elemen: "SK"
topik: ["sistem-komputer", "arduino", "elektronika-dasar"]
tags: ["informatika-sma", "kelas-xii", "sk", "arduino", "push-button", "led", "toggle", "debounce"]
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen Sistem Komputer (SK) mencakup interaksi input/output dan logika kendali sederhana. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "Arduino Docs - Debounce on a Pushbutton"
    url: "https://docs.arduino.cc/built-in-examples/digital/Debounce/"
    catatan: "contoh resmi debounce tombol untuk menghindari pembacaan ganda; akses 2026-12-28."
  - nama: "Arduino Docs - Button (Built-in Example)"
    url: "https://docs.arduino.cc/built-in-examples/digital/Button/"
    catatan: "contoh resmi membaca tombol dengan digitalRead; akses 2026-12-28."
  - nama: "Arduino Docs - Digital Pins"
    url: "https://docs.arduino.cc/learn/microcontrollers/digital-pins/"
    catatan: "dokumentasi resmi pin digital Arduino; akses 2026-12-28."
image: "/images/artikel/toggle-led-push-button-debounce-kelas-xii/cover.svg"
draft: false
---

Pada proyek sebelumnya, LED menyala hanya saat tombol ditahan. Begitu tombol dilepas, LED mati. Sekarang kita naik level: **tekan sekali → LED nyala, tekan sekali lagi → LED mati**.

Masalahnya, logika ini ternyata tidak sesederhana membalik kondisi begitu saja. Tombol mekanik bisa "bergetar" (bouncing) sehingga Arduino membaca satu tekan sebagai banyak tekan. Di artikel ini kita selesaikan dua hal sekaligus: **toggle state** dan **debounce**.

![Diagram toggle LED dan konsep bouncing/debounce](/images/artikel/toggle-led-push-button-debounce-kelas-xii/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan konsep *state* (keadaan) dalam program mikrokontroler.
- Membuat logika toggle: satu tekan mengubah kondisi LED dari ON ke OFF atau sebaliknya.
- Menjelaskan masalah bouncing pada push button.
- Menerapkan debounce sederhana agar satu tekan menghasilkan satu aksi.

## Konsep inti

### State (keadaan)

**State** adalah kondisi yang disimpan program saat ini. Untuk kasus ini, state yang perlu disimpan adalah:

- `keadaanLED` = ON atau OFF
- `statusTombolTerakhir` = tombol sebelumnya ditekan atau tidak

Tanpa menyimpan state, program tidak "ingat" apakah LED sedang nyala atau mati.

### Toggle

**Toggle** artinya membalik keadaan: kalau ON jadi OFF, kalau OFF jadi ON.

Dalam kode, ini bisa ditulis:

```cpp
keadaanLED = !keadaanLED;
```

Tanda `!` berarti NOT (kebalikan). Jika `keadaanLED` bernilai `HIGH` (true), hasilnya jadi `LOW` (false), dan sebaliknya.

### Masalah bouncing

Saat tombol mekanik ditekan, kontak logamnya tidak langsung stabil. Dalam hitungan milidetik, sinyal bisa naik-turun beberapa kali (bouncing). Akibatnya, Arduino yang membaca sangat cepat menganggapnya sebagai banyak kali tekan.

Gejalanya: LED kadang toggle normal, kadang tidak berubah, kadang berubah dua kali.

### Solusi debounce

**Debounce** adalah cara menstabilkan pembacaan tombol. Dua pendekatan sederhana:

1. **Edge detection + delay kecil**: hanya bereaksi saat perubahan dari LOW ke HIGH (momen ditekan), lalu beri `delay(50)` agar bouncing selesai.
2. **Debounce dengan `millis()`**: cek waktu sejak perubahan terakhir (lebih baik, tidak memblokir program).

Di praktik utama kita pakai pendekatan 1 karena paling mudah dipahami.

## Alat dan bahan

Rangkaian sama seperti proyek push button sebelumnya:

- 1x Arduino UNO
- 1x breadboard
- 1x LED + resistor 220Ω
- 1x push button + resistor 10KΩ (pull-down)
- Kabel jumper, kabel USB

Rangkaian:
- LED: D8 → resistor 220Ω → LED → GND
- Tombol: 5V → tombol → D2; dari D2 ke GND lewat resistor 10KΩ (pull-down)

![Rangkaian breadboard dengan Arduino](/images/artikel/toggle-led-push-button-debounce-kelas-xii/foto-breadboard-arduino.jpg)
*Foto: Shuiwiiki (Wikimedia Commons) · [Breadboard example by shuiwiki.jpg](https://commons.wikimedia.org/wiki/File:Breadboard_example_by_shuiwiki.jpg) · lisensi: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

## Praktik: toggle LED dengan debounce

### Langkah 1 — Pastikan rangkaian siap

Gunakan rangkaian push button pull-down yang sama (D2 input, D8 output LED). Pastikan:
- tombol terhubung 5V dan D2,
- pull-down 10KΩ dari D2 ke GND,
- LED terhubung D8-resistor-GND.

**Hasil yang diharapkan:** rangkaian fisik sama dengan proyek sebelumnya.

### Langkah 2 — Coba logika toggle sederhana (tanpa debounce)

Upload kode ini dulu untuk melihat masalahnya:

```cpp
const int pinTombol = 2;
const int pinLED = 8;

int keadaanLED = LOW;
int statusTombolSekarang = LOW;
int statusTombolTerakhir = LOW;

void setup() {
  pinMode(pinTombol, INPUT);
  pinMode(pinLED, OUTPUT);
}

void loop() {
  statusTombolSekarang = digitalRead(pinTombol);

  // deteksi perubahan: dari LOW ke HIGH (baru ditekan)
  if (statusTombolSekarang == HIGH && statusTombolTerakhir == LOW) {
    keadaanLED = !keadaanLED;            // balik keadaan
    digitalWrite(pinLED, keadaanLED);
  }

  statusTombolTerakhir = statusTombolSekarang;
}
```

Uji dengan menekan tombol beberapa kali.

**Hasil yang diharapkan:** toggle kadang berhasil, tapi kadang "melompat" karena bouncing (satu tekan terbaca 2x).

### Langkah 3 — Tambahkan debounce sederhana

Perbaiki dengan menambah jeda kecil setelah perubahan terdeteksi:

```cpp
const int pinTombol = 2;
const int pinLED = 8;

int keadaanLED = LOW;
int statusTombolSekarang = LOW;
int statusTombolTerakhir = LOW;

void setup() {
  pinMode(pinTombol, INPUT);
  pinMode(pinLED, OUTPUT);
}

void loop() {
  statusTombolSekarang = digitalRead(pinTombol);

  // deteksi momen tombol BARU ditekan (LOW -> HIGH)
  if (statusTombolSekarang == HIGH && statusTombolTerakhir == LOW) {
    keadaanLED = !keadaanLED;          // toggle: ON jadi OFF, OFF jadi ON
    digitalWrite(pinLED, keadaanLED);
    delay(50);                         // debounce: tunggu bouncing selesai
  }

  statusTombolTerakhir = statusTombolSekarang;
}
```

Upload dan uji lagi.

**Hasil yang diharapkan:** satu tekan = satu kali toggle. LED nyala stabil, tekan lagi mati stabil.

### Langkah 4 — Pahami alur logikanya

Alur yang terjadi:

1. Arduino membaca tombol terus-menerus (loop cepat).
2. Program membandingkan status sekarang dengan status sebelumnya.
3. Hanya saat terdeteksi **transisi LOW → HIGH** (momen baru ditekan), toggle dijalankan.
4. `delay(50)` memberi waktu 50 milidetik agar getaran kontak selesai.
5. Status terakhir disimpan untuk perbandingan berikutnya.

**Hasil yang diharapkan:** kamu bisa menjelaskan kenapa perlu `statusTombolTerakhir`.

## Verifikasi hasil

- [ ] Tekan 1x: LED nyala. Tekan 1x lagi: LED mati.
- [ ] Tekan cepat 5 kali: LED berubah 5 kali (tidak lompat aneh).
- [ ] Menahan tombol lama tidak membuat LED berkedip cepat.
- [ ] Kode menyimpan `keadaanLED` dan `statusTombolTerakhir`.

## Kesalahan umum

- **Tidak menyimpan status terakhir.** Toggle akan berjalan terus selama tombol ditahan.
- **Tidak ada debounce.** Satu tekan bisa terbaca 2-3 kali.
- **Delay terlalu besar.** Tombol terasa tidak responsif (mis. 1000 ms).
- **Delay terlalu kecil.** Bouncing masih lolos (mis. 1 ms).
- **Logika kebalik.** Pakai `LOW -> HIGH` untuk pull-down; kalau pakai INPUT_PULLUP nanti logikanya `HIGH -> LOW`.

## Pengayaan (opsional)

### Debounce dengan `millis()` (lebih baik)

`delay()` memblokir program. Untuk proyek yang lebih kompleks, gunakan `millis()`:

```cpp
const int pinTombol = 2;
const int pinLED = 8;

int keadaanLED = LOW;
int statusTombolTerakhir = LOW;
unsigned long waktuDebounceTerakhir = 0;
unsigned long jedaDebounce = 50;

void setup() {
  pinMode(pinTombol, INPUT);
  pinMode(pinLED, OUTPUT);
}

void loop() {
  int pembacaan = digitalRead(pinTombol);

  if (pembacaan != statusTombolTerakhir) {
    waktuDebounceTerakhir = millis();
  }

  if ((millis() - waktuDebounceTerakhir) > jedaDebounce) {
    if (pembacaan == HIGH && statusTombolTerakhir == LOW) {
      keadaanLED = !keadaanLED;
      digitalWrite(pinLED, keadaanLED);
    }
  }

  statusTombolTerakhir = pembacaan;
}
```

`millis()` tidak menghentikan program, jadi Arduino tetap bisa mengerjakan tugas lain.

## Video pembelajaran

[Arduino Tutorial 28: Using a Pushbutton as a Toggle Switch - Paul McWhorter](https://www.youtube.com/watch?v=aMato4olzi8)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Video berbahasa Inggris, dipilih karena sangat relevan dengan topik toggle push button; bukan pengganti penjelasan artikel ini.

## Latihan singkat

1. Ubah delay debounce menjadi 10 ms, 50 ms, dan 200 ms. Rasakan bedanya.
2. Buat toggle untuk 2 LED: tombol 1 toggle LED 1, tombol 2 toggle LED 2.
3. Tambahkan `Serial.println()` untuk menampilkan status LED di Serial Monitor.
4. Jelaskan kenapa `statusTombolTerakhir` harus disimpan.
5. Tantangan: ubah rangkaian ke `INPUT_PULLUP` dan sesuaikan logikanya.

## Ringkasan

- Toggle butuh **state** (variabel) agar program ingat kondisi LED saat ini.
- **Edge detection** (LOW → HIGH) memastikan aksi hanya terjadi saat momen tombol ditekan.
- Tombol mekanik mengalami **bouncing**, sehingga perlu **debounce**.
- Debounce sederhana bisa pakai `delay(50)`; versi lebih baik pakai `millis()`.

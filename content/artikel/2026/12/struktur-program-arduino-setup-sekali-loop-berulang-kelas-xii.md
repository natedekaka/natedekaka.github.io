---
title: "Struktur Program Arduino: setup() Sekali, loop() Berulang"
date: 2026-12-27
publishedAt: "2026-12-27T13:00:00Z"
description: "Tutorial praktik Kelas XII memahami struktur program Arduino: fungsi setup() yang jalan sekali dan loop() yang berulang, dibuktikan lewat Serial Monitor di Wokwi."
kelas: "XII"
elemen: "SK"
topik: ["arduino", "iot", "pemrograman", "wokwi"]
tags: ["informatika-sma", "kelas-xii", "arduino", "setup-loop", "pemrograman", "wokwi", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Arduino Docs - setup()"
    url: "https://docs.arduino.cc/language-reference/en/structure/sketch/setup/"
    catatan: "dokumentasi resmi Arduino; referensi fungsi setup(); akses 2026-12-27"
  - nama: "Arduino Docs - loop()"
    url: "https://docs.arduino.cc/language-reference/en/structure/sketch/loop/"
    catatan: "dokumentasi resmi Arduino; referensi fungsi loop(); akses 2026-12-27"
  - nama: "Arduino Docs - Bare Minimum"
    url: "https://docs.arduino.cc/built-in-examples/basics/BareMinimum/"
    catatan: "dokumentasi resmi Arduino; struktur dasar sketch; akses 2026-12-27"
image: "/images/artikel/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii/cover.svg"
draft: false
---

Saat pertama belajar Arduino, hampir semua contoh kode punya dua fungsi ini: `setup()` dan `loop()`. Tapi apa bedanya?

Singkatnya: **`setup()` jalan sekali**, lalu **`loop()` jalan berulang-ulang**. Di tutorial ini kita buktikan langsung lewat Serial Monitor di Wokwi.

![Ilustrasi struktur program Arduino setup dan loop](/images/artikel/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan perbedaan `setup()` dan `loop()`.
- Menempatkan kode di fungsi yang tepat.
- Membuktikan perilaku setup/loop lewat Serial Monitor.
- Membuat program sederhana yang memakai keduanya.

## Prasyarat

- Sudah mengenal Arduino Uno dan Wokwi dasar.
- Tahu cara menjalankan simulasi di Wokwi.

## Alat & bahan

- Komputer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Board virtual: **Arduino Uno** (LED built-in cukup).

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 20–30 menit.
- Tingkat: pemula (Kelas XII).

## Konsep singkat

Struktur dasar sketch Arduino punya dua fungsi utama:

- **`setup()`**: dijalankan **satu kali** saat board mulai menyala atau di-reset. Cocok untuk persiapan: `pinMode()`, `Serial.begin()`, nilai awal.
- **`loop()`**: dijalankan **berulang-ulang** setelah `setup()` selesai. Cocok untuk logika utama: baca sensor, kendalikan LED, kirim data.

![Diagram alur setup sekali lalu loop berulang](/images/artikel/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii/diagram-setup-loop.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

![Foto board Arduino Uno](/images/artikel/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii/foto-arduino-uno.jpg)

*Foto: Arduino Uno R3 (contoh board). Sumber: SparkFun Electronics (Flickr)/Wikimedia Commons, [Arduino Uno - R3](https://commons.wikimedia.org/wiki/File:Arduino_Uno_-_R3.jpg), lisensi [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/), akses 2026-12-27.*

## Langkah-langkah

### Langkah 1 — Buka proyek Arduino Uno di Wokwi

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → proyek baru **Arduino Uno**.
2. Hapus kode contoh jika perlu, siapkan editor kosong.

**Hasil yang diharapkan:** Proyek siap untuk eksperimen.

![Tangkapan layar proyek Arduino Uno di Wokwi](/images/artikel/struktur-program-arduino-setup-sekali-loop-berulang-kelas-xii/screenshot-wokwi-arduino.png)

*Gambar: tangkapan layar proyek Arduino Uno di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Tulis kode pembuktian

**Lakukan:** Masukkan kode ini:

```cpp
void setup() {
  Serial.begin(9600);
  Serial.println("=== setup() jalan SEKALI ===");
}

void loop() {
  Serial.println("loop() sedang berulang...");
  delay(1000);
}
```

**Penjelasan sederhana:**
- `Serial.begin(9600)` menyiapkan komunikasi Serial (ditaruh di `setup()` karena cukup sekali).
- Pesan setup dicetak sekali.
- Pesan loop dicetak terus-menerus dengan jeda 1 detik.

**Hasil yang diharapkan:** Kode siap dijalankan.

### Langkah 3 — Jalankan dan amati Serial Monitor

**Lakukan:**
1. Klik **Start**.
2. Buka **Serial Monitor**.
3. Perhatikan output.

**Hasil yang diharapkan:**
- Teks `setup() jalan SEKALI` muncul **1 kali** di awal.
- Teks `loop() sedang berulang...` muncul **berulang-ulang**.

Ini bukti nyata perbedaan setup vs loop.

### Langkah 4 — Tambahkan aksi nyata (LED)

**Lakukan:** Ubah kode menjadi:

```cpp
void setup() {
  pinMode(13, OUTPUT);
  Serial.begin(9600);
  Serial.println("=== setup() selesai ===");
}

void loop() {
  digitalWrite(13, HIGH);
  Serial.println("LED ON");
  delay(500);

  digitalWrite(13, LOW);
  Serial.println("LED OFF");
  delay(500);
}
```

Jalankan lagi.

**Hasil yang diharapkan:** LED built-in berkedip terus, dan Serial Monitor menampilkan ON/OFF berulang. `setup()` tetap hanya sekali.

### Langkah 5 — Eksperimen

**Lakukan:**
1. Pindahkan `Serial.begin(9600)` ke `loop()` lalu lihat apa akibatnya (lalu kembalikan).
2. Pindahkan `pinMode(13, OUTPUT)` ke `loop()` (masih bisa jalan, tapi tidak efisien — seharusnya persiapan di setup).
3. Tekan reset/restart simulasi dan lihat pesan setup muncul lagi.

**Hasil yang diharapkan:** Kamu paham *kenapa* suatu kode ditaruh di setup atau loop.

## Verifikasi hasil

- [ ] Pesan setup hanya muncul sekali saat mulai/reset.
- [ ] Pesan loop muncul berulang.
- [ ] LED berkedip terus dari kode di `loop()`.
- [ ] Kamu bisa menjelaskan kapan pakai `setup()` dan kapan pakai `loop()`.

## Troubleshooting / kesalahan umum

- **Gejala:** Serial Monitor kosong/acak. → **Penyebab:** `Serial.begin()` belum ada atau baud rate tidak cocok. → **Solusi:** pakai `Serial.begin(9600)` di `setup()` dan set Serial Monitor ke 9600.
- **Gejala:** LED tidak nyala. → **Penyebab:** `pinMode` belum diset. → **Solusi:** taruh `pinMode(13, OUTPUT)` di `setup()`.
- **Gejala:** Kode persiapan ditaruh di loop. → **Penyebab:** belum paham fungsi. → **Solusi:** persiapan sekali → `setup()`; aksi berulang → `loop()`.
- **Gejala:** Program terasa “macet”. → **Penyebab:** `delay()` terlalu lama / blocking. → **Solusi:** pahami efek delay; nanti pelajari `millis()`.

## Tantangan lanjutan

1. Tambahkan counter yang naik setiap loop dan tampilkan ke Serial.
2. Buat LED blink 2 kali cepat lalu jeda panjang (masih di loop).
3. Pindahkan satu baris kode dan prediksi dulu hasilnya sebelum run.
4. Jelaskan dengan bahasamu: kenapa `Serial.begin()` tidak perlu di loop.

## Video pembelajaran

[You can learn Arduino in 15 minutes. (Afrotechmods)](https://www.youtube.com/watch?v=nL34zDTPkcs)

[Arduino Tutorial 1: Setting Up and Programming the Arduino for Absolute Beginners (Paul McWhorter)](https://www.youtube.com/watch?v=fJWR7dBuc18)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- `setup()` berjalan **sekali** saat board mulai/reset — untuk persiapan.
- `loop()` berjalan **berulang-ulang** — untuk logika utama.
- Menaruh kode di tempat yang tepat membuat program lebih jelas dan efisien.
- Serial Monitor adalah cara mudah membuktikan urutan eksekusi program.

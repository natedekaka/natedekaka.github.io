---
title: "Lampu Lalu Lintas dengan 3 LED di Wokwi: Merah, Kuning, Hijau Bergantian"
date: 2026-12-27
publishedAt: "2026-12-27T05:00:00Z"
description: "Tutorial praktik Kelas XII membuat simulasi lampu lalu lintas 3 LED (merah, kuning, hijau) di Wokwi: rangkaian, kode urutan & durasi, verifikasi, dan troubleshooting."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "esp32", "simulasi", "wokwi", "lampu-lalu-lintas"]
tags: ["informatika-sma", "kelas-xii", "iot", "arduino", "wokwi", "simulasi", "led", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Wokwi - Online ESP32, STM32, Arduino Simulator"
    url: "https://wokwi.com/"
    catatan: "sumber primer; platform simulator yang digunakan; akses 2026-12-27"
  - nama: "Wokwi Docs"
    url: "https://docs.wokwi.com/"
    catatan: "dokumentasi resmi Wokwi; akses 2026-12-27"
  - nama: "Arduino Docs - digitalWrite() Reference"
    url: "https://docs.arduino.cc/language-reference/en/functions/digital/io/digitalwrite/"
    catatan: "dokumentasi resmi Arduino; referensi fungsi; akses 2026-12-27"
  - nama: "Arduino Docs - delay() Reference"
    url: "https://docs.arduino.cc/language-reference/en/functions/time/delay/"
    catatan: "dokumentasi resmi Arduino; referensi fungsi; akses 2026-12-27"
image: "/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/cover.svg"
draft: false
---

Lampu lalu lintas adalah contoh paling gampang dilihat untuk belajar **urutan (sequence)** dan **durasi (timing)** dalam pemrograman mikrokontroler. Tiga LED bergantian: merah, kuning, hijau — lalu ulang lagi.

Di tutorial ini kita bikin simulasi lampu lalu lintas 3 LED di **Wokwi** (tanpa alat fisik). Hasilnya langsung terlihat seperti alat beneran.

![Ilustrasi lampu lalu lintas 3 LED di Wokwi](/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Membuat rangkaian 3 LED (merah, kuning, hijau) di Wokwi.
- Menulis kode urutan lampu dengan durasi yang jelas.
- Menjelaskan konsep sequence dan timing (`delay`) pada `loop()`.
- Menguji dan memperbaiki kesalahan umum (pin/urutan/durasi).

## Prasyarat

- Sudah paham dasar LED blink (`setup()`, `loop()`, `pinMode`, `digitalWrite`).
- Browser + internet (Wokwi berjalan di browser).

## Alat & bahan

- Komputer/laptop + browser.
- Situs Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Board virtual: **Arduino Uno** (contoh utama) atau ESP32.
- Komponen virtual: 3 LED (merah, kuning, hijau), 3 resistor (220Ω).

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–45 menit.
- Tingkat: pemula (Kelas XII).

## Konsep singkat

Lampu lalu lintas bekerja dengan **urutan tetap** dan **durasi** tertentu:

1. **Merah** menyala (berhenti) — beberapa detik.
2. **Kuning** menyala (hati-hati) — lebih singkat.
3. **Hijau** menyala (jalan) — beberapa detik.
4. Kembali ke merah, berulang terus.

Di program, ini dibuat dengan menyalakan satu LED, mematikan yang lain, lalu memberi `delay()` (jeda waktu). Karena ada di dalam `loop()`, urutannya berulang otomatis.

![Foto lampu lalu lintas nyata sebagai konteks](/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/foto-lampu-lalu-lintas.jpg)

*Foto: lampu lalu lintas (contoh objek nyata). Sumber: Indolences/Wikimedia Commons, [Traffic Light](https://commons.wikimedia.org/wiki/File:Traffic_Light.JPG), Public domain, akses 2026-12-27.*

## Langkah-langkah

### Langkah 1 — Buka proyek Wokwi

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → buat proyek baru.
2. Pilih **Arduino Uno** (atau ESP32; sesuaikan pin).
3. Kenali area: diagram (kiri) dan editor kode (kanan).

**Hasil yang diharapkan:** Proyek baru siap dipakai.

![Tangkapan layar proyek Arduino Uno baru di Wokwi](/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/screenshot-wokwi-arduino.png)

*Gambar: tangkapan layar proyek Arduino Uno di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Rangkai 3 LED

**Lakukan:**
1. Tambahkan 3 LED (merah, kuning, hijau) dan 3 resistor 220Ω.
2. Sambungkan (contoh Arduino Uno):
   - LED **Merah**: anoda (+) → resistor → **pin 8**; katoda (-) → **GND**
   - LED **Kuning**: anoda (+) → resistor → **pin 9**; katoda (-) → **GND**
   - LED **Hijau**: anoda (+) → resistor → **pin 10**; katoda (-) → **GND**
3. Pastikan semua katoda (-) terhubung ke GND.

**Hasil yang diharapkan:** Tiga LED terpasang rapi, masing-masing punya resistor dan jalur ke GND.

![Diagram rangkaian 3 LED lampu lalu lintas](/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/diagram-rangkaian-traffic-light-3-led.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate (contoh pin Arduino Uno 8/9/10).*

### Langkah 3 — Tulis kode urutan & durasi

**Lakukan:** Masukkan kode berikut ke editor:

```cpp
const int PIN_MERAH  = 8;
const int PIN_KUNING = 9;
const int PIN_HIJAU  = 10;

void setup() {
  pinMode(PIN_MERAH, OUTPUT);
  pinMode(PIN_KUNING, OUTPUT);
  pinMode(PIN_HIJAU, OUTPUT);
}

void loop() {
  // Merah nyala (berhenti)
  digitalWrite(PIN_MERAH, HIGH);
  digitalWrite(PIN_KUNING, LOW);
  digitalWrite(PIN_HIJAU, LOW);
  delay(5000);

  // Hijau nyala (jalan)
  digitalWrite(PIN_MERAH, LOW);
  digitalWrite(PIN_KUNING, LOW);
  digitalWrite(PIN_HIJAU, HIGH);
  delay(4000);

  // Kuning nyala (hati-hati)
  digitalWrite(PIN_MERAH, LOW);
  digitalWrite(PIN_KUNING, HIGH);
  digitalWrite(PIN_HIJAU, LOW);
  delay(2000);
}
```

**Penjelasan sederhana:**
- `setup()` mengatur 3 pin sebagai output.
- `loop()` menjalankan urutan berulang.
- `digitalWrite(..., HIGH)` menyalakan LED, `LOW` mematikan.
- `delay(5000)` artinya tunggu 5000 milidetik (5 detik).

**Hasil yang diharapkan:** Kode siap dijalankan tanpa error.

### Langkah 4 — Jalankan simulasi

**Lakukan:**
1. Klik tombol **Start/Play** (simulasi).
2. Amati urutan: merah → hijau → kuning → merah lagi.
3. Hitung kasar durasinya.

**Hasil yang diharapkan:** LED bergantian sesuai urutan dan durasi, terlihat seperti lampu lalu lintas.

![Diagram urutan dan durasi lampu lalu lintas](/images/artikel/lampu-lalu-lintas-3-led-wokwi-merah-kuning-hijau-kelas-xii/diagram-urutan-lampu-lalu-lintas.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate (durasi contoh).*

### Langkah 5 — Eksperimen durasi

**Lakukan:**
- Ubah `delay(5000)` merah jadi `3000` (lebih cepat).
- Ubah kuning jadi `1000`.
- Jalankan ulang dan amati bedanya.

**Hasil yang diharapkan:** Kamu paham bahwa durasi dikontrol angka `delay()` (milidetik).

## Verifikasi hasil

- [ ] Simulasi berjalan tanpa error.
- [ ] Tiga LED menyala bergantian (bukan bersamaan semua).
- [ ] Urutan masuk akal (merah/kuning/hijau berurutan).
- [ ] Durasi berubah saat nilai `delay()` diubah.
- [ ] Kamu bisa menjelaskan fungsi sequence dan timing.

## Troubleshooting / kesalahan umum

- **Gejala:** LED tidak nyala. → **Penyebab:** pin tidak cocok / polaritas terbalik / belum ke GND. → **Solusi:** samakan nomor pin di kode dan rangkaian; cek kaki LED.
- **Gejala:** Dua LED nyala bersamaan. → **Penyebab:** lupa mematikan LED lain. → **Solusi:** pastikan setiap tahap ada `HIGH` untuk 1 LED dan `LOW` untuk 2 lainnya.
- **Gejala:** Urutan salah. → **Penyebab:** blok kode tertukar. → **Solusi:** urutkan blok merah→hijau→kuning (atau pola yang kamu pilih) secara konsisten.
- **Gejala:** Kedipan terlalu cepat/lambat. → **Penyebab:** nilai delay tidak sesuai. → **Solusi:** ingat 1000 ms = 1 detik.
- **Gejala:** Pakai ESP32 tapi tidak jalan. → **Penyebab:** pin berbeda. → **Solusi:** ganti nomor pin sesuai GPIO ESP32 yang dipakai.

## Tantangan lanjutan

1. Tambah **mode malam**: kuning berkedip terus.
2. Tambah tombol pejalan kaki (pedestrian button) untuk memicu merah.
3. Ganti `delay()` dengan `millis()` agar program tidak "mengunci" (konsep non-blocking).
4. Buat persimpangan 2 arah (6 LED) dengan urutan yang aman.

## Video pembelajaran

[Super Easy Arduino Traffic Light Project (Pi My Life Up)](https://www.youtube.com/watch?v=YGqULCNECww)

[LED TRAFFIC LIGHT - Arduino tutorial #27 (Bas on Tech)](https://www.youtube.com/watch?v=ECOgJh-d7VE)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- Lampu lalu lintas 3 LED melatih konsep **sequence** (urutan) dan **timing** (durasi).
- Tiga LED dikendalikan lewat pin output berbeda, dinyalakan bergantian dengan `digitalWrite()` dan `delay()`.
- Simulasi Wokwi membuat hasil langsung terlihat tanpa alat fisik.
- Kesalahan paling umum: pin salah, lupa mematikan LED lain, atau durasi tidak sesuai.

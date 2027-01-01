---
title: "Tutorial Membaca Sensor Suhu & Kelembapan DHT22 dengan ESP32 di Wokwi (Serial Monitor)"
date: 2027-01-02
publishedAt: "2027-01-02T01:00:00Z"
description: "Tutorial langkah-demi-langkah membaca suhu dan kelembapan DHT22 dengan ESP32 di simulator Wokwi, lalu menampilkannya di Serial Monitor."
kelas: "XII"
elemen: "DSI"
topik: ["iot", "esp32", "sensor", "wokwi", "dht22", "simulasi"]
tags: ["informatika-sma", "kelas-xii", "iot", "esp32", "dht22", "wokwi", "simulasi", "tutorial"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Dasar"
  bagian: 5
  total: 5
sumber:
  - nama: "Wokwi Docs - wokwi-dht22 Reference"
    url: "https://docs.wokwi.com/parts/wokwi-dht22"
    catatan: "dokumentasi resmi Wokwi; pin DHT22, cara ubah suhu/kelembapan saat simulasi, dan catatan library untuk ESP32; akses 2027-01-02"
  - nama: "Wokwi Docs - ESP32 Simulation"
    url: "https://docs.wokwi.com/guides/esp32"
    catatan: "dokumentasi resmi Wokwi; dukungan simulasi ESP32 di Wokwi; akses 2027-01-02"
  - nama: "Wokwi - ESP32 + DHT22 Example Project"
    url: "https://wokwi.com/projects/322410731508073042"
    catatan: "contoh proyek primer di Wokwi; kode ESP32 + DHT22 (DHTesp), GPIO 15, jeda baca 2 detik; akses 2027-01-02"
  - nama: "Wokwi Docs - Getting Started / Simulator"
    url: "https://docs.wokwi.com/"
    catatan: "dokumentasi resmi Wokwi; panduan umum penggunaan simulator; akses 2027-01-02"
  - nama: "Espressif - ESP32 Product Overview"
    url: "https://www.espressif.com/en/products/socs/esp32"
    catatan: "sumber resmi Espressif; gambaran ESP32; akses 2027-01-02"
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2027-01-02"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2027-01-02"
image: "/images/artikel/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/cover.svg"
draft: false
---

Sensor suhu dan kelembapan sering dipakai di proyek IoT: dari memantau ruang kelas sampai rumah kaca. Di tutorial ini kamu akan membaca data **DHT22** (suhu & kelembapan) dengan board **ESP32** di simulator **Wokwi**, lalu menampilkannya di **Serial Monitor** — tanpa alat fisik.

Kalau kamu belum pernah pakai Wokwi, mulai dulu dari [Simulasi IoT dengan Wokwi: Praktik Arduino dan ESP32 Tanpa Alat Fisik](/artikel/2026/12/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik-kelas-xii/).

![Diagram ESP32 terhubung ke sensor DHT22 dan menampilkan data di Serial Monitor](/images/artikel/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate (karya sendiri).*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan fungsi sensor DHT22 (mengukur suhu dan kelembapan).
- Merangkai DHT22 ke ESP32 di Wokwi (VCC, SDA/data, GND).
- Menjalankan kode ESP32 untuk membaca DHT22 dan menampilkan hasilnya di Serial Monitor.
- Mengubah nilai suhu/kelembapan saat simulasi untuk menguji program.

## Prasyarat

- Pengetahuan: dasar input-output mikrokontroler dan konsep pin GPIO (lihat materi [Mengenal Arduino dan ESP32](/artikel/2026/12/mengenal-arduino-dan-esp32-otak-kecil-di-balik-proyek-iot-kelas-xii/)).
- Akun Wokwi **tidak wajib** untuk mencoba (berguna jika ingin menyimpan proyek).
- Koneksi internet dan browser modern (Chrome/Firefox/Edge).

## Alat & bahan

- Komputer/laptop + browser.
- Situs Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Komponen virtual di Wokwi: **ESP32 DevKit**, **DHT22**.
- Library (dipilih di Wokwi): **DHT sensor library for ESPx** (`DHTesp`).
- Tidak perlu board fisik, kabel, atau sensor asli.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–45 menit.
- Tingkat: pemula (Kelas XII).

## Konsep singkat

**DHT22** (juga dikenal sebagai AM2302) adalah sensor digital yang mengukur **suhu** dan **kelembapan udara relatif**. Di Wokwi, DHT22 memiliki pin VCC, SDA (data), NC (tidak dipakai), dan GND. Nilai suhu/kelembapan bisa kamu ubah lewat slider saat simulasi berjalan.

![Foto modul sensor DHT22/AM2302 asli](/images/artikel/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/foto-dht22-am2302-sensor-module.jpg)

*Foto: modul sensor suhu dan kelembapan AM2302 (DHT22) (Suyash Dwivedi, karya sendiri), [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:AM2302_(DHT22)_digital_temperature_and_humidity_sensor_module.jpg), lisensi [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/), diakses 2027-01-02. Diubah: di-resize (1600px) dan kompresi untuk web.*

**ESP32** adalah mikrokontroler yang bisa membaca data sensor lewat pin GPIO lalu mengirimkannya ke komputer melalui **Serial Monitor**. Dokumentasi Wokwi menyarankan memakai library **DHT sensor library for ESPx** (`DHTesp`) saat membaca DHT22 dari ESP32, karena beberapa library DHT22 lain bisa kurang andal di ESP32.

Catatan penting: DHT22 punya laju sampling sekitar 0,5 Hz, jadi beri jeda sekitar **2 detik** antar pembacaan.

## Langkah-langkah

### Langkah 1 — Buat proyek ESP32 baru di Wokwi

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/).
2. Buat proyek baru, lalu pilih board **ESP32** (mis. ESP32 DevKitC).
3. Kenali area kerja: **diagram.json** (rangkaian), editor kode (`sketch.ino`), tombol **Start Simulation**, dan panel **Serial Monitor** di bawah.

**Hasil yang diharapkan:** Kamu melihat board ESP32 virtual dengan editor kode dan tombol simulasi.

### Langkah 2 — Tambahkan DHT22 dan sambungkan pin

**Lakukan:**
1. Klik tombol **+** (Add part) lalu pilih **DHT22**.
2. Sambungkan kabel sesuai tabel berikut:

| Pin DHT22 | Sambungkan ke ESP32 | Fungsi |
| --- | --- | --- |
| VCC | 3V3 | Daya |
| SDA | GPIO 15 | Data digital (bisa pin GPIO lain) |
| GND | GND | Ground |

3. Pastikan pin **SDA** DHT22 terhubung ke pin GPIO yang sama dengan yang kamu pakai di kode (contoh ini memakai **GPIO 15**).

![Diagram wiring DHT22 ke ESP32 di Wokwi](/images/artikel/membaca-sensor-dht22-esp32-wokwi-serial-monitor-kelas-xii/diagram-wiring-dht22-esp32.svg)

*Gambar: diagram wiring orisinal Catatan AI dan Informatika Nate (karya sendiri).*

**Hasil yang diharapkan:** DHT22 tampil di diagram dan terhubung ke 3V3, GPIO 15, dan GND.

### Langkah 3 — Tambahkan library DHTesp

**Lakukan:**
1. Buka tab **Library Manager** di Wokwi.
2. Cari dan tambahkan **DHT sensor library for ESPx** (library yang menyediakan `DHTesp.h`).

**Hasil yang diharapkan:** Library `DHTesp` tersedia di proyek (muncul di daftar library/dependensi).

### Langkah 4 — Tulis kode membaca DHT22

**Lakukan:**
1. Buka `sketch.ino`, lalu ganti isinya dengan kode berikut (diadaptasi dari contoh resmi Wokwi ESP32+DHT22):

```cpp
#include "DHTesp.h"

const int DHT_PIN = 15;

DHTesp dhtSensor;

void setup() {
  Serial.begin(115200);
  dhtSensor.setup(DHT_PIN, DHTesp::DHT22);
}

void loop() {
  TempAndHumidity data = dhtSensor.getTempAndHumidity();
  Serial.println("Temp: " + String(data.temperature, 2) + "°C");
  Serial.println("Humidity: " + String(data.humidity, 1) + "%");
  Serial.println("---");
  delay(2000); // DHT22 butuh jeda ~2 detik antar pembacaan
}
```

2. Periksa hal penting:
   - `DHT_PIN` harus sama dengan pin SDA pada wiring (contoh: `15`).
   - `Serial.begin(115200);` harus sama dengan baud rate Serial Monitor.
   - `delay(2000);` memberi jeda agar pembacaan stabil.

**Hasil yang diharapkan:** Kode tersimpan tanpa typo dan siap dijalankan.

### Langkah 5 — Jalankan simulasi dan baca Serial Monitor

**Lakukan:**
1. Klik tombol hijau **Start Simulation**.
2. Buka/tampilkan panel **Serial Monitor**.
3. Amati nilai suhu dan kelembapan yang tercetak berulang.
4. Klik komponen **DHT22** di diagram, lalu geser slider suhu/kelembapan. Tunggu 1–2 siklus pembacaan.

**Hasil yang diharapkan:** Serial Monitor menampilkan baris seperti `Temp: 24.00°C` dan `Humidity: 40.0%`, lalu nilainya berubah saat kamu menggeser slider DHT22.

## Verifikasi hasil

- [ ] Simulasi berjalan tanpa error build.
- [ ] Serial Monitor menampilkan suhu (°C) dan kelembapan (%) secara berkala.
- [ ] Saat slider DHT22 diubah, nilai di Serial Monitor ikut berubah (setelah jeda pembacaan).
- [ ] Pin di kode (`DHT_PIN`) sesuai dengan wiring SDA.

Jika semua cek terpenuhi, tutorial berhasil.

## Troubleshooting / kesalahan umum

- **Gejala:** Serial Monitor kosong. → **Penyebab:** baud rate tidak cocok atau simulasi belum berjalan. → **Solusi:** pastikan `Serial.begin(115200)` dan Serial Monitor memakai 115200; klik Start Simulation.
- **Gejala:** Nilai suhu/kelembapan `nan` atau pembacaan gagal. → **Penyebab:** library tidak cocok, pin salah, atau pembacaan terlalu cepat. → **Solusi:** pakai library **DHT sensor library for ESPx** (`DHTesp`), cek kabel SDA ke GPIO yang benar, dan pertahankan `delay(2000)`.
- **Gejala:** Nilai tidak berubah saat slider digeser. → **Penyebab:** salah mengklik komponen atau menunggu terlalu singkat. → **Solusi:** klik komponen DHT22 (bukan board), ubah slider, lalu tunggu minimal satu siklus `delay(2000)`.
- **Gejala:** Error saat kompilasi terkait `DHTesp.h`. → **Penyebab:** library belum ditambahkan. → **Solusi:** tambah “DHT sensor library for ESPx” lewat Library Manager.

## Tantangan lanjutan

1. Tambahkan kondisi: jika suhu di atas 30°C, tampilkan pesan peringatan di Serial Monitor.
2. Ganti pin data ke GPIO lain (mis. GPIO 4), lalu sesuaikan kode dan wiring.
3. Gabungkan dengan LED: nyalakan LED saat kelembapan di atas nilai tertentu (ingat konsep [Resistor dan LED: Kenapa LED Tidak Boleh Langsung ke Pin?](/artikel/2026/12/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/)).

## Ringkasan

- DHT22 mengukur suhu dan kelembapan; di ESP32 Wokwi, bacanya praktis dengan library `DHTesp`.
- Kunci keberhasilan: wiring pin benar (VCC/SDA/GND), library tepat, dan jeda pembacaan sekitar 2 detik.
- Simulasi Wokwi aman untuk latihan sebelum mencoba sensor fisik.

## Video pembelajaran

[Temperature & Humidity Sensor in Wokwi – ESP32 + DHT11/DHT22 Tutorial (YouTube)](https://www.youtube.com/watch?v=LlVH5oxq3xc)

*Catatan: video berbahasa Inggris dan mencakup DHT11/DHT22; konsepnya relevan sebagai pelengkap membaca sensor suhu/kelembapan dengan ESP32 di Wokwi. Diperiksa 2027-01-02 (embed via `youtube-nocookie`; ketersediaan video dapat berubah).*

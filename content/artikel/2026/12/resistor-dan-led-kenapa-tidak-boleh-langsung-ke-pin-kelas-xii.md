---
title: "Resistor dan LED: Kenapa LED Tidak Boleh Langsung ke Pin?"
date: 2026-12-27
publishedAt: "2026-12-27T09:00:00Z"
description: "Tutorial praktik Kelas XII memahami resistor pada LED: polaritas, rangkaian seri aman, uji nilai resistor di Wokwi, dan alasan LED tidak boleh langsung ke pin."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "elektronika-dasar", "wokwi"]
tags: ["informatika-sma", "kelas-xii", "resistor", "led", "arduino", "wokwi", "elektronika-dasar", "tutorial"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Dasar"
  bagian: 3
  total: 5
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Capaian Pembelajaran Informatika Fase F (Sistem Komputer)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-f/"
    catatan: "sumber resmi; Fase F mencakup pemahaman sistem komputer/perangkat dan konteks komputasi; akses 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Keputusan Kepala BSKAP No. 032/H/KR/2024 (Capaian Pembelajaran Kurikulum Merdeka)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "dokumen resmi PDF; acuan CP Kurikulum Merdeka; akses 2026-12-27"
  - nama: "Arduino Docs - Blink"
    url: "https://docs.arduino.cc/built-in-examples/basics/Blink/"
    catatan: "dokumentasi resmi Arduino; contoh dasar LED; akses 2026-12-27"
  - nama: "Wokwi Docs - LED"
    url: "https://docs.wokwi.com/parts/wokwi-led"
    catatan: "dokumentasi resmi Wokwi; komponen LED; akses 2026-12-27"
  - nama: "SparkFun Learn - Light-Emitting Diodes (LEDs)"
    url: "https://learn.sparkfun.com/tutorials/light-emitting-diodes-leds/all"
    catatan: "sumber edukasi kredibel; konsep LED, polaritas, dan pembatas arus; akses 2026-12-27"
  - nama: "SparkFun Learn - Resistors"
    url: "https://learn.sparkfun.com/tutorials/resistors/all"
    catatan: "sumber edukasi kredibel; konsep resistor/pembatas arus; akses 2026-12-27"
image: "/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/cover.svg"
draft: false
---

LED itu kecil, murah, dan gampang dipakai. Tapi ada satu kesalahan pemula yang sering terjadi: **menyambungkan LED langsung ke pin/tegangan tanpa resistor**. Kelihatannya sederhana, tapi bisa berbahaya untuk LED atau board.

Tutorial ini menjelaskan alasannya dengan praktik aman di Wokwi.

![Ilustrasi resistor dan LED](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Menjelaskan fungsi resistor sebagai pembatas arus pada LED.
- Mengenali polaritas LED (anoda/katoda).
- Merangkai LED + resistor secara seri dengan benar di Wokwi.
- Membandingkan efek nilai resistor terhadap kecerahan LED.
- Menjelaskan kenapa LED tidak boleh langsung disambung ke pin tanpa resistor.

## Prasyarat

- Sudah paham breadboard dasar dan LED blink.
- Paham pin digital Arduino/GND.

## Alat & bahan

- Komputer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Board virtual: **Arduino Uno**.
- Komponen virtual: 1 LED, resistor 220Ω dan 1kΩ (untuk perbandingan), breadboard, kabel jumper.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–40 menit.
- Tingkat: pemula (Kelas XII).

## Konsep singkat

### 1) LED punya polaritas
LED hanya mengalir dengan benar jika dipasang sesuai arah:
- **Anoda (+)**: kaki lebih panjang → ke sisi positif (pin lewat resistor).
- **Katoda (-)**: kaki lebih pendek → ke GND.

![Diagram polaritas LED](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/diagram-polaritas-led.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### 2) LED butuh pembatas arus
LED bukan beban yang “mengatur dirinya sendiri” dengan aman saat diberi tegangan lebih tinggi. Tanpa pembatas, arus bisa terlalu besar. Akibatnya:
- LED cepat rusak/terbakar,
- pin mikrokontroler bisa terbebani,
- pada rangkaian nyata bisa terjadi panas.

**Resistor** dipasang **seri** dengan LED untuk membatasi arus.

### 3) Kenapa tidak boleh langsung ke pin?
Pin Arduino Uno memberi tegangan logika (mis. 5V saat HIGH). LED punya kebutuhan arus/tegangan kerja tertentu. Jika disambung langsung tanpa resistor, arus yang lewat bisa melebihi batas aman LED/pin. Jadi aturan aman: **selalu pakai resistor seri untuk LED**.

> Praktik di artikel ini dilakukan di simulasi Wokwi (aman). Jangan mencoba menyambung LED langsung ke sumber tegangan/pin pada hardware nyata tanpa resistor.

![Foto resistor nyata](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/foto-resistor.jpg)

*Foto: deretan resistor (komponen nyata). Sumber: Evan-Amos/Wikimedia Commons, [Electronic-Axial-Lead-Resistors-Array](https://commons.wikimedia.org/wiki/File:Electronic-Axial-Lead-Resistors-Array.jpg), Public domain, akses 2026-12-27.*

![Foto LED dan resistor](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/foto-led-resistor-commons.jpg)

*Foto: LED dan resistor (contoh komponen nyata). Christopher.nunez (karya sendiri), via Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), https://commons.wikimedia.org/wiki/File:Led_and_resistor.jpg (akses 2027-01-02; diubah ukurannya).*

## Langkah-langkah

### Langkah 1 — Buka proyek Wokwi

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → proyek baru **Arduino Uno**.
2. Tambahkan breadboard, LED, resistor 220Ω, kabel jumper.

**Hasil yang diharapkan:** Komponen siap dirangkai.

![Tangkapan layar proyek Arduino Uno di Wokwi](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/screenshot-wokwi-arduino.png)

*Gambar: tangkapan layar proyek Arduino Uno di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Rangkai LED + resistor dengan benar (seri)

**Lakukan:**
1. Hubungkan **pin 13** → resistor 220Ω → **anoda (+)** LED.
2. Hubungkan **katoda (-)** LED → **GND**.
3. Pastikan resistor seri (bukan paralel terpisah jalur).

**Hasil yang diharapkan:** Rangkaian LED aman dengan resistor pembatas arus.

![Diagram rangkaian LED dan resistor seri](/images/artikel/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/diagram-led-resistor-seri.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### Langkah 3 — Jalankan program blink

**Lakukan:** Pakai kode:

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

Lalu klik **Start**.

**Hasil yang diharapkan:** LED berkedip normal.

### Langkah 4 — Bandingkan nilai resistor

**Lakukan:**
1. Ganti resistor 220Ω dengan 1kΩ (1000Ω).
2. Jalankan lagi simulasi.
3. Amati perbedaan kecerahan.

**Hasil yang diharapkan:** LED tetap menyala tapi biasanya lebih redup dengan resistor lebih besar. Ini menunjukkan resistor membatasi arus.

### Langkah 5 — Pahami alasan “jangan langsung ke pin”

**Lakukan (refleksi, bukan percobaan berbahaya di hardware nyata):**
- Jawab: apa fungsi resistor pada rangkaian tadi?
- Apa risiko jika arus tidak dibatasi pada perangkat nyata?

**Hasil yang diharapkan:** Kamu bisa menjelaskan alasan keselamatan/keawetan komponen.

## Verifikasi hasil

- [ ] LED berkedip saat memakai resistor seri.
- [ ] Kamu bisa menunjukkan anoda dan katoda.
- [ ] Kamu melihat perbedaan kecerahan saat resistor diganti.
- [ ] Kamu bisa menjelaskan kenapa resistor diperlukan.

## Troubleshooting / kesalahan umum

- **Gejala:** LED tidak nyala. → **Penyebab:** LED terbalik. → **Solusi:** tukar anoda/katoda.
- **Gejala:** LED tidak nyala. → **Penyebab:** jalur breadboard/rangkaian putus. → **Solusi:** cek koneksi seri pin→resistor→LED→GND.
- **Gejala:** LED terlalu redup. → **Penyebab:** resistor terlalu besar. → **Solusi:** gunakan 220Ω–330Ω untuk indikator umum.
- **Gejala:** Ingin “langsung biar terang”. → **Penyebab:** salah paham. → **Solusi:** jangan lepas resistor; gunakan nilai resistor yang sesuai.

## Tantangan lanjutan

1. Coba 3 nilai resistor berbeda dan catat kecerahan (kualitatif).
2. Pasang 2 LED paralel, masing-masing dengan resistor sendiri (bukan satu resistor dipakai bersama sembarangan).
3. Hitung perkiraan resistor LED dengan kalkulator (pelajari hukum Ohm di materi berikutnya).
4. Rakit ulang lampu lalu lintas 3 LED dengan resistor yang benar di setiap LED.

## Video pembelajaran

[Electronic Basics #8: Everything about LEDs and current limiting resistors (GreatScott!)](https://www.youtube.com/watch?v=Qlayua3yjuE)

[Experimenting with LEDs | Digital electronics (1 of 10) (Ben Eater)](https://www.youtube.com/watch?v=poWJTSV4Yio)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- LED punya polaritas: anoda (+) dan katoda (-).
- Resistor dipasang **seri** dengan LED untuk membatasi arus.
- LED tidak boleh langsung ke pin/tegangan tanpa resistor karena arus bisa berlebih.
- Nilai resistor memengaruhi kecerahan; rangkaian aman lebih penting daripada “paling terang”.

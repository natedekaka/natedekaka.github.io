---
title: "Pin Digital sebagai Input: Tombol Push Button Menyalakan LED (Kelas XII)"
date: 2026-12-28
publishedAt: "2026-12-28T10:00:00Z"
description: "Belajar pin digital Arduino sebagai input dengan rangkaian push button pull-down. Praktik: LED menyala hanya saat tombol ditekan."
kelas: "XII"
elemen: "SK"
topik: ["sistem-komputer", "arduino", "elektronika-dasar"]
tags: ["informatika-sma", "kelas-xii", "sk", "arduino", "push-button", "led", "input-digital", "pull-down"]
seri:
  id: iot-wokwi-dasar
  judul: "IoT Wokwi Dasar"
  bagian: 4
  total: 6
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "rujukan resmi kurikulum/CP Informatika; elemen Sistem Komputer (SK) mencakup pemahaman perangkat keras, sistem, dan interaksi input/output. Periksa versi/dokumen CP terbaru yang berlaku; akses 2026-12-28."
  - nama: "Arduino Docs - Digital Pins"
    url: "https://docs.arduino.cc/learn/microcontrollers/digital-pins/"
    catatan: "dokumentasi resmi konsep pin digital, mode INPUT/OUTPUT, HIGH/LOW; akses 2026-12-28."
  - nama: "Arduino Docs - Button (Built-in Example)"
    url: "https://docs.arduino.cc/built-in-examples/digital/Button/"
    catatan: "contoh resmi rangkaian tombol dengan pull-down resistor untuk membaca input digital; akses 2026-12-28."
  - nama: "Arduino Docs - Digital Read Serial"
    url: "https://docs.arduino.cc/built-in-examples/basics/DigitalReadSerial/"
    catatan: "contoh resmi membaca input digital dengan digitalRead; akses 2026-12-28."
image: "/images/artikel/push-button-led-input-digital-kelas-xii/cover.svg"
draft: false
---

LED yang berkedip otomatis memang seru, tapi lebih menarik lagi kalau LED merespons aksi kita: **tekan tombol, LED menyala; lepas tombol, LED mati**. Di sini kita mulai masuk ke konsep penting di Sistem Komputer: **input digital**.

Pada praktik ini, tombol (push button) menjadi input, LED menjadi output, dan Arduino membaca kondisi tombol lewat pin digital. Jika perlu mengulang dasar simulasi, lihat [Simulasi IoT dengan Wokwi](/artikel/2026/12/simulasi-iot-dengan-wokwi-praktik-arduino-dan-esp32-tanpa-alat-fisik-kelas-xii/). Materi ini juga melanjutkan [Resistor dan LED](/artikel/2026/12/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/).

![Skema sederhana push button pull-down menyalakan LED lewat Arduino](/images/artikel/push-button-led-input-digital-kelas-xii/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate (skema sederhana).*

## Tujuan belajar

Setelah mempelajari materi ini, kamu dapat:

- Menjelaskan perbedaan pin digital sebagai input dan output.
- Memahami kondisi HIGH dan LOW pada sinyal digital.
- Merakit rangkaian push button dengan resistor pull-down secara benar.
- Menulis program Arduino sederhana agar LED menyala hanya saat tombol ditekan.

## Konsep inti

### Pin digital: input dan output

Pin digital pada mikrokontroler seperti Arduino bekerja dengan dua kondisi logika:
- **HIGH** (logika 1, biasanya 5V pada Arduino UNO)
- **LOW** (logika 0, 0V/GND)

Pin bisa diatur sebagai:
- **OUTPUT**: mengirim sinyal (mis. menyalakan LED).
- **INPUT**: membaca sinyal (mis. membaca tombol ditekan atau tidak).

### Push button sebagai input

Push button adalah saklar sesaat. Saat ditekan, kontak terhubung; saat dilepas, kontak terputus. Masalahnya: saat tombol tidak ditekan, pin input bisa tidak terhubung ke HIGH maupun LOW secara jelas. Kondisi ini disebut **floating** (mengambang), sehingga pembacaan bisa acak.

### Kenapa perlu resistor pull-down?

**Resistor pull-down** menghubungkan pin input ke GND melalui resistor (umumnya 10KΩ) sehingga saat tombol **tidak ditekan**, pin terbaca **LOW** dengan pasti.

Saat tombol **ditekan**, tombol menghubungkan pin ke 5V, sehingga pin terbaca **HIGH**.

| Kondisi tombol | Jalur sinyal | Nilai dibaca |
|---|---|---|
| Tidak ditekan | Pin ditarik ke GND lewat resistor pull-down | LOW |
| Ditekan | Pin terhubung ke 5V lewat tombol | HIGH |

> Ada juga konfigurasi **pull-up** (kebalikannya). Arduino juga punya `INPUT_PULLUP` internal, tapi praktik ini fokus ke pull-down agar konsep dasarnya jelas.

## Prasyarat

- Sudah memahami dasar output digital LED (lihat [Resistor dan LED](/artikel/2026/12/resistor-dan-led-kenapa-tidak-boleh-langsung-ke-pin-kelas-xii/)).
- Familiar dengan editor Wokwi/Arduino IDE dasar.

## Alat dan bahan

- 1x Arduino UNO (atau kompatibel)
- 1x breadboard
- 1x LED (warna bebas)
- 1x resistor 220Ω (untuk LED)
- 1x push button
- 1x resistor 10KΩ (pull-down)
- Kabel jumper secukupnya
- Kabel USB untuk upload program

![Arduino Uno terpasang dengan breadboard, kabel, dan resistor](/images/artikel/push-button-led-input-digital-kelas-xii/foto-arduino-breadboard.jpg)
*Foto: Thctamm (Wikimedia Commons) · [Arduino Uno with breadboard.jpg](https://commons.wikimedia.org/wiki/File:Arduino_Uno_with_breadboard.jpg) · lisensi: [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/) · akses 2026-12-28. (diubah: di-resize ke lebar 1280px).*

![Foto beberapa tactile switch (tombol tekan)](/images/artikel/push-button-led-input-digital-kelas-xii/foto-tactile-switches.jpg)
*Foto: tactile switch (contoh komponen push button/tombol tekan). Scwerllguy (karya sendiri), via Wikimedia Commons, [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), https://commons.wikimedia.org/wiki/File:Tactile_switches.jpg (akses 2027-01-02; diubah ukurannya).*

## Praktik: LED menyala hanya saat tombol ditekan

### Langkah 1 — Rakit rangkaian LED (output)

1. Hubungkan kaki panjang LED (anoda/+) ke pin digital **D8** melalui resistor **220Ω**.
2. Hubungkan kaki pendek LED (katoda/-) ke **GND**.

**Hasil yang diharapkan:** LED siap dikontrol dari pin D8.

### Langkah 2 — Rakit rangkaian tombol pull-down (input)

1. Pasang push button di breadboard (pastikan posisi kaki sesuai arah button).
2. Hubungkan satu sisi tombol ke **5V**.
3. Hubungkan sisi lain tombol ke pin digital **D2**.
4. Dari titik yang sama dengan D2, pasang resistor **10KΩ** ke **GND** (ini pull-down).

**Hasil yang diharapkan:** saat tombol ditekan, D2 mendapat 5V (HIGH). Saat dilepas, D2 ditarik ke GND (LOW).

### Langkah 3 — Tulis kode

Buka Arduino IDE, lalu tulis kode berikut:

```cpp
const int pinTombol = 2;  // pin input tombol
const int pinLED = 8;     // pin output LED
int statusTombol = 0;

void setup() {
  pinMode(pinTombol, INPUT);
  pinMode(pinLED, OUTPUT);
}

void loop() {
  statusTombol = digitalRead(pinTombol);

  if (statusTombol == HIGH) {
    digitalWrite(pinLED, HIGH); // tombol ditekan -> LED nyala
  } else {
    digitalWrite(pinLED, LOW);  // tombol dilepas -> LED mati
  }
}
```

**Hasil yang diharapkan:** kode berhasil diverifikasi (compile) tanpa error.

### Langkah 4 — Upload dan uji

1. Hubungkan Arduino ke komputer dengan kabel USB.
2. Pilih board dan port yang sesuai di Arduino IDE.
3. Klik **Upload**.
4. Tekan tombol dan lepas.

**Hasil yang diharapkan:** LED menyala hanya saat tombol ditekan, dan mati saat tombol dilepas.

## Verifikasi hasil

- [ ] Saat tombol **tidak ditekan**, LED mati.
- [ ] Saat tombol **ditekan**, LED menyala.
- [ ] LED tidak menyala-mati acak saat tombol tidak disentuh (tanda pull-down benar).
- [ ] Kode menggunakan `INPUT` untuk tombol dan `OUTPUT` untuk LED.

## Kesalahan umum

- **Tidak pakai resistor pull-down.** Pin menjadi floating, LED bisa menyala/mati acak.
- **Salah kaki push button.** Push button 4 kaki sering membingungkan; cek koneksi dengan multimeter atau pahami posisi kaki yang terhubung.
- **LED terbalik.** Kaki panjang ke positif/resistor, kaki pendek ke GND.
- **Lupa resistor LED.** LED bisa terlalu terang dan berisiko rusak.
- **Pin di kode tidak sama dengan pin di rangkaian.** `pinTombol = 2` harus benar-benar terhubung ke D2.
- **Salah mode pin.** Tombol harus `INPUT`, LED harus `OUTPUT`.

## Keselamatan dasar

- Lepas kabel USB saat merakit ulang rangkaian.
- Pastikan tidak ada kabel 5V langsung ke GND (short circuit).
- Gunakan resistor yang sesuai.
- Jika komponen panas/berbau, segera lepas sambungan.

## Pengayaan (opsional)

- **INPUT_PULLUP:** coba gunakan `pinMode(pinTombol, INPUT_PULLUP)` dan ubah rangkaian/logika (tombol aktif LOW).
- **Mode toggle:** tekan sekali LED nyala, tekan lagi LED mati (perlu logika status dan debounce).
- **Dua tombol, dua LED:** latihan input-output lebih banyak.

## Video pembelajaran

[Arduino - Turn LED On and Off With Push Button - Robotics Back-End](https://www.youtube.com/watch?v=ZoaUlquC6x8)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-28. Judul/kanal/ketersediaan dapat berubah. Video berbahasa Inggris, dipilih karena sangat relevan dengan praktik push button + LED pada Arduino (konsep pull-down/input digital); bukan pengganti penjelasan artikel ini.

## Latihan singkat

1. Ubah pin LED ke D9 dan sesuaikan kodenya.
2. Balik logika: LED menyala saat tombol **tidak** ditekan, mati saat ditekan.
3. Tambahkan LED kedua yang nyala saat tombol ditekan (bersama LED pertama).
4. Jelaskan dengan kata-katamu sendiri: apa yang terjadi jika resistor pull-down dilepas?
5. Tantangan: buat mode toggle (tekan sekali ON, tekan lagi OFF).

## Ringkasan

- Pin digital bisa berfungsi sebagai **INPUT** (membaca) atau **OUTPUT** (mengendalikan).
- Push button perlu resistor **pull-down** agar input tidak floating.
- Dengan pull-down: tombol ditekan = **HIGH** (LED nyala), tombol lepas = **LOW** (LED mati).
- Kunci praktik: rangkaian benar, mode pin benar, dan kode membaca kondisi pin dengan `digitalRead()`.

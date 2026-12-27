---
title: "Tombol Toggle: Sekali Tekan LED Menyala, Tekan Lagi LED Mati"
date: 2026-12-27
publishedAt: "2026-12-27T06:00:00Z"
description: "Tutorial praktik Kelas XII membuat tombol toggle LED di Wokwi: simpan state, deteksi tekan tombol, debounce sederhana, dan konsep dasar saklar pintar."
kelas: "XII"
elemen: "SK"
topik: ["iot", "arduino", "esp32", "simulasi", "wokwi", "input-output"]
tags: ["informatika-sma", "kelas-xii", "iot", "arduino", "wokwi", "simulasi", "led", "pushbutton", "tutorial"]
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
  - nama: "Arduino Docs - digitalRead()"
    url: "https://docs.arduino.cc/language-reference/en/functions/digital/io/digitalread/"
    catatan: "dokumentasi resmi Arduino; referensi fungsi; akses 2026-12-27"
  - nama: "Arduino Docs - INPUT_PULLUP (pinMode)"
    url: "https://docs.arduino.cc/language-reference/en/functions/digital/io/pinmode/"
    catatan: "dokumentasi resmi Arduino; referensi mode pin; akses 2026-12-27"
image: "/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/cover.svg"
draft: false
---

Pada tombol biasa, LED menyala saat tombol ditekan dan mati saat dilepas. Tapi saklar lampu di rumah tidak begitu: **sekali tekan nyala, tekan lagi mati**. Itulah **toggle**.

Kuncinya bukan cuma membaca tombol, tapi **menyimpan keadaan (state)**. Di tutorial ini kita praktik toggle LED di Wokwi — konsep kecil yang nanti dipakai di saklar pintar/IoT.

![Ilustrasi tombol toggle LED](/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah mengikuti tutorial ini, kamu dapat:

- Membuat rangkaian pushbutton + LED di Wokwi.
- Menjelaskan perbedaan tombol langsung (momentary) dan toggle.
- Menggunakan variabel state untuk menyimpan kondisi ON/OFF.
- Mendeteksi tekanan tombol (perubahan dari tidak ditekan ke ditekan) agar toggle stabil.

## Prasyarat

- Sudah paham LED blink dan input-output dasar (tombol + LED).
- Browser + internet (Wokwi).

## Alat & bahan

- Komputer/laptop + browser.
- Wokwi: [https://wokwi.com/](https://wokwi.com/)
- Board virtual: **Arduino Uno** (contoh utama) atau ESP32.
- Komponen virtual: 1 pushbutton, 1 LED, 1 resistor 220Ω.

## Estimasi waktu & tingkat kesulitan

- Estimasi waktu: 30–40 menit.
- Tingkat: pemula-menengah (Kelas XII).

## Konsep singkat

- **Momentary (langsung):** tombol ditekan → LED nyala; dilepas → mati.
- **Toggle (simpan state):** tombol ditekan → state berubah (OFF jadi ON, atau ON jadi OFF). LED mengikuti state.
- Yang harus disimpan: **state LED** (mis. `ledState`) dan **kondisi tombol sebelumnya** (agar 1 kali tekan dihitung 1 kali perubahan).
- Masalah umum tombol: *bouncing* (kontak bergetar sebentar). Solusi sederhana: `delay()` kecil saat perubahan terdeteksi.

![Foto komponen saklar/tombol nyata](/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/foto-saklar-tombol.jpg)

*Foto: contoh komponen microswitch/saklar tombol nyata. Sumber: Sonett72/Wikimedia Commons, [Microswitches](https://commons.wikimedia.org/wiki/File:Microswitches.jpg), Public domain, akses 2026-12-27.*

## Langkah-langkah

### Langkah 1 — Buka proyek Wokwi

**Lakukan:**
1. Buka [https://wokwi.com/](https://wokwi.com/) → proyek baru.
2. Pilih **Arduino Uno**.
3. Siapkan area diagram dan editor kode.

**Hasil yang diharapkan:** Proyek baru siap.

![Tangkapan layar proyek Arduino Uno di Wokwi](/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/screenshot-wokwi-arduino.png)

*Gambar: tangkapan layar proyek Arduino Uno di Wokwi (karya sendiri, diambil 2026-12-27). Tampilan dapat berubah.*

### Langkah 2 — Rangkai pushbutton dan LED

**Lakukan:**
1. Tambah 1 LED + 1 resistor 220Ω, dan 1 pushbutton.
2. Sambungkan LED:
   - anoda (+) → resistor → **pin 13** (Arduino Uno; bisa juga pin 8/2 sesuai pilihan)
   - katoda (-) → **GND**
3. Sambungkan pushbutton:
   - satu sisi → **pin 2**
   - sisi lain → **GND**
4. Kita akan pakai `INPUT_PULLUP`, jadi tidak perlu resistor eksternal untuk tombol.

**Hasil yang diharapkan:** Rangkaian tombol dan LED terhubung benar.

![Diagram rangkaian toggle pushbutton dan LED](/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/diagram-rangkaian-toggle-button-led.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate (contoh Arduino Uno).*

### Langkah 3 — Tulis kode toggle (simpan state)

**Lakukan:** Masukkan kode ini:

```cpp
const int PIN_TOMBOL = 2;
const int PIN_LED = 13;

bool ledMenyala = false;          // state LED
int statusTombolSebelumnya = HIGH; // karena INPUT_PULLUP: HIGH = tidak ditekan

void setup() {
  pinMode(PIN_TOMBOL, INPUT_PULLUP);
  pinMode(PIN_LED, OUTPUT);
  digitalWrite(PIN_LED, LOW);
}

void loop() {
  int statusTombolSekarang = digitalRead(PIN_TOMBOL);

  // deteksi saat tombol BARU ditekan (HIGH -> LOW)
  if (statusTombolSebelumnya == HIGH && statusTombolSekarang == LOW) {
    ledMenyala = !ledMenyala; // balik state: true jadi false, false jadi true
    digitalWrite(PIN_LED, ledMenyala ? HIGH : LOW);
    delay(50); // debounce sederhana
  }

  statusTombolSebelumnya = statusTombolSekarang;
}
```

**Penjelasan sederhana:**
- `ledMenyala` menyimpan keadaan LED (ON/OFF).
- `INPUT_PULLUP` membuat pin tombol bernilai `HIGH` saat tidak ditekan, dan `LOW` saat ditekan (terhubung ke GND).
- Kita mendeteksi **momen perubahan** (HIGH → LOW), bukan “selama ditekan”. Jadi satu tekan = satu toggle.
- `delay(50)` membantu mengurangi efek *bouncing*.

**Hasil yang diharapkan:** Kode siap dijalankan.

### Langkah 4 — Jalankan simulasi dan uji

**Lakukan:**
1. Klik **Start**.
2. Tekan tombol sekali → LED menyala.
3. Lepas, tekan lagi → LED mati.
4. Ulangi beberapa kali.

**Hasil yang diharapkan:** LED berubah state setiap kali tombol ditekan (toggle), bukan hanya saat ditahan.

![Diagram logika toggle state](/images/artikel/tombol-toggle-led-wokwi-simpan-keadaan-kelas-xii/diagram-logika-toggle-state.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### Langkah 5 — Eksperimen

**Lakukan:**
- Hapus `delay(50)` lalu coba. Apakah kadang toggle loncat?
- Ganti LED ke pin lain (sesuaikan kode + rangkaian).
- Tambah `Serial.println(ledMenyala)` (dan `Serial.begin(9600)` di setup) untuk melihat state.

**Hasil yang diharapkan:** Kamu paham kenapa state dan deteksi perubahan itu penting.

## Verifikasi hasil

- [ ] Simulasi berjalan tanpa error.
- [ ] Tekan sekali → LED nyala; tekan lagi → LED mati.
- [ ] Menahan tombol tidak membuat LED berkedip cepat.
- [ ] Kamu bisa menjelaskan fungsi variabel `ledMenyala`.
- [ ] Kamu bisa menjelaskan kenapa ada `statusTombolSebelumnya`.

## Troubleshooting / kesalahan umum

- **Gejala:** LED hanya nyala saat tombol ditahan. → **Penyebab:** kode masih mode langsung, bukan toggle. → **Solusi:** simpan state dan deteksi perubahan HIGH→LOW.
- **Gejala:** Sekali tekan tapi LED toggle berkali-kali. → **Penyebab:** bouncing / tidak ada debounce. → **Solusi:** tambah `delay(50)` atau logika debounce.
- **Gejala:** Tombol kebalik (logika terbalik). → **Penyebab:** lupa INPUT_PULLUP (LOW saat ditekan). → **Solusi:** gunakan `INPUT_PULLUP` dan cek kondisi LOW.
- **Gejala:** LED tidak merespons. → **Penyebab:** pin salah / rangkaian salah. → **Solusi:** samakan pin kode dan wiring.
- **Gejala:** Toggle terasa “telat”. → **Penyebab:** delay terlalu besar. → **Solusi:** gunakan delay kecil (20–50 ms).

## Tantangan lanjutan

1. Buat 2 tombol: satu untuk ON, satu untuk OFF.
2. Toggle 2 LED bergantian.
3. Tekan lama (long press) untuk fungsi berbeda (mis. reset).
4. Terapkan ide ini ke “saklar pintar”: state bisa dikirim/ditampilkan (konsep IoT).

## Video pembelajaran

[Arduino Tutorial 28: Using a Pushbutton as a Toggle Switch (Paul McWhorter)](https://www.youtube.com/watch?v=aMato4olzi8)

[Arduino - Turn LED On and Off With Push Button (Robotics Back-End)](https://www.youtube.com/watch?v=ZoaUlquC6x8)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-27. Judul/penyedia/ketersediaan dapat berubah. Video berbahasa Inggris sebagai pelengkap praktik.

## Ringkasan

- Toggle berarti menyimpan **state** (ON/OFF), bukan hanya membaca tombol sesaat.
- Deteksi **perubahan** tombol (HIGH→LOW) membuat satu tekan = satu toggle.
- Debounce sederhana (`delay` kecil) membantu mengatasi bouncing.
- Konsep state ini dasar untuk saklar pintar dan kontrol IoT.

---
title: "AI Praktik: Mengubah Teks Jadi Suara untuk Video Pembelajaran"
date: 2026-12-31
publishedAt: "2026-12-31T14:00:00Z"
description: "Praktik mengubah naskah pendek jadi narasi suara dengan AI, lalu menggabungkannya ke slide atau video pembelajaran secara rapi, jelas, dan mudah dipraktikkan."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "tts", "text-to-speech", "video-pembelajaran", "narasi", "audio"]
sumber:
  - nama: "BBPMP Jawa Tengah Kemendikdasmen - Merubah Teks Menjadi Suara Menggunakan ElevenLabs"
    url: "https://bbpmpjateng.kemendikdasmen.go.id/elevenlabs-teks-menjadi-suara/"
    catatan: "sumber resmi instansi Kemendikdasmen; panduan praktik TTS untuk kebutuhan konten; akses 2026-12-31. Fitur/layanan dapat berubah."
  - nama: "OpenAI Developers - Text to speech"
    url: "https://developers.openai.com/api/docs/guides/text-to-speech"
    catatan: "sumber resmi; penjelasan konsep TTS dan praktik menghasilkan audio dari teks; akses 2026-12-31. Fitur/model dapat berubah."
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "sumber resmi; praktik instruksi jelas dan iterasi saat memakai AI untuk merapikan naskah; akses 2026-12-31. Panduan dapat berubah."
  - nama: "CLSTR ID (YouTube) - Text to Speech Bahasa Indonesia Gratis! -  Elevenlabs"
    url: "https://www.youtube.com/watch?v=YdhmowkFz0U"
    catatan: "sumber video edukasi/praktik (bukan kanal resmi Kemendikdasmen); relevan untuk contoh praktik TTS Bahasa Indonesia; diperiksa 2026-12-31 (oEmbed judul/kanal tersedia); konten dapat berubah."
image: "/images/artikel/ai-praktik-mengubah-teks-jadi-suara-untuk-video-pembelajaran/cover.svg"
draft: false
---

Tidak semua orang nyaman merekam suara sendiri. Kadang tidak ada mikrofon, kadang waktunya mepet, kadang suaranya sudah direkam tapi salah terus.

Di situ teknologi **text-to-speech (TTS)** bisa membantu. Kamu menulis naskah pendek, AI mengubahnya jadi suara, lalu suara itu digabung ke slide atau video pembelajaran.

Kuncinya bukan cuma "alatnya apa", tapi **naskahnya**. Naskah yang jelas akan menghasilkan narasi yang enak didengar.

![Diagram alur mengubah naskah teks menjadi narasi lalu video pembelajaran](/images/artikel/ai-praktik-mengubah-teks-jadi-suara-untuk-video-pembelajaran/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah praktik ini, kamu dapat:

- Menulis naskah narasi pendek yang jelas untuk video pembelajaran.
- Merapikan teks agar enak dibaca oleh sistem TTS.
- Mengubah teks menjadi audio narasi dengan alat TTS.
- Menggabungkan audio ke slide/video dan mengecek hasilnya.

## Aturan aman dan etis

- **Jangan meniru/kloning suara orang nyata tanpa izin.** Ini masalah etika dan bisa bermasalah secara hukum/aturan layanan.
- **Jangan pakai narasi AI untuk menyesatkan.** Misalnya menyamar sebagai orang lain atau menyebarkan informasi palsu.
- **Cek izin dan ketentuan alat.** Setiap layanan TTS punya aturan penggunaan, batas gratis, dan lisensi hasil audio.
- **Transparan bila perlu.** Untuk konteks tertentu (kelas/publikasi), sebutkan bahwa narasi dibuat dengan bantuan AI.
- **Tetap cek fakta naskah.** TTS hanya membacakan teks; kalau naskah salah, suaranya tetap salah.

## Konsep singkat

**Text-to-speech (TTS)** adalah teknologi yang mengubah teks menjadi suara. Kamu memberi naskah, memilih suara/bahasa, lalu sistem menghasilkan audio.

Untuk video pembelajaran singkat, kamu biasanya butuh:

- naskah 30–60 detik,
- suara yang jelas,
- tempo tidak terlalu cepat,
- audio yang sinkron dengan slide.

## Contoh naskah pendek

Topik: waspada tautan phishing.

```text
Pernah dapat pesan berisi tautan hadiah, tapi terasa aneh?

Hati-hati. Itu bisa jadi phishing.
Phishing adalah trik untuk mencuri data, seperti kata sandi atau kode OTP.

Sebelum klik, cek tiga hal.
Satu, siapa pengirimnya.
Dua, alamat tautannya masuk akal atau tidak.
Tiga, apakah pesan itu memaksa kamu buru-buru.

Kalau ragu, jangan klik. Cek lewat situs atau aplikasi resmi.
```

Naskah ini sekitar 45–60 detik jika dibaca normal (perkiraan, tergantung kecepatan suara).

## Langkah-langkah

![Alur mengubah naskah teks menjadi narasi video pembelajaran](/images/artikel/ai-praktik-mengubah-teks-jadi-suara-untuk-video-pembelajaran/diagram-alur-teks-ke-narasi.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### Langkah 1 — Tulis naskah pendek

Mulai dari 1 pesan utama. Gunakan struktur sederhana:

- **Pembuka:** tarik perhatian.
- **Inti:** 2–3 poin penting.
- **Penutup:** ajakan atau ringkasan.

Template naskah:

```text
[Pembuka: pertanyaan/masalah]

[Inti poin 1]
[Inti poin 2]
[Inti poin 3]

[Penutup: ajakan/ringkasan]
```

**Hasil yang diharapkan:** naskah bisa dibaca dalam 30–60 detik.

### Langkah 2 — Rapikan naskah agar enak didengar

TTS membaca apa yang kamu tulis. Jadi tulis dengan "ramah suara".

![Tips menulis naskah yang enak didengar TTS](/images/artikel/ai-praktik-mengubah-teks-jadi-suara-untuk-video-pembelajaran/diagram-tips-naskah-suara.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

Checklist rapikan:

- Kalimat pendek, satu ide per kalimat.
- Pakai tanda baca (titik, koma, tanda tanya).
- Tulis singkatan dengan jelas. Contoh: "kode OTP", bukan "otp" tanpa konteks.
- Tulis angka penting dengan jelas. Jika perlu, tulis bentuk ucapannya: "tiga puluh detik".
- Hindari paragraf panjang.

Kamu juga bisa minta AI merapikan naskah (bukan membuat fakta baru):

```text
Rapikan naskah berikut agar enak dibacakan text-to-speech untuk video pembelajaran 45 detik.
Aturan:
- jangan menambah fakta baru,
- gunakan kalimat pendek,
- perbaiki tanda baca,
- tandai bagian pembuka, inti, penutup.
Naskah:
[tempel naskah]
```

### Langkah 3 — Ubah teks jadi suara (TTS)

Pilih alat TTS yang kamu punya aksesnya. Contohnya bisa ElevenLabs, Narakeet, TTSFree, Clipchamp, atau alat TTS lain. Tampilan dan batas gratis bisa berbeda.

Langkah umum:

1. Buka alat TTS.
2. Pilih bahasa **Indonesia** (jika tersedia).
3. Pilih suara yang jelas dan cocok untuk materi pembelajaran.
4. Tempel naskah.
5. Atur kecepatan (jangan terlalu cepat).
6. Klik **Preview/Generate**.
7. Dengarkan dulu. Kalau ada salah ucap, perbaiki naskah.
8. Unduh audio (biasanya MP3/WAV).

**Hasil yang diharapkan:** ada file audio narasi yang jelas.

Tips cepat:

- Kalau nama asing/singkatan salah ucap, tulis versi fonetik sederhana.
- Kalau jeda kurang pas, pecah kalimat atau tambah koma/titik.
- Simpan naskah final bersama file audio agar mudah direvisi.

### Langkah 4 — Gabungkan audio ke slide/video

Pilih cara yang paling mudah untukmu.

**Opsi A — CapCut (video):**

1. Buat slide di PowerPoint/Canva/Google Slides, lalu ekspor sebagai gambar/video.
2. Buka CapCut, buat proyek baru.
3. Masukkan slide/gambar.
4. Masukkan file audio narasi.
5. Atur durasi tiap slide agar pas dengan suara.
6. Tambahkan teks singkat/subtitle bila perlu.
7. Ekspor video.

**Opsi B — Clipchamp (video):**

1. Buka proyek video.
2. Impor slide/gambar dan audio.
3. Letakkan audio di timeline.
4. Sinkronkan potongan slide dengan narasi.
5. Ekspor.

**Opsi C — PowerPoint/Google Slides (presentasi):**

1. Sisipkan audio ke slide yang sesuai.
2. Atur agar diputar otomatis atau saat klik (sesuai kebutuhan).
3. Coba mode presentasi dan cek sinkronnya.

> Catatan: nama menu bisa berbeda tergantung versi aplikasi.

### Langkah 5 — Cek hasil akhir

Sebelum dibagikan ke siswa/kelas, cek:

- [ ] Pelafalan nama/istilah sudah benar.
- [ ] Tempo tidak terlalu cepat.
- [ ] Volume cukup jelas (tidak terlalu kecil/pecah).
- [ ] Narasi sinkron dengan slide.
- [ ] Isi naskah benar dan tidak berlebihan.
- [ ] Ada subtitle/teks kunci bila membantu pemahaman.

Jika ada yang kurang pas, perbaiki naskah dulu, lalu generate ulang audio.

## Template prompt untuk merapikan naskah

```text
Peran: editor naskah video pembelajaran.
Tugas: rapikan naskah narasi berikut agar cocok untuk text-to-speech.

Konteks:
- Audiens: [siswa SMA/umum]
- Durasi target: [30/45/60 detik]
- Topik: [topik]

Naskah:
[tempel naskah]

Aturan:
- Jangan menambah fakta baru.
- Gunakan kalimat pendek dan jelas.
- Perbaiki tanda baca untuk jeda alami.
- Beri format: Pembuka, Inti, Penutup.
- Tandai kata yang mungkin sulit diucapkan TTS.
```

## Kesalahan umum

- **Naskah terlalu panjang.** Video jadi berat. Mulai dari 30–60 detik.
- **Kalimat terlalu berbelit.** Pecah jadi kalimat pendek.
- **Tidak cek pelafalan.** Singkatan, nama, dan istilah asing sering salah ucap.
- **Audio tidak sinkron dengan slide.** Potong/atur durasi slide sesuai narasi.
- **Langsung percaya hasil pertama.** Preview dulu, lalu revisi.
- **Lupa etika suara.** Jangan kloning suara orang lain tanpa izin.

## Latihan singkat

1. Pilih satu topik pelajaran (contoh: kata sandi kuat, jejak digital, atau algoritma).
2. Tulis naskah 45 detik dengan struktur pembuka–inti–penutup.
3. Rapikan naskah agar ramah TTS.
4. Buat audio narasi dengan alat TTS pilihanmu.
5. Gabungkan ke 3 slide sederhana, lalu cek sinkron dan pelafalannya.

## Foto contoh (konteks nyata)

![Setup laptop dan mikrofon di meja kerja sebagai konteks produksi audio](/images/artikel/ai-praktik-mengubah-teks-jadi-suara-untuk-video-pembelajaran/foto-setup-audio-laptop.jpg)
*Foto: Dejan Krsmanovic (Flickr) via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Small_Bedroom_Recording_Studio_(46148886084).jpg) · lisensi: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0) · akses 2026-12-31. (diubah: resize ke lebar 1280px dari Wikimedia Commons). Contoh konteks nyata perangkat kerja audio/video; pada praktik TTS, narasi bisa dihasilkan dari teks lalu digabung ke slide/video.*

## Video pembelajaran

[Text to Speech Bahasa Indonesia Gratis! -  Elevenlabs (CLSTR ID)](https://www.youtube.com/watch?v=YdhmowkFz0U)

> Catatan akses: video disematkan dari YouTube (domain privasi `youtube-nocookie`), diperiksa 2026-12-31. Judul/kanal: "Text to Speech Bahasa Indonesia Gratis! -  Elevenlabs" - CLSTR ID (terverifikasi lewat oEmbed). Video relevan sebagai contoh praktik TTS Bahasa Indonesia (bukan kanal resmi Kemendikdasmen). Judul/penyedia/ketersediaan dapat berubah.

## Cek hasil

- [ ] Naskah singkat, jelas, dan enak didengar saat dibaca.
- [ ] Pelafalan/tempo audio sudah dicek (terutama istilah/angka).
- [ ] Hak cipta naskah/suara sudah aman sebelum dipublikasikan.

## Ringkasan

- TTS memudahkan naskah pendek berubah jadi narasi untuk video pembelajaran.
- Kualitas suara sangat dipengaruhi kualitas naskah: singkat, jelas, dan punya jeda.
- Setelah audio jadi, gabungkan ke slide/video lalu cek pelafalan, tempo, dan sinkron.
- Gunakan AI secara etis: jangan kloning suara tanpa izin dan jangan menyebarkan narasi menyesatkan.

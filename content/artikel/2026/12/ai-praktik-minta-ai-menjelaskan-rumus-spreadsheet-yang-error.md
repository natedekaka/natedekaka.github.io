---
title: "AI Praktik: Minta AI Menjelaskan Rumus Spreadsheet yang Error"
date: 2026-12-31
publishedAt: "2026-12-31T11:00:00Z"
description: "Praktik meminta AI menjelaskan rumus spreadsheet yang error: tempel rumus rusak, AI tunjukkan letak salah, beri versi perbaikan, lalu kamu uji hasilnya."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "prompt-engineering"]
tags: ["ai", "ai-umum", "literasi-ai", "prompt", "spreadsheet", "excel", "google-sheets", "rumus", "debug"]
sumber:
  - nama: "Microsoft Support - How to correct a #VALUE! error"
    url: "https://support.microsoft.com/en-us/office/how-to-correct-a-value-error-15e1b616-fbf2-4147-9c0b-0a11a20e409e"
    catatan: "sumber resmi; penjelasan penyebab dan cara memperbaiki error #VALUE! di Excel; akses 2026-12-31. Isi dapat berubah sesuai versi."
  - nama: "Microsoft Support - How to correct a #REF! error"
    url: "https://support.microsoft.com/en-us/office/how-to-correct-a-ref-error-822c8e46-e610-4d02-bf29-ec4b8c5ff4be"
    catatan: "sumber resmi; penyebab #REF! (referensi tidak valid/terhapus/di luar rentang) dan cara memperbaikinya; akses 2026-12-31."
  - nama: "Microsoft Support - How to correct a #N/A error"
    url: "https://support.microsoft.com/en-us/office/how-to-correct-a-n-a-error-a9708411-f82e-4e1b-8a7e-28c28311b993"
    catatan: "sumber resmi; penyebab #N/A pada fungsi lookup (mis. nilai tidak ditemukan) dan cara memperbaikinya; akses 2026-12-31."
  - nama: "Google Docs Editors Help - Fix errors in formulas"
    url: "https://support.google.com/docs/answer/3090849"
    catatan: "sumber resmi; daftar error rumus di Google Sheets (mis. #DIV/0!, #ERROR!, #N/A, #NAME?, #NUM!, #REF!, #VALUE!) dan arti umumnya; akses 2026-12-31. Fitur dapat berubah."
  - nama: "OpenAI Help Center - Best practices for prompt engineering with the OpenAI API"
    url: "https://help.openai.com/en/articles/6654000-best-practices-for-prompt-engineering-with-the-openai-api"
    catatan: "sumber resmi; praktik instruksi jelas, konteks, contoh, dan iterasi; akses 2026-12-31. Panduan dapat berubah."
  - nama: "Google AI for Developers - Prompt design strategies"
    url: "https://ai.google.dev/gemini-api/docs/prompting-strategies"
    catatan: "sumber resmi; strategi prompt (instruksi jelas, format/struktur output, iterasi); akses 2026-12-31. Panduan dapat berubah."
  - nama: "Excel Up North (YouTube) - 5 Excel Errors and How To Fix Them | Office 365"
    url: "https://www.youtube.com/watch?v=d68a8V0QOzY"
    catatan: "sumber video edukasi (bukan kanal resmi Microsoft); relevan untuk contoh error umum Excel (####, #DIV/0!, #REF!, #VALUE!, #NAME?) dan cara memperbaikinya; diperiksa 2026-12-31 (oEmbed judul/kanal tersedia); konten dapat berubah."
image: "/images/artikel/ai-praktik-minta-ai-menjelaskan-rumus-spreadsheet-yang-error/cover.svg"
draft: false
---

Pernah menulis rumus spreadsheet, lalu yang muncul malah `#VALUE!`, `#REF!`, atau `#N/A`? Rasanya seperti komputer marah, tapi tidak bilang alasannya.

Di praktik ini, kamu akan memakai AI sebagai teman debug rumus. Kamu tempel rumus yang rusak, jelaskan tujuannya, lalu minta AI menunjukkan letak salah dan versi perbaikannya. Yang paling penting: **kamu tetap menguji hasilnya**.

![Diagram meminta AI menjelaskan rumus spreadsheet yang error](/images/artikel/ai-praktik-minta-ai-menjelaskan-rumus-spreadsheet-yang-error/cover.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan

Setelah praktik ini, kamu dapat:

- Menjelaskan rumus yang error ke AI dengan konteks yang cukup.
- Meminta AI menunjukkan letak kesalahan, bukan hanya memberi rumus baru.
- Membaca arti error umum spreadsheet (`#DIV/0!`, `#VALUE!`, `#REF!`, `#NAME?`, `#N/A`, `#####`).
- Menguji perbaikan rumus dengan beberapa kasus sebelum dipakai.

## Kapan praktik ini berguna

- Rumus lookup tidak menemukan data (`#N/A`).
- Rumus tiba-tiba rusak setelah kolom/baris dihapus (`#REF!`).
- Rumus gagal karena tipe data salah, misalnya teks dihitung seperti angka (`#VALUE!`).
- Nama fungsi salah ketik atau fungsi tidak dikenali (`#NAME?`).
- Hasil rumus benar secara teknis, tapi logikanya salah.

## Kenali dulu pesan error-nya

Sebelum minta bantuan AI, lihat dulu pesan error. Ini membantu kamu menulis prompt yang lebih tepat.

| Error | Arti umum (singkat) | Contoh penyebab |
|---|---|---|
| `#DIV/0!` | Membagi dengan nol/kosong | `=A2/B2` tapi B2 kosong |
| `#VALUE!` | Tipe data/argumen tidak cocok | Menjumlahkan teks "10.000" dengan cara yang tidak cocok, atau argumen salah |
| `#REF!` | Referensi sel tidak valid | Kolom yang dipakai rumus terhapus, atau indeks kolom keluar rentang |
| `#NAME?` | Nama fungsi/range tidak dikenali | Salah ketik `=VLOKUP(...)` |
| `#N/A` | Nilai tidak ditemukan | VLOOKUP/XLOOKUP mencari kode yang memang tidak ada |
| `#####` | Kolom terlalu sempit / hasil tidak bisa ditampilkan | Lebar kolom kurang, atau nilai tanggal/waktu negatif (tergantung kasus) |

Catatan: arti detail bisa berbeda antara Excel dan Google Sheets. Jika ragu, cek dokumentasi resmi aplikasi yang kamu pakai.

## Contoh situasi: spreadsheet nilai kelas

![Foto closeup spreadsheet Excel di layar laptop](/images/artikel/ai-praktik-minta-ai-menjelaskan-rumus-spreadsheet-yang-error/foto-closeup-excel-spreadsheet.jpg)
*Gambar: foto closeup template spreadsheet Excel di layar laptop. Texas State Library and Archives Commission (Austin, TX, United States), via [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Closeup_of_Excel_Spreadsheet_template_to_track_printouts_(29911005444).jpg), lisensi [CC BY 2.0](https://creativecommons.org/licenses/by/2.0). Diakses 2026-12-31. Tidak diubah (hanya disalin ke ukuran lokal).*

Misalnya kamu punya data sederhana:

| A (Kode) | B (Nama) | C (Nilai) |
|---|---|---|
| S01 | Ani | 85 |
| S02 | Budi | 90 |
| S03 | Cici | 78 |

Kamu ingin mengambil nilai berdasarkan kode di sel `E2`, tapi rumusnya error.

## Langkah-langkah

![Alur debug rumus spreadsheet dengan AI](/images/artikel/ai-praktik-minta-ai-menjelaskan-rumus-spreadsheet-yang-error/diagram-debug-rumus.svg)
*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

### Langkah 1 — Tempel rumus rusak dan beri konteks

Jangan hanya kirim "ini kenapa error?". AI butuh konteks.

**Prompt:**

```text
Saya pakai Google Sheets (locale Indonesia, pemisah argumen titik koma).
Saya punya data:
A1:C4 = Kode, Nama, Nilai
Contoh: S01 Ani 85; S02 Budi 90; S03 Cici 78.

Rumus saya di F2:
=VLOOKUP(E2;A2:C4;4;0)

Tujuan rumus: ambil Nilai berdasarkan Kode di E2.
Hasilnya error: #REF!

Tolong jelaskan letak kesalahannya, kenapa error itu muncul,
lalu beri rumus perbaikannya. Jangan langsung pakai IFERROR dulu.
```

Kenapa prompt ini bagus?

- Ada aplikasi dan locale/pemisah.
- Ada struktur data.
- Ada rumus persis.
- Ada tujuan rumus.
- Ada pesan error.
- Ada batasan: jangan sembunyikan error dulu.

### Langkah 2 — Minta AI tunjukkan letak salahnya

Kalau jawaban AI langsung memberi rumus baru, minta penjelasan dulu.

**Prompt lanjutan:**

```text
Sebelum memberi rumus baru, jelaskan:
1. Bagian mana dari rumus yang salah.
2. Kenapa Excel/Sheets memberi error #REF! pada kasus ini.
3. Apa yang harus dicek di data saya.
```

Untuk contoh di atas, kesalahan utamanya adalah **indeks kolom 4**, padahal rentang `A2:C4` hanya punya 3 kolom (A=1, B=2, C=3). Karena itu muncul `#REF!`.

### Langkah 3 — Minta versi perbaikan

Setelah penyebab jelas, minta perbaikan.

**Prompt lanjutan:**

```text
Sekarang beri rumus perbaikannya.
Jelaskan perubahan yang kamu lakukan.
Kalau ada alternatif yang lebih mudah dibaca (mis. XLOOKUP), sebutkan juga.
```

**Contoh perbaikan:**

```text
=VLOOKUP(E2;A2:C4;3;0)
```

Perubahan: indeks kolom dari `4` menjadi `3` karena kolom Nilai ada di kolom ke-3 dalam rentang `A2:C4`.

Alternatif (jika tersedia):

```text
=XLOOKUP(E2;A2:A4;C2:C4)
```

`XLOOKUP` bisa lebih mudah dibaca karena kolom kunci dan kolom hasil dipisah jelas. Tapi ketersediaannya tergantung aplikasi/versi.

### Langkah 4 — Uji dengan 2-3 kasus

Ini langkah yang sering dilewatkan. Rumus "tidak error" belum tentu benar.

Uji minimal:

- **Kasus normal:** `E2 = S02` → hasil harus `90`.
- **Data tidak ada:** `E2 = S99` → lihat hasilnya (`#N/A` bisa muncul; itu sinyal berguna).
- **Input kosong:** `E2` kosong → apa hasilnya?
- **Tipe data berbeda:** `E2` berisi `1` (angka) tapi data kode berupa teks `S01` → cocok tidak?

Kalau ada kasus gagal, kirim balik ke AI:

```text
Rumus perbaikanmu: =VLOOKUP(E2;A2:C4;3;0)
Hasil uji:
- E2=S02 -> 90 (benar)
- E2=S99 -> #N/A
- E2 kosong -> #N/A

Saya ingin kalau E2 kosong hasilnya kosong saja, bukan #N/A.
Tapi kalau kode tidak ditemukan, tetap tampilkan pesan "Kode tidak ada".
Perbaiki rumusnya.
```

### Langkah 5 — Minta versi yang lebih aman (bila perlu)

Setelah rumus dasar benar, baru minta versi tahan banting.

Contoh kebutuhan aman:

- Sel kosong jangan menghasilkan error.
- Nilai tidak ditemukan tampilkan pesan jelas.
- Rumus tidak pecah saat baris bertambah.

Tapi hati-hati: jangan buru-buru membungkus semuanya dengan `IFERROR`. `IFERROR` bisa menyembunyikan masalah penting.

**Prompt:**

```text
Rumus dasar sudah benar. Sekarang buat versi yang lebih aman.
Syarat:
- Jika E2 kosong, hasil kosong.
- Jika kode tidak ditemukan, tampilkan "Kode tidak ada".
- Jangan sembunyikan error lain yang tidak relevan tanpa alasan.
Jelaskan trade-off-nya.
```

## Contoh prompt debug yang bisa dipakai ulang

```text
Saya pakai [Excel/Google Sheets], pemisah argumen [koma/titik koma].

Tujuan rumus: [jelaskan tujuan].
Lokasi rumus: [mis. F2].
Rumus saya:
[tempel rumus]

Contoh data:
[tempel 3-5 baris]

Hasil yang muncul: [error/hasil salah]
Hasil yang saya harapkan: [contoh hasil benar]

Tolong:
1. Jelaskan penyebab errornya.
2. Tunjukkan bagian rumus yang salah.
3. Beri versi perbaikan.
4. Beri 2 kasus uji untuk memastikan rumus benar.
Jangan pakai IFERROR dulu kecuali saya minta.
```

## Kesalahan umum saat minta AI memperbaiki rumus

- **Tidak menyebut aplikasi.** Rumus Excel dan Google Sheets mirip, tapi tidak selalu sama.
- **Tidak menyebut pemisah argumen.** Di sebagian locale, rumus memakai `;` bukan `,`.
- **Tidak memberi contoh data.** AI jadi menebak struktur tabel.
- **Hanya bilang "perbaiki".** Lebih baik minta penjelasan penyebab dulu.
- **Langsung pakai IFERROR.** Error jadi hilang, tapi masalah akar belum beres.
- **Tidak uji kasus tepi.** Data kosong, duplikat, atau tipe data salah bisa memunculkan bug baru.

## Video pembelajaran

Video berikut menjelaskan beberapa error Excel yang umum dan cara memperbaikinya. Perhatikan bahwa antarmuka bisa berbeda tergantung versi Excel.

[5 Excel Errors and How To Fix Them | Office 365 (YouTube, Excel Up North)](https://www.youtube.com/watch?v=d68a8V0QOzY)

*Catatan akses: video YouTube, diperiksa 2026-12-31. Pemutar menggunakan domain `youtube-nocookie`. Konten video dapat berubah/tersedia tergantung pemilik kanal.*

## Latihan singkat

1. Ambil satu rumus spreadsheet kamu yang pernah error (atau buat contoh error sengaja).
2. Tulis prompt dengan format: aplikasi, tujuan, rumus, contoh data, error, hasil yang diharapkan.
3. Minta AI menjelaskan penyebabnya dulu, baru minta perbaikan.
4. Uji rumus perbaikan dengan 3 kasus: normal, kosong, dan data tidak ditemukan.

## Cek hasil

- [ ] Aku paham penyebab error-nya (bukan cuma dapat rumus baru).
- [ ] Rumus perbaikan sudah diuji di kasus normal, kosong, dan data tidak ditemukan.
- [ ] Aku tahu kapan rumus ini bisa gagal lagi.

## Ringkasan

- AI bisa membantu menjelaskan rumus spreadsheet yang error, asal kamu memberi konteks lengkap.
- Minta AI menjelaskan **penyebab** dulu, bukan hanya memberi rumus pengganti.
- Kenali error umum (`#DIV/0!`, `#VALUE!`, `#REF!`, `#NAME?`, `#N/A`, `#####`) agar promptmu lebih tepat.
- Selalu uji rumus perbaikan dengan beberapa kasus sebelum dipakai ke data asli.
- Kamu berhasil kalau kamu bisa menjelaskan kenapa rumus awal salah dan kenapa rumus baru lebih aman.

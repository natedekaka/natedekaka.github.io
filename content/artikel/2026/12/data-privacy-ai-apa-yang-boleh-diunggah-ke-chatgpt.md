---
title: "Data Privacy & AI: Apa yang Boleh dan Tidak Boleh Diunggah ke ChatGPT"
date: 2026-12-24
publishedAt: "2026-12-23T22:58:33Z"
description: "Panduan lengkap data privacy saat memakai ChatGPT untuk siswa dan guru: ke mana data pergi, zona boleh/hati-hati/jangan, contoh kasus, checklist 5 detik, aturan kelas, dan sumber resmi."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "etika-ai", "privasi"]
tags: ["ai", "data-privacy", "chatgpt", "etika-ai", "literasi-digital", "informatika-sma", "guru"]
sumber:
  - nama: "OpenAI Help Center - Data controls in ChatGPT"
    url: "https://help.openai.com/en/articles/7730893-data-controls-faq"
    catatan: "setelan pelatihan model, temporary chat, ekspor & hapus data; akses 2026-12-24"
  - nama: "OpenAI Help Center - How your data is used to improve model performance"
    url: "https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance"
    catatan: "perbedaan akun pribadi dan workspace terkelola, catatan feedback; akses 2026-12-24"
  - nama: "OpenAI Help Center - Temporary chat in ChatGPT"
    url: "https://help.openai.com/en/articles/8914046-temporary-chat"
    catatan: "retensi hingga 30 hari untuk keamanan dan aturan penyimpanan; akses 2026-12-24"
  - nama: "UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "dasar hukum pelindungan data pribadi di Indonesia; akses 2026-12-24"
image: "/images/artikel/data-privacy-ai-chatgpt/cover.svg"
draft: false
---

Seorang siswa membuka ChatGPT, mengunggah tangkapan layar daftar nilai kelas, lalu mengetik: *"Tolong buatkan grafik perbandingan dan komentari siswa yang perlu bimbingan."* Nama lengkap, NISN, dan nilai tiap orang ikut terkirim. Niatnya baik—ingin belajar memvisualisasikan data. Tetapi dalam lima detik itu, data pribadi puluhan teman berpindah ke luar perangkat sekolah.

Atau seorang guru menempel soal ujian yang belum dirilis agar "dicek kelayakannya". Atau kamu meminta AI merapikan kode proyek yang masih menyimpan API key.

Semua itu bukan soal "AI itu jahat". Ini soal **memilih dengan sadar apa yang boleh masuk ke kolom prompt**. Artikel ini membahas ke mana data pergi, apa yang boleh dan tidak boleh diunggah, contoh kasus, checklist aman, serta aturan kelas yang bisa kamu dan gurumu sepakati bersama.

![Perisai di atas layar obrolan dengan tiga zona: boleh, hati-hati, dan jangan](/images/artikel/data-privacy-ai-chatgpt/cover.svg)

## Tujuan belajar

Setelah membaca artikel ini, kamu diharapkan dapat:

- Menjelaskan secara sederhana ke mana teks dan berkas pergi setelah dikirim ke AI.
- Membedakan tiga zona unggahan: boleh, anonimisasi dulu, dan jangan pernah.
- Membaca setelan privasi ChatGPT tanpa mengira satu tombol menyelesaikan semua risiko.
- Memutuskan dengan cepat menggunakan 5 pertanyaan sebelum `Ctrl+V`.
- Menyusun aturan kelas tentang penggunaan AI yang aman dan jujur.

## 1. Ke mana data pergi setelah kamu menekan Enter?

Begitu kamu mengirim prompt atau mengunggah berkas, isinya diproses di server penyedia layanan—bukan lagi hanya di ponsel atau laptopmu. Data bisa berada di **riwayat obrolan**, **log dan cadangan untuk keamanan**, serta—tergantung setelan dan jenis akun—**bisa ikut dipakai untuk memperbaiki model**.

![Alur data dari prompt dan berkas ke server penyedia, riwayat & retensi, setelan pelatihan model, serta jalur fitur pihak ketiga dan tautan bersama](/images/artikel/data-privacy-ai-chatgpt/alur-data.svg)

### Fakta setelan ChatGPT (diverifikasi 24 Des 2026)

Setelan dan kebijakan dapat berubah, jadi selalu cek halaman bantuan resmi. Per tanggal penulisan ini, dokumentasi OpenAI menyebutkan:

| Aspek | Akun pribadi (Free / Plus / Pro) | Workspace terkelola (Business / Enterprise / Edu) |
|---|---|---|
| Pelatihan model | Opsi **Improve the model for everyone** aktif secara default; dapat dimatikan di **Settings → Data controls** atau lewat Privacy Portal | Secara default konten **tidak** dipakai untuk melatih model; kebijakan admin tetap berlaku |
| Riwayat obrolan | Tetap tersimpan walau pelatihan dimatikan; hapus obrolan secara terpisah | Mengikuti aturan retensi organisasi |
| *Temporary chat* | Tidak masuk riwayat, tidak membuat/memperbarui memori, dan tidak dipakai melatih model **selama masih temporary**; salinan dapat disimpan hingga **30 hari** untuk keamanan; bila disimpan menjadi obrolan biasa | Sama, plus akses Compliance API untuk akun eligible |
| Feedback *thumbs up/down* | **Penting:** bila kamu memberi feedback pada akun pribadi, **seluruh percakapan terkait** dapat dipakai untuk pelatihan meskipun pelatihan sudah dimatikan | Tidak mengizinkan pelatihan kecuali organisasi mengaktifkannya |
| Ekspor & hapus akun | Tersedia lewat pengaturan akun / Privacy Portal | Diatur oleh pemilik workspace |

Dua hal yang sering tertukar:

- **Memory** (personalisasi jawaban) dan **model training** (pelatihan model) adalah **dua setelan berbeda**. Mematikan memori tidak otomatis mematikan pelatihan, dan sebaliknya.
- **Temporary chat bukan tombol hapus ajaib.** Ia mengurangi jejak di riwayat, tetapi tetap bisa disimpan sementara untuk keamanan, dan data yang kamu kirim ke **GPT/actions pihak ketiga** tunduk pada kebijakan pihak tersebut—bisa lebih lama dari 30 hari.

> **Tautan resmi (dengan tampilan screenshot resmi):** lihat panduan langkah demi langkah di [OpenAI Help Center: Data controls in ChatGPT](https://help.openai.com/en/articles/7730893-data-controls-faq) dan [Temporary chat in ChatGPT](https://help.openai.com/en/articles/8914046-temporary-chat). Tampilan antarmuka berubah mengikuti versi produk, jadi kami merujuk langsung ke dokumentasi resmi alih-alih menyimpan screenshot berhak cipta.

## 2. Tiga zona unggahan

Aturan paling praktis bukan menghafal daftar panjang, melainkan mengelompokkan data ke tiga zona.

![Tiga zona: hijau boleh, kuning anonimisasi dulu, merah jangan pernah diunggah](/images/artikel/data-privacy-ai-chatgpt/zona-unggahan.svg)

| Zona | Arti | Contoh untuk siswa & guru |
|---|---|---|
| **Hijau · Boleh** | Tidak ada identitas yang bisa ditelusuri, bukan rahasia | Soal latihan sendiri, karangan sendiri, penjelasan rumus umum, data fiktif (`Siswa A`, `60, 70, 80`), kode sendiri tanpa kunci |
| **Kuning · Anonimisasi dulu** | Ada data nyata, tetapi manfaatnya bisa didapat tanpa identitas | Tabel nilai kelas → ganti nama & NISN; screenshot → blur wajah/nomor; dokumen → hapus kop, tanggal, nomor surat; kode → hapus URL internal & token |
| **Merah · Jangan** | Data sensitif, milik orang lain, atau rahasia | NISN/NIK/KTP, alamat, nomor HP, rapor asli per siswa, foto wajah, password/OTP/API key, nomor kartu, soal ujian belum dirilis & kunci jawaban, chat pribadi, data medis |

**Ingat:** anonimisasi yang setengah-setengah tidak cukup. Nama di kolom komentar spreadsheet, nama file `Nilai_Kelas_XII_A_2026.xlsx`, atau foto wajah di sudut screenshot tetap bisa mengidentifikasi orang.

### Dasar hukum di Indonesia

UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi mengatur jenis data pribadi, hak subjek data, serta kewajiban pihak yang memproses data. Data seperti nama lengkap, NIK, nomor telepon, alamat, dan data pendidikan termasuk data pribadi yang perlu dijaga. Jadi, saat mengunggah data siswa ke layanan AI mana pun, guru dan sekolah perlu memastikan dasar pemrosesan, izin, dan kebijakan yang berlaku—bukan sekadar "coba saja dulu". *(Rujukan: BPK JDIH, UU 27/2022, akses 24 Des 2026.)*

## 3. Contoh kasus: apa yang salah dan apa yang harus dilakukan?

Kasus 1–4 adalah **skenario simulasi** untuk latihan kelas (bukan insiden nyata). Kasus 5 adalah contoh kebijakan platform yang terdokumentasi.

### Kasus 1 · Grafik nilai kelas (simulasi)

**Skenario:** Siswa mengunggah tabel nilai lengkap beserta nama dan NISN agar AI membuatkan grafik.

- **Masalah:** data pribadi siswa lain ikut terkirim tanpa izin; nama + NISN + nilai adalah kombinasi yang sensitif.
- **Perbaikan:** buat tabel baru berisi `Siswa A, Siswa B, ...` dan nilai saja, tanpa NISN. Unggah versi itu. Kalau butuh analisis per individu, gunakan data milik sendiri atau minta izin dan ikuti kebijakan sekolah.

### Kasus 2 · Soal ujian belum dirilis (simulasi)

**Skenario:** Guru menempel naskah ujian beserta kunci jawaban untuk "diminta mengecek tingkat kesulitan".

- **Masalah:** konten ujian bisa tersimpan di riwayat, dan kebocoran soal merusak keadilan penilaian.
- **Perbaikan:** deskripsikan **konsep** soal secara umum tanpa teks asli, misalnya *"Buat 3 soal latihan Pythagoras level menengah beserta pembahasan"*. AI menghasilkan soal baru, bukan menyalin naskah resmi.

### Kasus 3 · Screenshot chat grup (simulasi)

**Skenario:** Kamu minta AI meringkas percakapan grup yang memuat nomor HP dan alamat teman.

- **Masalah:** data itu bukan milikmu. Meringkasnya pun tetap berarti mengirim data pihak ketiga.
- **Perbaikan:** ketik ulang poin pentingnya dengan kata-katamu sendiri tanpa nama, nomor, atau alamat; atau minta izin teman terlebih dahulu.

### Kasus 4 · Kode proyek dengan API key (simulasi)

**Skenario:** Kamu minta AI memperbaiki bug, lalu menempel seluruh file `.env` yang berisi API key.

- **Masalah:** kunci yang terbaca orang lain bisa dipakai atas namamu (dan bisa menimbulkan biaya).
- **Perbaikan:** hapus kunci dari teks, ganti dengan `API_KEY=...`, lalu minta perbaikan logikanya. **Jika kunci sudah terlanjur dikirim atau di-commit: cabut dan rotasi kunci di penyedia layanan**—menghapus pesan saja tidak cukup.

### Kasus 5 · "Sudah matikan pelatihan, jadi aman kan?" (terdokumentasi)

Dokumentasi OpenAI menyatakan bahwa pada akun pribadi, **memberi feedback thumbs up/down dapat menyebabkan seluruh percakapan terkait dipakai untuk pelatihan**, bahkan setelah opsi *Improve the model for everyone* dimatikan. Ini contoh nyata kenapa setelan privasi tidak boleh dijadikan satu-satunya perlindungan: **yang paling aman tetap tidak mengirim data sensitif sejak awal.**

## 4. Checklist 5 detik sebelum `Ctrl+V`

![Lima pertanyaan: data pribadi, milik orang lain, rahasia/ujian, bisa dianonimisasi, sesuai aturan kelas](/images/artikel/data-privacy-ai-chatgpt/keputusan-5-detik.svg)

1. Ada **data pribadi** (nama, NISN, nomor, foto, nilai)? → *Ya: jangan kirim.*
2. Data ini **milik orang lain**? → *Ya: minta izin atau jangan kirim.*
3. Ini **rahasia / soal ujian belum dirilis / kredensial**? → *Ya: jangan kirim.*
4. Bisa **disamarkan** jadi data fiktif tanpa mengurangi manfaat? → *Ya: anonimisasi penuh dulu.*
5. **Sesuai kesepakatan kelas & kebijakan sekolah**? → *Tidak: jangan kirim.*

Kalau semua aman, kirim **versi paling minim**: hanya informasi yang benar-benar dibutuhkan AI untuk menjawab.

[Unduh checklist lengkap + latihan skenario (Markdown)](/files/ai-privasi/ceklist-data-privacy-ai-id.md)

## 5. Tiga lapisan perlindungan

![Tiga lapisan: kebiasaan sebelum kirim, setelan akun, dan kesepakatan kelas](/images/artikel/data-privacy-ai-chatgpt/tiga-lapisan.svg)

| Lapisan | Yang dilakukan | Siapa yang bertanggung jawab |
|---|---|---|
| **1. Sebelum kirim** | Minimalkan, anonimisasi, pakai data sampel, tanya pemilik data | Setiap siswa & guru |
| **2. Setelan akun** | Tinjau **Settings → Data controls**, pertimbangkan mematikan pelatihan, gunakan *Temporary chat* bila perlu, hapus riwayat sensitif | Pemilik akun (dengan bimbingan guru) |
| **3. Aturan kelas** | Zona boleh/jangan, akun yang dipakai, verifikasi jawaban, jalur pelaporan | Guru + siswa bersama |

## 6. Aturan kelas yang bisa disepakati

Aturan yang dibuat bersama lebih mudah diikuti daripada larangan sepihak. Berikut usulan yang bisa didiskusikan dan disesuaikan dengan kebijakan sekolahmu:

| No | Aturan usulan | Alasan |
|---|---|---|
| 1 | Hanya mengunggah data di **zona hijau**, atau zona kuning setelah dianonimisasi penuh | Mencegah data pribadi keluar tanpa izin |
| 2 | Data siswa lain, rapor, dan soal ujian belum dirilis **tidak pernah** diunggah | Melindungi privasi teman & keadilan ujian |
| 3 | Akun yang dipakai dan setelan privasi disepakati di awal semester | Menghindari akun pribadi dipakai untuk data kelas |
| 4 | Hasil AI **wajib diverifikasi**, tidak dikumpulkan mentah-mentah | AI bisa salah / halusinasi; menjaga kejujuran akademik |
| 5 | Tidak membagikan *share link* obrolan yang berisi data kelas | Tautan bisa menyebar lebih jauh dari niat awal |
| 6 | Jika terlanjur mengunggah: **laporkan segera**, hapus, dan rotasi kunci bila ada | Penanganan cepat mengurangi dampak, bukan menyembunyikan kesalahan |

> **Usulan sanksi bersifat edukatif:** pengulangan pelanggaran → refleksi tertulis + diskusi bersama guru/ketua kelas, bukan permaluan di depan kelas. Tujuannya membangun kebiasaan, bukan menghukum.

[Unduh template Kesepakatan Kelas AI (siap diedit, Markdown)](/files/ai-privasi/kesepakatan-kelas-ai-id.md)

## Miskonsepsi umum

| Miskonsepsi | Kenyataannya |
|---|---|
| "Kalau sudah bayar / pakai akun sekolah, data pasti tidak dipakai" | Kebijakan berbeda per paket & workspace; cek dokumentasi resmi dan kebijakan sekolah |
| "Temporary chat berarti data langsung hilang" | Tidak masuk riwayat dan tidak melatih model, tetapi salinan dapat disimpan hingga 30 hari untuk keamanan |
| "Sudah matikan pelatihan, jadi bebas unggah apa saja" | Riwayat tetap ada; feedback bisa memakai percakapan; dan data sensitif sebaiknya tidak dikirim sama sekali |
| "Saya cuma minta bantu merapikan, jadi tidak apa-apa" | Merapikan tetap berarti mengirim isi data ke penyedia layanan |
| "Kalau nama saya hapus, data jadi anonim" | NISN, nomor HP, foto, komentar, atau nama file bisa tetap mengidentifikasi |
| "AI pasti menjaga rahasia seperti dokter/guru" | AI adalah layanan teknologi dengan kebijakan data, bukan hubungan kerahasiaan profesional |

## Video belajar

[ChatGPT Privacy: What Not to Share and When to Double-Check (OpenAI Academy)](https://www.youtube.com/watch?v=dfAZbuAQxi8)

*Video resmi: OpenAI Academy via YouTube. Diakses 2026-12-24.*

[Is AI reading your chats? Where your data goes in ChatGPT, Claude and Gemini (Kieran Cornwall)](https://www.youtube.com/watch?v=0GAg5giWR4g)

*Video penjelas independen via YouTube. Diakses 2026-12-24.*

## Latihan & diskusi kelas

1. **Klasifikasi:** masukkan 5 contoh di bawah ke zona hijau/kuning/merah: (a) karangan sendiri, (b) tabel nilai dengan NISN, (c) potongan chat teman, (d) rumus fisika umum, (e) file `.env` berisi token.
2. **Ubah ke zona hijau:** tulis ulang prompt *"Analisis nilai Budi, NISN 12345, kelas XII IPA 1"* menjadi versi anonim yang tetap berguna.
3. **Periksa setelan:** buka **Settings → Data controls** (atau minta guru mendemokan). Catat status opsi pelatihan model pada akun yang digunakan.
4. **Mainkan peran:** satu siswa menjadi "pemilik data", satu "pengguna AI", satu "admin sekolah". Simulasikan permintaan izin saat ada data teman yang ingin dianalisis.
5. **Sepakati aturan:** cetak/unduh template Kesepakatan Kelas, diskusikan pasal 1–6, lalu tandatangani bersama.

## Ringkasan

Setelah data dikirim ke AI, kamu tidak bisa memastikan semua salinannya hilang. Karena itu **cegah di hulu**: kirim hanya yang perlu, anonimisasi sebelum mengunggah, dan jangan pernah memasukkan data pribadi siswa, kredensial, atau soal ujian belum dirilis. Setelan akun seperti *Data controls* dan *Temporary chat* membantu mengurangi risiko, tetapi bukan pengganti kebiasaan aman—dan aturan kelas yang disepakati bersama membuat kebiasaan itu konsisten.

## Referensi

- OpenAI Help Center. *Data controls in ChatGPT*. https://help.openai.com/en/articles/7730893-data-controls-faq (diperbarui & akses 2026-12-24).
- OpenAI Help Center. *How your data is used to improve model performance*. https://help.openai.com/en/articles/5722486-how-your-data-is-used-to-improve-model-performance (diperbarui & akses 2026-12-24).
- OpenAI Help Center. *Temporary chat in ChatGPT*. https://help.openai.com/en/articles/8914046-temporary-chat (diperbarui & akses 2026-12-24).
- OpenAI. *Consumer Privacy*. https://openai.com/consumer-privacy/ (akses 2026-12-24).
- BPK JDIH. *UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi*. https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022 (akses 2026-12-24).

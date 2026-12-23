# Ceklist Data Privacy & AI — Apa yang Boleh Diunggah ke ChatGPT

Dari artikel "Data Privacy & AI: Apa yang Boleh dan Tidak Boleh Diunggah ke ChatGPT".

## 1. Sebelum menekan Enter (5 pertanyaan)

- [ ] Apakah teks/berkas ini memuat data pribadi (nama, NISN, NIK, nomor HP, alamat, nilai, foto wajah)?
- [ ] Apakah data ini milik orang lain (teman, siswa lain, guru, sekolah)?
- [ ] Apakah ini rahasia atau konten ujian belum dirilis (password, API key, kunci jawaban)?
- [ ] Bisa saya ganti dengan data fiktif atau sampel tanpa menghilangkan manfaatnya?
- [ ] Apakah sesuai kesepakatan kelas dan kebijakan sekolah?

**Aturan berhenti:** jika salah satu dari tiga pertanyaan pertama berjawab *YA*, atau pertanyaan kelima *TIDAK* → **jangan kirim**.

## 2. Zona unggahan

| Zona | Contoh | Tindakan |
|---|---|---|
| Hijau | soal latihan sendiri, karangan sendiri, konsep umum, data fiktif | Boleh, tetap cek jawaban AI |
| Kuning | tabel nilai, screenshot, dokumen berkop, kode proyek | Anonimisasi penuh dulu |
| Merah | NISN/NIK/KTP, rapor asli per siswa, foto wajah, password/OTP/API key, soal ujian belum dirilis, chat pribadi | Jangan diunggah |

## 3. Setelan akun ChatGPT (per 24 Des 2026; bisa berubah)

- [ ] Buka **Settings → Data controls**.
- [ ] Untuk akun pribadi (Free/Plus/Pro): pertimbangkan mematikan **Improve the model for everyone**.
- [ ] Ingat: mematikan pelatihan **tidak menghapus** riwayat; hapus obrolan secara terpisah.
- [ ] Hati-hati memberi *thumbs up/down*: pada akun pribadi, feedback dapat memakai seluruh percakapan terkait untuk pelatihan.
- [ ] **Temporary chat**: tidak masuk riwayat dan tidak dipakai untuk melatih model selama masih temporary, tetapi salinan dapat disimpan hingga 30 hari untuk keamanan; jika disimpan menjadi obrolan biasa.
- [ ] Untuk workspace terkelola (Business/Enterprise/Edu): secara default konten tidak dipakai melatih model; tetap ikuti kebijakan sekolah/institusi.
- [ ] Periksa izin GPT/actions pihak ketiga sebelum mengirim data.

## 4. Latihan skenario (tulis keputusanmu)

| # | Skenario | Keputusan (Boleh / Anonimisasi / Jangan) | Alasan |
|---|---|---|---|
| 1 | Minta AI membuat grafik dari daftar nilai kelas lengkap dengan nama & NISN | | |
| 2 | Minta AI menjelaskan teorema Pythagoras dengan contoh segitiga fiktif | | |
| 3 | Menempel screenshot chat grup yang memuat nomor HP teman | | |
| 4 | Minta AI merapikan kode proyek yang masih berisi API key | | |
| 5 | Minta AI menyusun kerangka presentasi dari catatan sendiri | | |

### Kunci ringkas

1. **Jangan** (data pribadi siswa; anonimisasi penuh + izin bila diperlukan).
2. **Boleh** (konsep umum, data fiktif).
3. **Jangan / anonimisasi penuh** (data pihak ketiga; minta izin, blur nomor & nama).
4. **Jangan** sebelum menghapus kunci; rotasi kunci bila pernah bocor.
5. **Boleh** (karya sendiri, tanpa data sensitif).

## 5. Kalau terlanjur mengunggah

1. Hapus obrolan/berkas di akun AI dan hapus salinan di perangkatmu.
2. Jika memuat kunci/token: **cabut & rotasi segera** di penyedia layanan.
3. Jika memuat data pribadi siswa atau dokumen sekolah: laporkan ke guru/admin sekolah sesuai prosedur.
4. Catat apa yang terunggah, kapan, dan siapa yang terdampak; jangan sembunyikan.
5. Periksa apakah tautan bersama (*share link*) aktif dan cabut bila perlu.

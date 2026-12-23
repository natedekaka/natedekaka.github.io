# Ceklist Rilis Proyek & Kesiapan Berkarier — Kelas XII

Dari artikel "Keamanan Siber untuk Siswa: Kelas XII — Proyek, Kolaborasi & Siap Kuliah/Kerja".

## A. Sebelum push ke repositori

- [ ] Baca `git diff` dan daftar file yang akan naik.
- [ ] Tidak ada API key, token, password, atau file `.env`.
- [ ] `.gitignore` sudah memuat `.env`, `*.key`, folder rahasia.
- [ ] Ada `.env.example` hanya dengan nama variabel.
- [ ] Data uji diganti data sampel; log tidak memuat data pribadi.

## B. Jika kunci terlanjur ter-commit (urut prioritas)

1. Cabut / rotasi kunci di penyedia layanan.
2. Hapus kunci dari repositori dan riwayat commit (panduan GitHub Docs).
3. Periksa log pemakaian dan tagihan/kuota.
4. Perbarui `.gitignore`, cari rahasia lain.
5. Aktifkan secret scanning / push protection & minta review.

## C. Kolaborasi tim

- [ ] Semua anggota memakai 2FA.
- [ ] Pull request ditinjau sebelum digabung.
- [ ] Izin repo sesuai kebutuhan (least privilege).
- [ ] Tidak memakai satu akun bersama untuk commit.

## D. Perangkat & jaringan

- [ ] Sistem operasi, browser, dan dependensi diperbarui.
- [ ] Layar terkunci dan penyimpanan terenkripsi.
- [ ] Punya backup penting di perangkat lain + cloud.
- [ ] Berhati-hati di Wi-Fi publik; hindari akses sensitif.

## E. Verifikasi beasiswa / lowongan

- [ ] Domain pengirim sesuai situs resmi.
- [ ] Tidak ada permintaan biaya lewat rekening pribadi.
- [ ] Tidak ada permintaan password, OTP, atau akses media sosial.
- [ ] Verifikasi dilakukan lewat situs/kanal resmi yang dibuka sendiri.
- [ ] Simpan bukti & laporkan bila mencurigakan.

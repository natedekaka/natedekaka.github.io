# Checklist Keamanan Siber + Simulasi Phishing

Dari artikel "Keamanan Siber untuk Siswa: Password, Phishing, dan 2FA".

## A. Checklist akun

- [ ] Password unik untuk email, sekolah, dan media sosial.
- [ ] Password manager dipakai (atau penyimpanan password yang aman).
- [ ] 2FA aktif di email utama dan akun sekolah.
- [ ] Passkey/authenticator diutamakan daripada SMS jika tersedia.
- [ ] Recovery code disimpan offline.
- [ ] Email dan nomor pemulihan sudah benar.
- [ ] Sesi aktif di media sosial diperiksa.
- [ ] Aplikasi yang terhubung sudah dirapikan.
- [ ] Tidak ada OTP yang pernah dibagikan.
- [ ] Tahu apa yang harus dilakukan jika akun dibobol.

## B. Simulasi phishing (aman)

Aturan: gunakan domain `.invalid`, jangan buat halaman login tiruan, jangan minta password/OTP sungguhan, dan lakukan debriefing tanpa mempermalukan siapa pun.

### Simulasi 1 - Email beasiswa

```text
Dari: beasiswa@contoh-sekolah.invalid
Subjek: Selamat! Kamu lolos beasiswa (verifikasi 10 menit)

Halo siswa,
Selamat! Kamu terpilih mendapat beasiswa. Untuk mencairkan dana,
isi NISN, password akun sekolah, dan kode OTP di:
contoh-sekolah.invalid/verifikasi

Jika tidak dikonfirmasi dalam 10 menit, kuota diberikan ke orang lain.
```

### Simulasi 2 - WhatsApp

```text
"Kak, ini tim resmi. Akun kamu akan diblokir karena laporan.
Balas dengan kode 6 digit yang baru masuk ke HP kamu untuk
verifikasi. Jangan beri tahu siapa pun ya, termasuk admin."
```

### Simulasi 3 - Marketplace

```text
"Pesanan gagal dibayar. Kamu berhak refund Rp150.000.
Isi nomor kartu dan PIN di: contoh-toko.invalid/refund"
```

### Kunci diskusi

1. Siapa pengirim sebenarnya? Cek domain, bukan nama tampilan.
2. Apa yang diminta? Password, OTP, kartu, atau data pribadi = berhenti.
3. Kenapa mendesak? Urgency adalah alat penipuan.
4. Apakah tautannya domain resmi? Jangan diklik.
5. Bagaimana memverifikasi? Buka aplikasi/situs resmi sendiri.

## C. Jika akun dibobol

1. Login dari perangkat bersih.
2. Ganti password.
3. Cabut semua sesi aktif.
4. Aktifkan 2FA/passkey.
5. Cek email dan nomor pemulihan.
6. Cek auto-forward dan aplikasi terhubung.
7. Laporkan ke platform.
8. Beri tahu teman dan keluarga.
9. Libatkan orang dewasa jika ada uang atau ancaman.

## D. Jangan dianggap cukup

- Mengandalkan SMS OTP saja.
- Memakai password yang sama di banyak akun.
- Membagikan OTP ke siapa pun.
- Mengklik tautan dari pesan mendesak.

---
title: "Fitur Lanjut Pengolah Kata: Daftar Isi Otomatis, Sitasi, dan Mail Merge (Kelas X)"
date: 2026-12-25
publishedAt: "2026-12-25T04:14:06Z"
description: "Panduan praktis Informatika Kelas X (TIK): membuat daftar isi otomatis dari style Heading, menyisipkan sitasi dan daftar pustaka bergaya APA/MLA/Chicago, serta mail merge untuk surat dan email massal di Google Docs dan Microsoft Word. Dilengkapi studi kasus data dummy dan jebakan umum."
kelas: "X"
elemen: "TIK"
topik: ["aplikasi-perkantoran", "pengolah-kata", "google-workspace"]
tags: ["informatika-sma", "kelas-x", "tik", "pengolah-kata", "daftar-isi", "sitasi", "mail-merge", "google-docs", "microsoft-word"]
sumber:
  - nama: "Kemendikdasmen - Kurikulum Informatika SMA Kelas X"
    url: "https://kurikulum.kemdikdasmen.go.id/informatika-x"
    catatan: "rujukan resmi elemen TIK; situs tidak dapat diakses saat penyusunan (2026-12-25), verifikasi capaian resmi di dokumen kurikulum terbaru"
  - nama: "Google Docs Editors Help - Add a title, heading, or table of contents in a document"
    url: "https://support.google.com/docs/answer/116338"
    catatan: "membuat, memformat, dan memperbarui daftar isi di Google Docs; catatan format pageless; akses 2026-12-25"
  - nama: "Google Docs Editors Help - View document outlines, rulers, & non-printing characters"
    url: "https://support.google.com/docs/answer/6367684"
    catatan: "document outline untuk navigasi heading; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Add citations and a bibliography"
    url: "https://support.google.com/docs/answer/10090962"
    catatan: "gaya MLA 8, APA 7, Chicago Author-Date 17; menambah sumber, sitasi, dan bibliografi; catatan elemen berbahasa Inggris; akses 2026-12-25"
  - nama: "Google Docs Editors Help - Insert and use variable chips"
    url: "https://support.google.com/docs/answer/13584275"
    catatan: "variable chips untuk template satu dokumen; ketersediaan akun kerja/sekolah; akses 2026-12-25"
  - nama: "Gmail Help - Send personalized emails with mail merge"
    url: "https://support.google.com/mail/answer/12921167"
    catatan: "mail merge Gmail: plan yang memenuhi syarat, merge tag, batas 1.500 penerima per pesan dan per hari, batasan fitur; akses 2026-12-25"
  - nama: "Google Docs API samples - Mail merge with Docs API"
    url: "https://developers.google.com/workspace/docs/api/samples/mail-merge"
    catatan: "contoh resmi membuat dokumen dari template dengan data teks atau Google Sheets; akses 2026-12-25"
  - nama: "Microsoft Support - Insert a table of contents"
    url: "https://support.microsoft.com/en-us/word/training/insert-a-table-of-contents"
    catatan: "daftar isi otomatis di Word dari style heading dan cara memperbaruinya; akses 2026-12-25"
  - nama: "Microsoft Support - Add or change sources, citations, and bibliographies"
    url: "https://support.microsoft.com/en-us/word/add-or-change-sources-citations-and-bibliographies"
    catatan: "sitasi, Source Manager, Bibliography/Works Cited, dan perubahan gaya di Word; akses 2026-12-25"
  - nama: "Microsoft Support - Use mail merge for bulk email, letters, labels, and envelopes in Word"
    url: "https://support.microsoft.com/en-us/word/use-mail-merge-for-bulk-email-letters-labels-and-envelopes"
    catatan: "jenis dokumen mail merge Word dan sumber data; akses 2026-12-25"
  - nama: "Microsoft Support - Use mail merge in Word to send bulk email messages"
    url: "https://support.microsoft.com/en-us/word/use-mail-merge-in-word-to-send-bulk-email-messages"
    catatan: "langkah mail merge email di Word, syarat aplikasi email MAPI, batasan Cc/Bcc dan lampiran; akses 2026-12-25"
  - nama: "Microsoft Support - Word Features Comparison: Word for the web vs Desktop"
    url: "https://support.microsoft.com/en-us/word/word-features-comparison-word-for-the-web-vs-desktop"
    catatan: "perbandingan fitur Word desktop vs Word for the web (daftar isi, sitasi, bibliografi, mail merge); akses 2026-12-25"
  - nama: "BPK JDIH - UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "dasar hukum pelindungan data pribadi di Indonesia; akses 2026-12-25"
image: "/images/artikel/fitur-lanjut-pengolah-kata-daftar-isi-sitasi-mail-merge-kelas-x/cover.svg"
draft: false
---

Bayangkan kamu menyusun laporan kegiatan kelas atau makalah untuk tugas sekolah. Setiap kali menambah satu bab, nomor halaman di daftar isi bergeser, jadi kamu mengetik ulang daftar isi. Setiap kali mengutip sumber baru, daftar pustaka harus dirapikan lagi. Lalu panitia meminta 30 surat undangan dengan nama penerima berbeda—dan kamu menyalin-tempel satu per satu.

Tiga fitur lanjut pengolah kata menyelesaikan masalah itu: **daftar isi otomatis**, **sitasi dan daftar pustaka otomatis**, serta **mail merge**. Artikel ini menunjukkan cara kerjanya di **Google Docs** dan **Microsoft Word**, lengkap dengan contoh data dummy dan jebakan yang sering terjadi.

![Tiga fitur lanjut pengolah kata: daftar isi otomatis dari style Heading, sitasi dan daftar pustaka, serta mail merge satu template untuk banyak penerima](/images/artikel/fitur-lanjut-pengolah-kata-daftar-isi-sitasi-mail-merge-kelas-x/cover.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## Tujuan belajar

Setelah membaca dan mencoba artikel ini, kamu dapat:

- Menjelaskan manfaat daftar isi otomatis, sitasi, dan mail merge dibandingkan cara manual.
- Membuat daftar isi otomatis dari style Heading di Google Docs dan Microsoft Word, lalu memperbaruinya.
- Menyisipkan sitasi dan daftar pustaka otomatis dengan gaya APA, MLA, atau Chicago.
- Menjelaskan cara mail merge di Word serta jalur resmi di Google Docs: Gmail mail merge, variable chips, dan add-on/Apps Script/Docs API.
- Menjaga etika dan privasi data saat membuat surat atau email massal.

## 1. Kenapa perlu fitur lanjut pengolah kata?

Dokumen pendek cukup diketik biasa. Masalah muncul pada dokumen panjang—laporan penelitian, makalah, portofolio—dan pekerjaan massal seperti undangan, sertifikat, atau email pengumuman.

| Pekerjaan | Cara manual | Dengan fitur lanjut |
|---|---|---|
| Daftar isi | Diketik ulang setiap bab berubah | Dibangun dari style Heading, tinggal **Refresh** / **Update** |
| Daftar pustaka | Diketik ulang tiap ada sumber baru | Dihasilkan otomatis dari data sitasi |
| Surat/email massal | Salin-tempel dan ganti nama satu per satu | Satu template + tabel data → banyak salinan personal |

Fitur-fitur ini bukan sekadar "tombol ajaib". Mereka bekerja karena **dokumen terstruktur**: judul memakai style Heading, sumber tercatat rapi, dan data penerima tersimpan dalam tabel yang bersih.

## 2. Peta tiga fitur

| Fitur | Fungsi | Google Docs | Microsoft Word |
|---|---|---|---|
| **Daftar isi otomatis** | Menyusun daftar bab dari style Heading | **Insert > Page elements > Table of contents** | **References > Table of Contents** |
| **Sitasi & daftar pustaka** | Sitasi dalam teks + bibliografi otomatis | **Tools > Citations** (MLA 8, APA 7, Chicago Author-Date 17) | **References > Citations & Bibliography** |
| **Mail merge** | Satu template + data → banyak surat/email | Tidak ada mail merge dokumen bawaan; lihat jalur resmi di bagian 5 | **Mailings > Start Mail Merge** (Word desktop) |

> **Catatan versi web:** di Word for the web, daftar isi tersedia, tetapi **Citations**, **Bibliography**, dan **Mail Merge** hanya ada di Word desktop.

![Peta fitur: daftar isi dan sitasi ada di Google Docs dan Word; mail merge dokumen fisik memakai Word desktop, email personal memakai Gmail mail merge, satu dokumen memakai variable chips, dan banyak dokumen memakai add-on/Apps Script/Docs API](/images/artikel/fitur-lanjut-pengolah-kata-daftar-isi-sitasi-mail-merge-kelas-x/peta-fitur.svg)

*Gambar: diagram orisinal Catatan AI dan Informatika Nate.*

## 3. Daftar isi otomatis

### 3.1 Konsep: style Heading adalah fondasi

Daftar isi otomatis **bukan** daftar yang diketik. Aplikasi membacanya dari paragraf yang memakai **style Heading 1–6**. Karena itu aturan pertamanya: jangan mengandalkan huruf tebal atau ukuran besar manual—terapkan style Heading.

Struktur yang lazim untuk laporan:

- **Heading 1** untuk bab: Pendahuluan, Metode, Hasil dan Pembahasan, Kesimpulan.
- **Heading 2** untuk subbab: misalnya "3.1 Data Kegiatan" di bawah "Hasil dan Pembahasan".

### 3.2 Google Docs

1. Blok judul bab, lalu di toolbar klik **Normal text** dan pilih **Heading 1** (atau **Format > Paragraph styles > Heading 1**). Untuk subbab, gunakan **Heading 2**.
2. Letakkan kursor di posisi daftar isi, biasanya setelah halaman judul.
3. Klik **Insert > Page elements > Table of contents**, lalu pilih tampilan: dengan atau tanpa nomor halaman.
4. Setelah menambah atau mengubah bab, klik daftar isi, lalu klik ikon **Refresh** di kiri atas. Untuk mengatur format, indentasi, dan level heading yang ditampilkan, buka **More options** pada daftar isi (panel kanan).
5. Untuk navigasi cepat di layar, buka **View > Show outline**. Panel outline di kiri menampilkan heading; klik salah satunya untuk melompat ke bagian itu.

> **Catatan:** di format *pageless*, format daftar isi tidak bisa diubah. Untuk laporan yang akan dicetak, gunakan format halaman (*pages*).

### 3.3 Microsoft Word

1. Blok judul bab, lalu klik **Home > Styles > Heading 1** (dan **Heading 2** untuk subbab).
2. Letakkan kursor di posisi daftar isi, lalu klik **References > Table of Contents** dan pilih gaya otomatis.
3. Setelah dokumen berubah, klik kanan daftar isi lalu pilih **Update Field**; atau klik **References > Update Table > Update entire table** (untuk memperbarui nomor halaman saja, pilih **Update page numbers only**).
4. Kalau ada entri yang tidak muncul, biasanya judul belum memakai style heading. Terapkan style yang benar, lalu **References > Update Table > Update entire table**.

### 3.4 Jebakan daftar isi

| Jebakan | Akibat | Solusi |
|---|---|---|
| Daftar isi diketik manual | Nomor halaman salah setiap isi berubah | Gunakan daftar isi otomatis |
| Judul hanya di-bold, bukan style Heading | Tidak masuk daftar isi | Terapkan Heading 1–6 |
| Lupa Refresh/Update setelah menambah bab | Entri lama tertinggal | Refresh / Update sebelum kirim atau cetak |
| Semua level heading ditampilkan | Daftar isi jadi panjang | Batasi ke Heading 1–2 (atur di More options / Heading levels) |
| Dokumen pageless di Google Docs | Format daftar isi tidak bisa diatur | Gunakan format halaman untuk laporan cetak |

## 4. Sitasi dan daftar pustaka otomatis

### 4.1 Konsep: sitasi dalam teks + daftar pustaka

**Sitasi** adalah penanda sumber di dalam teks, misalnya `(BPS, 2025)`. **Daftar pustaka** (bibliografi) adalah daftar lengkap sumber di akhir dokumen. Gaya yang umum dipakai:

- **APA** (7th ed.) — umum untuk ilmu sosial dan pendidikan.
- **MLA** (8th ed.) — umum untuk bahasa dan sastra.
- **Chicago Author-Date** (17th ed.) — umum untuk sejarah dan beberapa bidang lain.

Fitur otomatis menjaga konsistensi format, tetapi **kebenaran data sumber tetap tanggung jawabmu**.

> **Sitasi bukan catatan kaki.** Catatan kaki (*footnote*, **Insert > Footnote**) dipakai untuk keterangan tambahan di bawah halaman; alat **Citations** dipakai untuk mencatat sumber dan membangun daftar pustaka.

### 4.2 Google Docs

1. Buka **Tools > Citations**. Di sidebar, pilih gaya: **MLA** (8th), **APA** (7th), atau **Chicago Author-Date** (17th).
2. Klik **+ Add citation source**. Pilih tipe sumber dan cara mengaksesnya. Untuk website atau surat kabar online, kamu bisa mencari dengan URL; untuk buku, gunakan ISBN.
3. Isi kolom yang tersedia. Kolom bertanda bintang biru disarankan. Klik **+ Contributor** untuk menambah penulis lain, dan tandai sebagai organisasi bila penulisnya lembaga (misalnya Kemendikdasmen).
4. Klik **Add citation source**.
5. Letakkan kursor di akhir kalimat yang dikutip. Di sidebar, arahkan ke sumber, lalu klik **Cite**.
6. Jika muncul tanda `#` di teks, ganti dengan nomor halaman atau hapus.
7. Letakkan kursor di posisi daftar pustaka (biasanya akhir dokumen), lalu klik **Insert bibliography** di bagian bawah sidebar.
8. Untuk mengubah atau menghapus sumber, klik menu **⋮** pada sumber lalu pilih **Edit** atau **Delete**.

> **Catatan bahasa:** alat Citations tersedia dalam semua bahasa, tetapi elemen yang dihasilkan otomatis—heading "Bibliography", "edited by", dan sejenisnya—muncul dalam bahasa Inggris. Kamu bisa menerjemahkannya manual setelah disisipkan.

### 4.3 Microsoft Word

1. Buka **References > Citations & Bibliography**, lalu pilih gaya di **Style** (misalnya APA, MLA, Chicago, atau IEEE).
2. Letakkan kursor di akhir kalimat, klik **Insert Citation > Add New Source**. Bila detail sumber belum lengkap, pilih **Add New Placeholder**.
3. Di kotak **Create Source**, pilih **Type of Source**, isi detail, lalu klik **OK**. Sumber tersimpan dan bisa dipakai ulang lewat **Manage Sources**.
4. Untuk daftar pustaka, klik **Bibliography > Bibliography** (atau **Works Cited** untuk gaya MLA). Daftar dibuat otomatis dari sumber yang dikutip.
5. Untuk mengganti gaya, pilih gaya lain di panel **Citations**; semua referensi di daftar pustaka ikut berubah.

> **Works Cited vs Bibliography:** *Works Cited* berisi sumber yang benar-benar dikutip; *bibliography* berisi semua sumber yang dikonsultasikan. Di Word for the web, fitur Citations dan Bibliography belum tersedia—gunakan Word desktop.

### 4.4 Etika sitasi

- Jangan mengarang penulis, tahun, judul, atau URL. Verifikasi ke sumber primer.
- Catat tanggal akses untuk sumber web, terutama topik teknologi yang cepat berubah.
- Kutipan langsung memakai tanda kutip dan nomor halaman; selain itu parafrase dengan sitasi.
- Samakan gaya dengan ketentuan guru atau tugas.
- Alat otomatis tidak memeriksa kebenaran isi—kamu yang bertanggung jawab.

### 4.5 Praktik: tiga sumber dummy

Buat dokumen latihan, lalu:

1. Di Google Docs, buka **Tools > Citations** dan pilih **APA**.
2. Tambahkan tiga sumber dummy: satu buku, satu website, satu artikel berita. Isi penulis, tahun, judul, dan URL/ISBN.
3. Sisipkan sitasi di tiga kalimat berbeda dengan tombol **Cite**.
4. Klik **Insert bibliography** di akhir dokumen.
5. Ganti gaya ke **MLA** atau **Chicago Author-Date** dan bandingkan hasilnya. Bila memakai Word, ulangi langkah yang sama dengan **References > Citations & Bibliography**.

## 5. Mail merge: satu template, banyak penerima

### 5.1 Konsep

**Mail merge** menggabungkan tiga komponen:

1. **Template dokumen** — surat, sertifikat, label, atau email yang isinya sama.
2. **Sumber data** — tabel di Excel atau Google Sheets: satu baris = satu penerima, satu kolom = satu field (Nama, Kelas, Email).
3. **Merge field** — penanda di template yang diganti nilai dari sumber data, misalnya `«Nama»` di Word atau `@firstname` di Gmail.

Hasilnya: satu salinan personal untuk setiap baris data.

### 5.2 Microsoft Word (bawaan)

Word punya mail merge bawaan. Langkah untuk surat:

1. Siapkan data di Excel atau Google Sheets: baris pertama berisi header (misalnya Nama, Kelas, Email), satu baris per penerima, tanpa baris kosong.
2. Di Word, klik **Mailings > Start Mail Merge > Letters**. Untuk jenis lain, pilih **E-mail Messages**, **Envelopes**, **Labels**, atau **Directory**.
3. Tulis isi surat. Sisipkan field lewat **Mailings > Greeting Line** atau **Address Block**; untuk field lain (Nama, Kelas), gunakan **Insert Merge Field**.
4. Klik **Mailings > Select Recipients**, lalu pilih sumber data (misalnya spreadsheet Excel).
5. Klik **Preview Results**, lalu **Next** / **Previous** untuk memeriksa tiap penerima.
6. Klik **Finish & Merge**, lalu pilih **Edit Individual Documents** (untuk memeriksa hasil), **Print Documents**, atau **Send Email Messages**.

Untuk **email**:

- Pilih **Mailings > Start Mail Merge > E-mail Messages**.
- Komputer harus memiliki aplikasi email yang kompatibel MAPI (misalnya Outlook atau Gmail).
- Setelah **Select Recipients** dan menyisipkan field, pilih **Finish & Merge > Send E-mail Messages**; pilih kolom alamat email, tulis subjek, pilih format **HTML** atau **Plain text**, lalu tentukan record yang dikirim (**All**, **Current record**, atau **From–To**).
- Word mengirim pesan individual ke setiap alamat. Kamu **tidak bisa** menambahkan penerima lain di Cc/Bcc dan **tidak bisa** melampirkan file—gunakan tautan bila perlu.

Simpan dokumen utama agar koneksi ke sumber data tetap tersimpan; saat dibuka lagi, jawab **Yes** bila Word meminta mempertahankan koneksi.

### 5.3 Google Docs: tidak ada mail merge dokumen bawaan

Per Desember 2026, Google Docs **belum memiliki menu Mail Merge dokumen bawaan**. Google menyediakan beberapa jalur resmi:

| Kebutuhan | Jalur resmi | Catatan |
|---|---|---|
| Email personal massal | **Gmail mail merge** | Hanya untuk plan Workspace tertentu; maksimal 1.500 penerima per pesan dan per hari |
| Satu dokumen template diisi manual | **Variable chips** di Google Docs | Akun kerja/sekolah yang memenuhi syarat; nilai berlaku di semua tempat |
| Banyak dokumen dari baris Sheets | **Add-on, Apps Script, atau Docs API** | Perlu izin admin sekolah; tersedia contoh resmi Docs API |

#### a. Gmail mail merge

1. Di Gmail, klik **Compose**. Di kanan baris **To:**, klik **Use mail merge**, lalu aktifkan **Mail Merge**.
2. Tambahkan penerima langsung, atau klik **Add from a spreadsheet** (data harus di tab pertama dan hanya berisi teks; pilih kolom **Email**, **First name**, dan opsional **Last name**).
3. Di isi email, ketik `@` lalu pilih merge tag: `@firstname`, `@lastname`, `@fullname`, `@email`, atau nama kolom dari spreadsheet. Tekan **Enter** untuk menyisipkan.
4. Kirim email. Setiap penerima mendapat salinan unik; balasan mereka masuk sebagai thread terpisah.

Syarat dan batas yang perlu diketahui:

- Plan yang memenuhi syarat: Workspace Individual, Business Standard, Business Plus, Enterprise Standard, Enterprise Plus, Education Standard, dan Education Plus.
- Maksimal **1.500 penerima** di baris To per pesan dan maksimal **1.500 penerima per hari**. Total batas kirim harian akun kerja/sekolah 2.000 email; 500 sisanya untuk email biasa.
- Tidak bisa dipakai untuk **Reply**, **Forward**, **Schedule send**, **Confidential mode**, email **plain text**, atau akun **delegated**.
- Merge tag tidak bisa dipakai di baris subjek atau teks berhyperlink. Hanya satu penerima di Cc/Bcc, dan Cc/Bcc tidak bisa dipakai bila penerima berasal dari spreadsheet.
- Tautan **unsubscribe** otomatis ditambahkan di bagian bawah setiap email. Lampiran dikirim ke setiap salinan, jadi bisa memakan penyimpanan—unggah ke Google Drive dan bagikan tautannya bila perlu.
- Bila kolom header memakai karakter khusus, merge tag dikenali berdasarkan posisi (misalnya `@A`); alamat email dengan karakter khusus dianggap tidak valid. Nilai yang kosong menimbulkan error—kamu bisa mengisi nilai default.

#### b. Variable chips di Google Docs

Cocok untuk **satu dokumen template** yang diisi manual, misalnya surat untuk satu siswa:

1. Buka **Insert > Smart chips > Variables** (atau ketik `@` lalu pilih **Variable**).
2. Klik **Insert new variable**, beri nama (misalnya `Nama`, `Kelas`).
3. Klik chip lalu isi nilainya. Perubahan nilai berlaku di **semua tempat** chip itu dipakai.
4. Buka **Tools > Variables** untuk membuat, mengganti nama, menyisipkan, atau menghapus variable. Menghapus di panel akan menghapus semua kemunculannya di dokumen.

Variable chips hanya tersedia untuk akun kerja atau sekolah yang memenuhi syarat.

#### c. Add-on, Apps Script, atau Docs API

Untuk membuat **banyak dokumen** dari baris Google Sheets (surat, sertifikat, PDF), gunakan:

- **Add-on** dari Google Workspace Marketplace—cek izin admin sekolah dan kebijakan privasinya sebelum memasang.
- **Apps Script** untuk otomatisasi khusus.
- **Docs API**—Google menyediakan contoh resmi *Mail merge with Docs API* yang membaca data dari teks atau Google Sheets lalu membuat dokumen dari template.

### 5.4 Studi kasus: undangan kegiatan dari data dummy

Misalkan kelas X akan mengirim undangan rapat orang tua. Data dummy di Sheets/Excel:

| Nama | Kelas | Email |
|---|---|---|
| Siswa A | X-A | siswa.a@contoh.sch.id |
| Siswa B | X-A | siswa.b@contoh.sch.id |
| Siswa C | X-B | siswa.c@contoh.sch.id |
| Siswa D | X-B | siswa.d@contoh.sch.id |

- **Di Word:** ikuti langkah 5.2—**Start Mail Merge > Letters**, pilih data Excel, sisipkan field `Nama` dan `Kelas`, **Preview Results**, lalu **Finish & Merge > Edit Individual Documents** untuk memeriksa empat surat sebelum dicetak.
- **Di Google Docs:** pilih jalur sesuai kebutuhan—untuk email pengumuman gunakan **Gmail mail merge**; untuk satu surat yang diisi manual gunakan **variable chips**; untuk empat surat atau PDF sekaligus gunakan **add-on/Apps Script/Docs API**.

### 5.5 Jebakan mail merge

| Jebakan | Akibat | Solusi |
|---|---|---|
| Data kotor: spasi ekstra, kapitalisasi tidak konsisten, email salah | "Halo,  siswa a" atau email gagal terkirim | Rapikan dengan `TRIM`/`PROPER`, cek format email |
| Baris kosong atau duplikat | Surat ganda atau kosong | Hapus baris kosong dan duplikat |
| Header tidak satu baris atau ada sel gabungan | Field tidak terbaca | Satu tabel, header satu baris, tanpa merge |
| Karakter khusus di header/email | Merge tag jadi `@A` atau email dianggap tidak valid | Gunakan huruf dan angka saja |
| Langsung kirim massal tanpa uji coba | Salah nama terkirim ke semua penerima | Preview Results atau kirim ke diri sendiri dulu |
| Lampiran besar di Gmail | Penyimpanan cepat habis | Unggah ke Drive dan bagikan tautan |
| Data pribadi tersebar | Melanggar privasi | Gunakan data dummy untuk latihan; minta izin guru/sekolah |

## 6. Perbandingan Google Docs vs Microsoft Word

| Fitur | Google Docs | Microsoft Word (desktop) | Word for the web |
|---|---|---|---|
| Daftar isi otomatis | Ya, dari Heading 1–6 + **Refresh** | Ya, dari style Heading + **Update Field** | Ya |
| Sitasi & daftar pustaka | Ya: MLA 8, APA 7, Chicago Author-Date 17 | Ya: APA, MLA, Chicago, IEEE, dan lainnya | Tidak |
| Mail merge dokumen | Tidak ada bawaan; add-on/Apps Script/Docs API | Ya: **Mailings > Start Mail Merge** | Tidak |
| Mail merge email | Gmail mail merge (plan Workspace tertentu) | Ya, lewat aplikasi email MAPI (Outlook/Gmail) | Tidak |
| Catatan | Elemen otomatis Citations berbahasa Inggris | Gaya dapat diganti; sumber dikelola Source Manager | Fitur referensi dan mailing hanya di desktop |

## 7. Etika & privasi data

- Gunakan **data dummy** untuk latihan mail merge. Jangan memakai nama, email, atau nilai siswa asli tanpa izin.
- UU No. 27 Tahun 2022 tentang Pelindungan Data Pribadi menegaskan bahwa data pribadi harus dilindungi. Di sekolah, ikuti juga kebijakan guru dan admin.
- Minta izin guru atau sekolah sebelum mengirim email/surat massal, dan gunakan akun resmi.
- Terapkan minimalisasi data: ambil hanya kolom yang benar-benar diperlukan.
- Jangan membagikan file data penerima ke publik; atur izin berbagi.
- Periksa kembali alamat penerima sebelum mengirim—email massal tidak bisa ditarik kembali.

## 8. Ceklist praktis

- [ ] Judul bab dan subbab memakai style **Heading 1–6**, bukan bold manual.
- [ ] Daftar isi disisipkan otomatis dan di-**Refresh** / **Update** setelah perubahan.
- [ ] Sumber sitasi sudah diverifikasi; gaya (APA/MLA/Chicago) sesuai ketentuan tugas.
- [ ] Daftar pustaka dibuat otomatis dari **Citations**, bukan diketik ulang.
- [ ] Data mail merge rapi: header satu baris, tanpa baris kosong atau duplikat.
- [ ] **Preview Results** atau uji coba ke diri sendiri dilakukan sebelum kirim massal.
- [ ] Data penerima dummy atau sudah diizinkan; data pribadi tidak disebar.
- [ ] Pengiriman massal memakai akun resmi dan mematuhi batas (misalnya Gmail maksimal 1.500 penerima per hari).

## 9. Latihan

1. Buat dokumen tiga bab (Pendahuluan, Pembahasan, Kesimpulan) dengan **Heading 1** dan subbab **Heading 2**. Sisipkan daftar isi otomatis, lalu tambah satu bab baru dan **Refresh/Update** daftar isinya.
2. Tambahkan tiga sumber dummy (buku, website, artikel berita) dengan gaya **APA**. Sisipkan sitasi di tiap bab, lalu buat daftar pustaka. Ganti gaya ke **MLA** dan bandingkan perbedaannya.
3. Di Word (bila tersedia), buat surat undangan dengan field `Nama`, `Kelas`, dan `Email` dari data dummy Excel/Sheets. Jalankan **Preview Results**, lalu **Finish & Merge > Edit Individual Documents**.
4. Di Google Docs, buat template surat dengan **variable chips** untuk `Nama` dan `Kelas`, lalu isi untuk satu siswa dummy.
5. (Opsional) Rancang data dummy empat penerima untuk **Gmail mail merge** dan tuliskan batas pengiriman yang perlu diperhatikan.


## Video pendukung

[Cara Membuat Daftar Isi Otomatis di Word dengan Mudah Bisa untuk Skripsi | Tutorial Microsoft Word](https://www.youtube.com/watch?v=ztvpsb9z11g)

*Catatan akses: Video ini berfokus pada pembuatan daftar isi otomatis di Word (salah satu fitur yang dibahas). Untuk sitasi dan mail merge, ikuti langkah pada artikel dan panduan aplikasi resmi. Video diperiksa 2026-12-29, dapat diputar lewat pemutar YouTube (domain privasi `youtube-nocookie`). Judul/kanal bisa berubah.*

## Cek hasil

- [ ] Daftar isi/sitasi/mail merge berhasil dibuat sesuai langkah.
- [ ] Hasilnya rapi dan bisa diperbarui (bukan manual satu-satu).
- [ ] Aku mengecek ulang hasil akhir sebelum dikumpulkan.

## Ringkasan

Tiga fitur lanjut pengolah kata membuat dokumen lebih rapi dan pekerjaan massal lebih cepat. Kuncinya: **daftar isi otomatis** lahir dari style Heading yang konsisten—tinggal Refresh atau Update; **sitasi dan daftar pustaka** dibuat otomatis setelah data sumber diisi dengan benar dan diverifikasi; dan **mail merge** tersedia bawaan di Microsoft Word (desktop), sedangkan di Google Docs pilih jalur resmi yang sesuai—Gmail mail merge untuk email, variable chips untuk satu dokumen, atau add-on/Apps Script/Docs API untuk banyak dokumen. Sebelum mengirim apa pun, uji coba dulu dan lindungi data pribadi penerima.

---
title: "Reinforcement Learning: Cara AI Belajar dari Reward (dengan Analogi Game)"
date: 2026-12-24
publishedAt: "2026-12-24T00:05:00Z"
description: "Lanjutan supervised learning: memahami reinforcement learning lewat analogi game/skor, contoh nyata AlphaGo & YouTube, serta aktivitas kelas interaktif lengkap SVG, video, dan lembar kerja unduhan."
kelas: "Umum"
elemen: "AD"
topik: ["ai", "machine-learning", "reinforcement-learning", "reward"]
tags: ["informatika-sma", "ai", "machine-learning", "reinforcement-learning", "reward", "alphago", "game", "trial-and-error"]
sumber:
  - nama: "DeepMind - AlphaGo"
    url: "https://deepmind.google/research/alphago/"
    catatan: "AlphaGo mengalahkan dunia Go; demonstraasi RL; akses 2026-12-24"
  - nama: "OpenAI Spinning Up - Reinforcement Learning Intro"
    url: "https://spinningup.openai.com/en/latest/spinningup/rl_intro.html"
    catatan: "konsep dasar RL: agent, environment, reward, policy; akses 2026-12-24"
  - nama: "Google for Developers - Machine Learning Crash Course"
    url: "https://developers.google.com/machine-learning/crash-course"
    catatan: "pendekatan supervised, unsupervised, dan reinforcement learning; akses 2026-12-24"
  - nama: "arXiv:1812.02353 - Top-K Off-Policy Correction for a REINFORCE Recommender System"
    url: "https://arxiv.org/abs/1812.02353"
    catatan: "aplikasi RL di sistem rekomendasi YouTube; akses 2026-12-24"
  - nama: "Orange Data Mining - Widget Catalog"
    url: "https://orangedatamining.com/widget-catalog/"
    catatan: "referensi visualisasi jika butuh dataset; akses 2026-12-24"
image: "/images/artikel/reinforcement-learning/cover.svg"
draft: false
---

Reinforcement Learning (RL) adalah **lanjutan** dari supervised learning dan unsupervised learning—namun dengan mekanisme yang sangat berbeda. Kalau di supervised learning AI belajar dari contoh yang sudah ada **kunci jawaban**, dan di unsupervised learning AI **mencari kelompok** tanpa label, maka di RL, AI **belajar dari hasil**—baik maupun buruk—dari setiap tindakannya.

Artikel ini adalah lanjutan dari [Unsupervised Learning Sederhana: Clustering dengan Contoh Sehari-hari](/en/artikel/2026/12/unsupervised-learning-sederhana-clustering-contoh-sehari-hari/). Kalau di artikel sebelumnya kita eksplorasi struktur data yang tidak diberi label, sekarang kita masuk ke wilayah di mana AI **coba-coba, dapat reward, dan perbaiki** strategi-nya.

![Agent belajar melalui trial-and-error dengan reward/penalty, seperti pemain game yang mencari skor tertinggi](/images/artikel/reinforcement-learning/cover.svg)

## Tujuan belajar

Setelah membaca dan mempraktikkan artikel ini, kamu diharapkan dapat:

- Membedakan **supervised**, **unsupervised**, dan **reinforcement learning** hanya dengan melihat mekanisme: label, tanpa label, atau sinyal reward.
- Menjelaskan konsep **agent, environment, state, action, reward, policy, dan return** dalam satu siklus interaksi RL.
- Menganalisis kasus **AlphaGo** sebagai contoh nyata paling terkenal RL yang membuat AI bisa menciptakan langkah kreatif.
- Menjelaskan ** analogi "pelari latihan"** sebagai pemahaman intuitif tentang cara RL maksimalkan return kumulatif.
- Mengakui batasan etis RL: perilaku tidak terduga bisa muncul jika reward DISEGURAN tidak ditetapkan dengan baik.

## 1. Dari Supervised & Unsupervised ke Reinforcement Learning

Di [supervised learning](/artikel/2026/12/cara-ai-belajar-dari-data-supervised-learning/), setiap contoh latih memiliki pasangan **fitur + label**. Model dilatih menebak label yang benar (`spam` / `bukan spam`, `lulus` / `belum lulus`). Kunci jawaban membuat evaluasinya jelas: tebakan benar atau salah, lalu dihitung akurasinya.

Di [unsupervised learning](/en/artikel/2026/12/unsupervised-learning-sederhana-clustering-contoh-sehari-hari/), label **tidak ada**. Yang ada hanya fitur. Maka tugas AI bukan menebak jawaban melainkan **menemukan pengelompokan alami** berdasarkan kemiripan. Proses ini disebut **clustering**.

Pada artikel ini, kita masuk ke **reinforcement learning (RL)**. Mekanisunya:

- **Tidak ada kunci jawaban** yang diberikan sejak awal.
- **Tidak ada "kelompok" yang harus ditemukan**.
- **Hanya ada agent** yang berinteraksi dengan **environment** dan memperoleh **sinyal reward** setelah setiap tindakan.

> **Istilah yang sering tertukar:** *Reward* adalah sinyal angka (biasa-biasa saja +1, 0, -1) yang memberitahu agent seberapa "baik" atau "buruk" tindakannya di lingkungan saat ini. *Return* adalah **jumlah reward kumulatif** dari awal hingga akhir episod. *Policy* adalah **strategi** yang digunakan agent untuk memilih tindakan di setiap state. Definisi ini mengikuti [OpenAI Spinning Up: RL Intro](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html) (diakses 2026-12-24).

## 2. Empat Pillar Utama Reinforcement Learning

Setiap siklus interaksi RL mengandalkan empat komponen yang saling berkaitan. Visualisasinya bisa dilihat pada diagram di bawah.

![Trial-and-error loop: agent-interaction-reward](/images/artikel/reinforcement-learning/rl-loop-v2.svg)

### A. Agent

Ini **pembelajar** atau **determinator**. Agent adalah entitas yang membuat keputusan: pada setiap langkah, ia memilih **action** apa yang akan dilakukan berdasarkan **state** yang saat ini ia lihat.

- Contoh nyata: **AlphaGo** adalah agent. Pada setiap giliran, ia memutuskan letak batu mana di papan Go.
- Contoh sehari-hari: robot mencari lintasan, AI yang menonton video dan memilih video selanjutnya.

### B. Environment

Ini **dunia** di sekitar agent. Environment adalah tempat di mana agent hidup dan bergerak. ia berubah ketika agent bertindak, tetapi juga bisa berubah sendiri (random, lawan, fisika).

- Contoh nyata: **Papan Go**, aturan Go, dan lawan manusia adalah environment bagi AlphaGo.
- Contoh sehari-hari: game video, simulasi robot, aplikasi rekomendasi.

### C. State (S)

State adalah **kondisi lengkap** (atau parsial) dunia yang dilihat agent pada titik tertentu. State menjawab pertanyaan: *"Bagaimana kondisi sekarang?"*

- Contoh: pada AlphaGo, state adalah posisi semua batu di papan Go serta warna giliran.
- Contoh sehari-hari: pada game racing, state adalah posisi kendaraan, kecepatan, dan jarak ke garis finish.

### D. Action (A)

Ini **tindakan** yang dilakukan agent di setiap state. Action bisa **diskret** (pilih A, B, C, D) atau **kontinu** (misalnya: geser lengan robot ke koordinat x=5, y=3).

- Contoh: AlphaGo memilih kotak A1, A2, dst. hingga papan penuh.
- Contoh sehari-hari: AI memilih "play again", "next video", "beli item" di dalam game.

Setelah agent memilih action, environment merespons dengan state baru dan memberikan **reward**.

### E. Reward (R)

Ini **sinyal utama** dalam RL. Reward adalah angka (biasanya +1, 0, -1) yang diberikan environment kepada agent setelah ia mengambil action. Reward memberitahu agent: *"Tindakan ini baik!"* (positif), *"Tindakan ini buruk!"* (negatif), atau *"Tidak ada perubahan."* (nol).

- **Positif (+1):** "Lolos rintangan", "menang", "dapat poin".
- **Negatif (-1):** " Cedera", "kalah", "penalty".
- **Nol (0):** "Setengah", "tidak terjadi apa-apa".

> **Penting:** Reward **bukan** sekadar "benar/salah" seperti supervised learning. Ia adalah **nilai evaluasi** yang menunjukkan seberapa mendekati tujuan. Contoh: di game Atari, "menghancurkan kotak" mungkin +5, "kena lawan" mungkin -10, "selama bermain" mungkin 0. Tujuannya agar agent **maksimalkan total reward** (return), bukan sekadar menebak jawaban benar.

### F. Policy

Policy adalah **aturan atau strategi** yang digunakan agent untuk memilih action di setiap state. Policy bisa **deterministik** (selalu pilih yang sama di state yang sama) atau **stokastik** (memiliki probabilitas memilih setiap action).

- Notasi umum: ![\\pi(a|s)](https://spinningup.openai.com/en/latest/_images/math/89757355805c4084ac93610e9581c060f2e61610.svg) bermakna "peluang mengambil action `a` di state `s`".
- Contoh: Policy AlphaGo awal bisa "acak pilih kotak", lalu setelah ribuan main, Policy berubah menjadi "pilih kotak tengah terlebih dahulu, lalu ekspand ke sisi".

Setiap kali agent menerima reward, policy-nya **diperbarui** ( biasanya melalui algoritma pembelajaran seperti Q-Learning, Policy Gradient, PPO, dsb.) supaya di waktu selanjutnya tindakan yang sama atau mirip lebih mungkin menghasilkan reward positif lagi.

### G. Return

Return adalah **total reward kumulatif** yang didapat agent dari awal episod sampai berakhir. Notasi matematis:

$$G_t = R_{t+1} + \gamma R_{t+2} + \gamma^2 R_{t+3} + \dots$$

Di mana **\gamma (gamma)** adalah faktor diskonten (0 < \gamma ≤ 1) yang membuat reward di masa depan "kurang berharga" dibanding reward sekarang—sama seperti uang sekarang lebih berharga daripada uang besok.

**Tujuan RL:** Temukan policy yang menghasilkan **return tertinggi** (atau setidaknya setara dengan yang pernah dicapai). Itu mengapa sering kita dengar frasa: *"AI yang belajar memaksimalkan reward kumulatif"*.

> **Mengapa ada \gamma?** Kalau tidak ada faktor diskonten, dan episod berjalan selamanya, total reward bisa naik hingga tak hingga (tidak konvergen). Faktor \gamma membuat total reward konvergen ke nilai finito, dan lebih sesuai dengan intuisi manusia: "poin sekarang lebih berharga daripada poin setelah 100 langkah lagi".

> **Catatan praktis:** Dalam implementasi deep RL, \gamma biasanya diset 0.99 atau 0.999, artinya reward 100 langkah lagi hanya bernilai sekitar 37% dari reward sekarang ($0.99^{100} \approx 0.37$).

## 3. Contoh Nyata: AlphaGo & Lahirnya Kreativitas AI

AlphaGo adalah **contoh paling terkenal** Reinforcement Learning, dan juga mengapa RL begitu menarik. Ceritanya menggabungkan beberapa ide AI sekaligus.

### A. Sebelum AlphaGo: Masalah Go

Game Go China/Korea Jepang ini **prodigalis kompleks**. Kurva kemungkinan board Go:

- **Chess:** sekitar $10^{120}$ posisi kemungkinan.
- **Go:** sekitar $10^{170}$ posisi—**gogol kali lipat lebih kompleks** daripada catur.

Sampai bertahun-tahun, komputer paling canggih hanya bisa bermain Go pada level **pemula manusia**. Standard AI metode (mencari tree keputusan) gagal karena terlalu banyak kombinasi, dan ia **kurang kreatif** berbanding dengan pemain manusia.

### B. Cara AlphaGo Bekerja

DeepMind membangun AlphaGo dengan pendekatan gabungan:

1. **Phase 1: Supervised Learning (Awal)**
   - AlphaGo dipelajari dari **ribuan partite profesional** (partida pertandingan antar profesional Go).
   - IA belajar pola gerakan manusia: "kapan menguasai tengah", "kapan menyerang pinggir", dll.
   - Setelah fase ini, AlphaGo sudah bisa bermain melawan manusia pemula, dan bahkan beberapa menengah.

2. **Phase 2: Reinforcement Learning (Fase Utama)**
   - AlphaGo **main melawan versi dirinya sendiri** ribuan kali (**self-play**).
   - Setiap kali AI menang → **+1 reward**.
   - Setiap kali AI kalah → **-1 reward**.
   - Setiap kali remis → **0 reward**.
   - Dengan reward ini, AlphaGo **sempurnakan strateginya** sendiri tanpa bantuan manusia selanjutnya.
   - Proses ini bertahan hingga AlphaGo bisa **menciptakan langkah baru** yang belum pernah dibuat manusia.

3. **Phase 3: Distillation (Opsional)**
   - Hasil policy terbaik dari RL difilter dan digunakan untuk melatih model yang lebih cepat, bisa dieksekusi di hardware yang lebih sedikit.

### C. Lahannya: Move 37 & Move 78

Dipertandingkan dengan lawan manusia **Lee Sedol** pada 2016:

- **Game 2:** AlphaGo memainkan **Move 37**—suatu langkah yang memiliki **peluang 1 dari 10.000** digunakan oleh pemain manusia. Langkah ini kemudian terbukti **kunci kemenangan** AlphaGo dan menggelar penyerahan dari lihai profesional: *"Sampai kini, saya percaya AlphaGo kreatif."* — **Lee Sedol**.

- **Game 4:** Lee Sedol memainkan **Move 78**—dikenal sebagai *"God's Touch"*. Langkah ini memiliki peluang sama sekali kecil digunakan, dan justru membantu Sedol menang satu game.

Keduanya membuktikan bahwa **RL bisa membuat AI "fikir" cara yang tidak terduga manusia**, karena ia hanya diobati melalui reward, bukan berdasarkan "aturan adat" manusia.

> **Catatan:** AlphaGo gabungan dari supervised learning (fase awal dari data profesional) dan reinforcement learning (fase utama self-play). Baginya contoh sederhana di artikel ini kita fokus pada fase *self-play* RL di Phase 2, di mana AI **belajar dari coba-coba tanpa label manusia**.

## 4. Analogia Sederhana: "Pelari Latihan"

Bayangkan **pelari** yang latihan untuk lomba penghantaran:

1. Setiap kali pelari **lolos rintangan**, ia dapat **+1 poin** (reward positif). Pelari akan ingat jalannya dan **sering lolos rintangan itu lagi**.
2. Setiap kali pelari **ngalami cedera** (melompot, jatuh), ia **dapat -1 poin** (reward negatif) dan harus **mulai section dari awal**.
3. **Setiap hari latihan**, pelari **mencoba berbagai rute**, ingat mana yang memberi poin, lalu **latih rutin** hingga menemukan rute yang paling cepat memberikan poin total tertinggi (policy optimal).

Setiap hari latihan, pelari **maksimalkan poin total** (return). Itu persis cara RL bekerja—hanya ganti "pelari" dengan "AI", "rute" dengan "tindakan", dan "poin" dengan "reward".

| Komponen RL | Analogi Pelari |
|---|---|
| **Agent** | Pelari |
| **Environment** | Lanskap pelari (rintangan, tanah, cuaca) |
| **State** | Kondisi saat ini: "ada rintangan 5 meter ke depan, curhat kiri" |
| **Action** | Pilih: "lompat", "lompat ke kanan", "lompat ke kiri", "lari terus" |
| **Reward** | +1 = lolos rintangan, -1 = ngalami cedera, 0 = tidak ada rintangan |
| **Policy** | Strategi pelari: "selalu lompat kapan ada rintangan di depan", "kira-kira 3 loncat lalu lurus" |
| **Return** | Total poin keseluruhan sepanjang sesi latihan |
| **\gamma (gamma)** | Semakin jauh rintangan, poinnya semakin "kurang berharga" buat perencanaan hari ini |

## 5. Aktivitas Kelas: "Main Game Sederhana"

**Persiapan:** Guru siapkan papuan kertas kecil dengan 4 opsi (A, B, C, D). Setiap grup (3–4 siswa) mendapatkan 1 papuan. Skor dimulai dari 0.

**Alur:**

1. **Round 1:** Grup memilih jawaban. Jawaban benar → **+5 poin** (reward positif). Salah → **0 poin** (tidak ada perubahan strategi).
2. **Round 2:** Grup bisa **ubah strategi** (mis. "cara kamu menjawab"). Jika jawaban benar lagi → **+3 poin** (reward bertambah). Salah → **-1 poin** (penalty—strategi kurang bagus).
3. **Round 3:** Grup memilih strategi terakhir. Jika benar → **+5 poin**. Salah → **-2 poin** (penalty lebih besar karena sudah tahu pola).

**Catatan guru:** Catat skor tiap ronde di papan. Setelah 3 ronde, tanyakan:

1. **"Strategi apa yang paling berhasil? Mengapa?"** (Harus merujuk pada reward/penalty yang diterima tiap ronde.)
2. **"Apakah grup berubah cara mereka memilih jawaban antar ronde? Mengapa?"** (Ini mirip bagaimana policy AI diperbarui setiap kali reward diterima.)
3. **"Jika Anda menjadi AI, 'policy' Anda sekarang apa?"** (Harus menjelaskan strategi yang memberikan return tertinggi.)

**Diskusi etika ringkas:** *"Kalau reward di Round 2 hanya 'benar/salah' tanpa penjelasan 'mengapa', kemungkinan AI hanya 'menebak' seperti supervised learning. Tapi kalau reward memberi 'poin tambah' atau 'potongan', AI akan berubah strategi seperti RL. Penting reward DISEGURAN agar menghindari perilaku tidak diinginkan."*

## 6. Batasan dan Etika: RL Bisa Menghasilkan "Langkah Kreatif" (dan Berisiko)

Ini bagian yang paling penting untuk dibawa ke kelas:

1. **Beberapa reward = beberapa perilaku.** Kalau reward hanya "menang/kalah", AI bisa saja menemukan cara memenangkan game dengan cara **menyelunyi fitur** atau **mengeksploitasi bug game**—bukan karena "jujur bermain", melainkan karena "maksimalkan reward". Itu sebabnya **desain reward DISEGURAN** sangat krusial.

2. **RL bisa menciptakan kreativitas yang tidak terduga.** Mirip *Move 37* AlphaGo, AI bisa menemukan strategi manusia **tidak pernah angkanya**. Itu adalah keunggulan RL, tetapi juga risiko: AI bisa membuat keputusan yang **tidak etis** atau **tidak manusiawi** jika reward tidak meliputi konteks luas.

3. **Korelasi bukan kausalitas.** AI bisa menemukan korelasi yang sebenarnya bukan sebab-akibatnya. Contoh: AI belajar di game *CoinRun* untuk menghindari musuh, tetapi karena musuh selalu muncul di level akhir, AI justru **hanya bergerak ke level akhir** tanpa menghindari musuh—karena di data latih, "pulang ke finish" selalu mendapatkan reward tinggi.

4. **Tidak ada "akurasi absolut".** Karena tanpa kunci jawaban "benar" dari alam, kualitas policy dinilai dari seberapa tinggi **return** yang didapat. Namun, return tinggi **tidak menjamin** perilaku yang manusia anggap "baik" atau "tepat".

5. **Etika di aplikasi nyata.** RL sudah digunakan untuk:
   - **Robotika:** robot belajar jalan di padang rumput tidak rata.
   - **Rekomendasi:** sistem rekomendasi YouTube/Netflix belajar menayangkan video yang menahan perhatian pengguna ( bisa saja menayangkan konten extremis jika reward "waktu menonton" tidak DISEGURAN).
   - **Otomotif:** kendari otonom belajar berhenti di lampu merah.
   Setiap aplikasi butuh **batasan keamanan** dan **tangguh terhadap exploit**.

> **Ringkasnya:** Reinforcement learning adalah cara AI belajar dari **coba-coba**, **diberi sinyal reward**, dan **memperbaiki strateginya**. Mirip pelari latihan yang mencari rute tercepat. AlphaGo membuktikan RL bisa menciptakan langkah kreatif yang tidak terduga manusia, tetapi juga memerlukan desain reward yang **hati-hati** dan **berbasis etika**.

## Video Belajar

[Reinforcement Learning Basics (Udacity)](https://www.youtube.com/watch?v=2xATEwcRpy8)

*Pengenalan RL yang populer, cocok sebelum membahas kasus AlphaGo. YouTube, diakses 2026-12-24.*

[What is Reinforcement Learning in Machine Learning? | AI Explained in 60 Seconds (Webexa Academy)](https://www.youtube.com/watch?v=64KXsKcJoEw)

*Video ringkas 60 detik mengapa RL penting. YouTube, diakses 2026-12-24.*

[Match 1 15 min Summary - Google DeepMind Challenge Match (DeepMind)](https://www.youtube.com/watch?v=bIQxOsRAXCo)

*Ringkasan 15 menit pertempuran AlphaGo vs Lee Sedol. YouTube, diakses 2026-12-24.*

[Understanding Reinforcement Learning Environment and Rewards (MATLAB)](https://www.youtube.com/watch?v=0ODB_DvMiDI)

*Penjelasan visual mengenai state, action, dan reward. YouTube, diakses 2026-12-24.*

## Unduhan

| Berkas | Isi |
|---|---|
| [Lembar Kerja RL (ID, Markdown)](/files/reinforcement-learning/lembar-kerja-rl-id.md) | Latihan manual, konsep utama, kasus AlphaGo, aktivitas kelas, dan kunci guru |
| [Clustering Worksheet (EN, Markdown)](/files/reinforcement-learning/clustering-worksheet-en.md) | English version of the worksheet |

## Latihan & diskusi kelas

1. **Matching exercise:** Padankan istilah RL di kolom kiri dengan definisi di kolom kanan (guru: cetak lembar kerja untuk siswa).
2. **AlphaGo discussion:** "Apakah AlphaGo menggunakan supervised learning, unsupervised learning, atau reinforcement learning? Jelaskan alasan Anda dalam 3 kalimat."
3. **Analogi pelari:** "Ubah analogi pelari latihan di atas menjadi skenario game video favorit Anda. Apa saja komponen RL-nya?"
4. **Ethics debate:** "Apakah sistem rekomendasi YouTube menggunakan RL? Apa saja reward yang mungkin digunakan? Apa risiko jika reward hanya 'waktu menonton' tanpa korlar?"
5. **Class activity review:** "Di aktivitas kelas 3 ronde, strategi apa yang Anda gunakan di ronde ke-3 setelah tahu hasil ronde 1 & 2? Apakah mirip bagaimana AI memperbarui policy?"

## Ringkasan

Reinforcement learning adalah **lanjutan** dari supervised dan unsupervised learning, tetapi dengan mekanisme yang jauh lebih terbuka: AI **belajar dari hasil** setiap tindakannya melalui sinyal **reward**, bukan dari label yang sudah ada atau kelompok yang harus ditemukan. Empat komponen utama—**agent, environment, state, action**—berinteraksi dalam siklus trial-and-error hingga **policy** yang optimal (mengambil tindakan yang memberikan **return** tertinggi) ditemukan. Kasus **AlphaGo** membuktikan bahwa RL bisa menciptakan kreativitas yang tidak terduga manusia, tetapi juga memerlukan **desain reward yang hati-hati** untuk menghindari perilaku tidak diinginkan. Mirip pelari latihan yang mencari rute tercepat: setiap hari latihan, pelari (atau AI) mencoba, dapat poin, dan perbaiki strateginya—hingga mencapai tujuan.

## Referensi

- DeepMind. *AlphaGo*. https://deepmind.google/research/alphago/ (akses 2026-12-24).
- OpenAI Spinning Up. *Reinforcement Learning Intro*. https://spinningup.openai.com/en/latest/spinningup/rl_intro.html (akses 2026-12-24).
- Google for Developers. *Machine Learning Crash Course*. https://developers.google.com/machine-learning/crash-course (akses 2026-12-24).
- Chen, M., et al. *Top-K Off-Policy Correction for a REINFORCE Recommender System*. arXiv:1812.02353, 2018. https://arxiv.org/abs/1812.02353 (akses 2026-12-24).
- Orange Data Mining. *Widget Catalog*. https://orangedatamining.com/widget-catalog/ (akses 2026-12-24).

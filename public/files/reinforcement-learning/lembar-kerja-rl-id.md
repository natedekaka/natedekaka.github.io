# Lembar Kerja: Reinforcement Learning — AI yang Belajar dari Reward

**Nama:** ______________________  **Kelas:** __________  **Tanggal:** __________

> Semua simulasi di lembar ini **fiktif** untuk latihan. Jangan gunakan untuk melatih AI pada data asli siswa.

## A. Amati: AI vs Game Video Game

Bayangkan kamu main game video. Ada beberapa hal yang bisa terjadi:

1. **Setiap kali kamu lompat tembok**, kamu **kalah** (screen over) → kamu coba lagi, tapi **jangan** melakukannya.
2. **Setiap kali kamu mencari hadiah di kotak**, kamu **dapat poin** → kamu melakukannya lagi.
3. **Setiap kali kamu memilih level susah**, game menjadi **semakin menarik** → kamu terus main.

Di dunia AI, hal itu disebut **Reinforcement Learning (RL)**. Alih-alih sekadar "menebak label" (seperti supervised) atau "mencari kelompok" (seperti unsupervised), AI coba-coba (trial-and-error), dapat **reward** (poin/hadiah) atau **penalty** (hukuman), lalu **perbaiki** strategi-nya.

1. Dalam kolom kanan, tuliskan **3 contoh game** di nyata di mana pemain mendapat reward atau penalty:
   - Game 1: ________________________________________ → Reward: __________ / Penalty: __________
   - Game 2: ________________________________________ → Reward: __________ / Penalty: __________
   - Game 3: ________________________________________ → Reward: __________ / Penalty: __________

2. **Pertanyaan:** Apakah pemain/game tahu strategi "benar" dari awal? ________________________________

## B. Konsep Utama: Agent, Environment, Reward

![Trial-and-error loop: agent-interaction-reward](/images/artikel/reinforcement-learning/rl-loop.svg)

Isi tabel di bawah dengan masing-masing istilah:

| Istilah | Penjelasan sederhana | Contoh nyata (AlphaGo / game) |
|---|---|---|
| **Agent** | Pemain AI yang memutuskan apa yang akan dilakukan | AlphaGo (AI yang memutuskan langkah catur Go) |
| **Environment** | Dunia di sekitar AI (board, permainan, kondisi) | Papan catur Go, aturan dan lawan |
| **State (S)** | Kondisi saat ini yang dilihat agent | Posisi batu di papan, berapa banyak ruang kosong |
| **Action (A)** | Tindakan yang dilakukan agent | Memilih kotak mana untuk ditempatkan batu |
| **Reward (R)** | Sinyal "baik" atau "buruk" dari environment | +1 jika menang, -1 jika kalah, 0 jika setengah |
| **Policy** | Aturan atau strategi AI: "kira-kira apa yang terbaik" | "Pilih kotak yang menguasai area tengah" |
| **Return** | Total reward yang didapat dari mulai sampai selesai | Skor total selama satu permainan selesai |

3. **Latihan matching:** Hubungkan istilah di kolom kiri dengan contoh di kolom kanan (tulis nomor contoh):
   - Agent → ___
   - Reward → ___
   - Policy → ___
   - Return → ___

## C. AlphaGo: Contoh Nyata

**AlphaGo** adalah AI DeepMind yang mengalahkan sang raja Go dunia, **Lee Sedol**, pada 2016. Ini adalah **contoh paling terkenal** Reinforcement Learning.

1. **Sebelum AlphaGo:** Komputer cuma bisa bermain Go pada level pemula. Strategi dijalankan berdasarkan aturan manusia.
2. **Proses AlphaGo:**
   - **Phase 1:** AI dipelajari dari ** ribuan partite profesional** (supervised learning awal).
   - **Phase 2:** AI main melawan versi **diri sendiri** ribuan kali (**reinforcement learning**). Setiap kali AI menang → **+1 reward**. Kalah → **-1 reward**.
   - **Phase 3:** AI menyempurnakan strateginya sehingga bisa **menciptakan langkah baru** yang belum pernah dibuat manusia (misal: *Move 37* di Game 2 AlphaGo vs Lee Sedol).
3. **Hasil:** AlphaGo menang 4-1 dan membuktikan AI bisa **belajar dari coba-coba** tanpa bantuan kunci jawaban manusia selesai.

> **Catatan:** AlphaGo gabungan dari **supervised learning** (belajar dari para profesional) dan **reinforcement learning** (melatih diri sendiri). Baginya contoh sederhana di artikel ini kita fokus pada fase *self-play* RL.

## D. Analogi Sederhana: "Pelari Latihan"

Bayangkan **pelari** yang latihan untuk lomba:

1. Setiap kali pelari **lolos rintangan**, ia dapat **+1 poin** (reward positif).
2. Setiap kali pelari **ngalami cedera** (melompot), ia **dapat -1 poin** (reward negatif) dan harus mulai dari titik awal section.
3. **Strategi pelari:** Coba berbagai jalan, ingat mana yang memberi poin, lalu **latih rutin** hingga menemukan rute terbaik (policy yang optimal).

Setiap hari latihan, pelari **maksimalkan poin total** (return). Itu persis cara RL bekerja—hanya ganti "pelari" dengan "AI" dan "rute" dengan "tindakan".

## E. Aktivitas Kelas: "Main Game Sederhana"

**Persiapan:** Guru siapkan papuan kertas kecil dengan 4 opsi (A, B, C, D). Setiap grup (3–4 siswa) mendapatkan 1 papuan.

**Alur:**
1. **Round 1:** Grup memilih jawaban. Jawaban benar → **+5 poin** (reward). Salah → **0 poin**.
2. **Round 2:** Grup bisa **ubah strategi** (mis. "cara kamu menjawab"). Jika jawaban benar lagi → **+3 poin** (reward bertambah). Salah → **-1 poin** (penalty).
3. **Round 3:** Grup memilih strategi terakhir. Jika benar → **+5 poin**. Salah → **-2 poin** (penalty lebih besar karena sudah tahu).

**Catatan guru:** Catat skor tiap ronde di papan. Setelah 3 ronde, tanyakan:
- "Strategi apa yang paling berhasil? Mengapa?"
- "Apakah grup berubah cara mereka memilih jawaban antar ronde? Mengapa?"
- "Jika Anda menjadi AI, 'policy' Anda sekarang apa?"

## F. Refleksi Singkat

- Satu hal yang kini lebih aku pahami tentang cara AI belajar: ______________________
- Satu perbedaan antara supervised learning dan reinforcement learning: ______________________
- Satu pertanyaan yang masih ingin kutanyakan: ______________________

## Kunci Guru (Ringkas, untuk Diskusi)

- **RL = trial-and-error dengan reward.** Bukan "menebak jawaban" (supervised) dan bukan "mencari kelompok" (unsupervised).
- Dalam AlphaGo, fase awal masih butuh **supervised learning** dari data profesional; fase utama adalah **self-play** RL.
- **Reward** bisa positif (hadiah/poin), negatif (hukuman/cedera), atau nol (tidak apa-apa). Penting: reward **bukan** sekadar "benar/salah" melainkan "baik/buruk" bagi tujuan.
- **Policy** adalah strategi AI yang diperbarui setiap kali reward diterima. Policy yang optimal = strategi yang memberikan return tertinggi.
- **Ethika:** RL bisa membuat AI "memecahkan masalah" cara yang tidak terduga (mirip *Move 37* AlphaGo), tetapi juga berisiko membuat AI "menaiki bug" atau perilaku tidak diinginkan jika reward tidak DISEGURAN dengan baik. Selalu uji dengan konteks manusia.

*Disusun untuk Catatan AI dan Informatika Nate · natedekaka.github.io · data fiktif, 2026-12-24.*

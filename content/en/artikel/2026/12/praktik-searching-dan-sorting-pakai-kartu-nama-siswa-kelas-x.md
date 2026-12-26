---
title: "Hands-On Searching and Sorting with Student Name Cards"
date: 2026-12-27
publishedAt: "2026-12-27T01:00:00Z"
description: "A Grade X hands-on tutorial to understand searching and sorting using student name cards: step-by-step practice, comparison, verification, troubleshooting, and exercises."
kelas: "X"
elemen: "BK"
topik: ["berpikir-komputasional", "algoritma", "searching-sorting"]
tags: ["informatika-sma", "kelas-x", "searching", "sorting", "algoritma", "berpikir-komputasional", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase E (Computational Thinking)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "official source; Phase E BK includes standard algorithmic strategies such as searching and sorting; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "CS Unplugged - Searching Algorithms"
    url: "https://www.csunplugged.org/en/topics/searching-algorithms/"
    catatan: "credible education source; searching/algorithm concepts; accessed 2026-12-27"
  - nama: "CS Unplugged - Sorting Algorithms"
    url: "https://www.csunplugged.org/en/topics/sorting-algorithms/"
    catatan: "credible education source; sorting/algorithm concepts; accessed 2026-12-27"
  - nama: "BBC Bitesize - What is searching and sorting?"
    url: "https://www.bbc.co.uk/bitesize/topics/z7d634j/articles/z8bkwmn"
    catatan: "credible education source; searching & sorting introduction; accessed 2026-12-27"
image: "/images/artikel/praktik-searching-dan-sorting-pakai-kartu-nama-siswa-kelas-x/cover.svg"
draft: false
lang: en
---

Finding one name in a messy pile of cards feels slow. But when the cards are already sorted A–Z, searching becomes much easier. From this simple activity, students can understand two important algorithm ideas: **searching** and **sorting**.

This is a classroom hands-on tutorial you can do right away using name cards/index cards.

![Illustration of student name cards for searching and sorting practice](/images/artikel/praktik-searching-dan-sorting-pakai-kartu-nama-siswa-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain the difference between searching and sorting with real examples.
- Practice linear search using name cards.
- Practice sorting data manually.
- Compare the number of search steps on unsorted vs sorted data.
- Conclude why sorted data helps searching.

## Prerequisites

- Knowledge: basic alphabetical order (A–Z) and simple comparison.
- No laptop/coding required (unplugged activity).
- Attitude: careful when comparing and recording steps.

## Tools & materials

- 10–20 name cards / index cards / cut paper (1 card = 1 name).
- Marker/pen.
- Table/space to arrange cards.
- Recording sheet (paper/spreadsheet) to count steps.

## Estimated time & difficulty

- Estimated time: 30–45 minutes.
- Level: beginner (Grade X).

## Quick concept

- **Searching**: the process of finding specific data in a collection.
- **Sorting**: the process of arranging data by a rule (e.g., A–Z, smallest–largest).
- **Linear search**: checking data one by one from the start until found (or finished).
- **Sorted** data usually makes searching more directed and efficient.

![Diagram of linear search and sorting practice with name cards](/images/artikel/praktik-searching-dan-sorting-pakai-kartu-nama-siswa-kelas-x/diagram-searching-sorting-kartu.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

![Photo of a stack of index cards as practice media](/images/artikel/praktik-searching-dan-sorting-pakai-kartu-nama-siswa-kelas-x/foto-kartu-indeks.jpg)

*Photo: index cards as an example practice medium. Source: Goatid/Wikimedia Commons, [Index cards](https://commons.wikimedia.org/wiki/File:Index_cards.jpg), license [CC BY-SA 3.0](https://creativecommons.org/licenses/by-sa/3.0/), accessed 2026-12-27.*

## Steps

### Step 1 — Prepare the card data (unsorted)

**Do:**
1. Write 10–20 names (or name + student number) on cards, one per card.
2. Shuffle the cards on the table (not ordered).
3. Pick one target name to search for (e.g., "Dina").

**Expected result:** You have an unsorted dataset and one clear search target.

### Step 2 — Practice linear search on unsorted data

**Do:**
1. Start from the leftmost/top card.
2. Check cards one by one: "Is this the target name?"
3. If not, move to the next card. If yes, stop.
4. Record how many checks you made until found.

**Expected result:** The target name is found after some number of steps (e.g., 4 checks). You can state the step count.

### Step 3 — Do sorting (A–Z)

**Do:**
1. Take all cards back to an unsorted state.
2. Sort cards by name A–Z manually. A simple way (manual selection-sort style):
   - find the earliest alphabetical name in the pile,
   - place it in the first position,
   - repeat for the remaining cards.
3. Make sure the final result is ordered A to Z.

**Expected result:** Cards become sorted A–Z (e.g., Andi, Budi, Dina, Rina, Sari).

### Step 4 — Search again on sorted data

**Do:**
1. Use the same target name (e.g., "Dina").
2. Search again in the sorted cards.
3. Record the number of checks.
4. Compare with the Step 2 result.

**Expected result:** You see a difference in step count. On sorted data, searching feels more directed (and can take fewer steps).

### Step 5 — Record the comparison in a table

**Do:**
1. Create a simple table on paper/spreadsheet.
2. Fill in your results.

| Data condition | Target | Checks (steps) | Notes |
|---|---|---:|---|
| Unsorted | Dina | 4 | Checked one by one until found |
| Sorted A–Z | Dina | 3 | Easier to estimate position |

*Note: numbers in the table are examples; your group's results may vary.*

**Expected result:** You have comparison evidence to discuss, not just "it feels faster".

## Verification

- [ ] There is an unsorted card dataset and a clear search target.
- [ ] You performed linear search and recorded step count.
- [ ] Cards were successfully sorted A–Z.
- [ ] You compared searching on unsorted vs sorted data.
- [ ] You can explain the difference between searching and sorting.

If all checks are met, the practice is successful.

## Troubleshooting / common mistakes

- **Symptom:** Groups get very different step counts. → **Cause:** The target position is different/random. → **Fix:** This is normal; run several trials and compare patterns.
- **Symptom:** Confused while sorting. → **Cause:** No agreed ordering rule. → **Fix:** Agree on the rule first (A–Z, treat upper/lowercase the same).
- **Symptom:** Cards missing/duplicated. → **Cause:** Data not managed. → **Fix:** Count cards before and after sorting.
- **Symptom:** Thinking sorting and searching are the same. → **Cause:** Both process data. → **Fix:** Remember: *sorting* arranges, *searching* finds.

## Extension challenge

1. Try searching for a name that is **not** in the pile. How many linear search steps until you are sure it's absent?
2. Try sorting by **student number** (numeric), not name.
3. Compare two manual sorting ways (e.g., simple selection vs insertion). Which is easier to explain?
4. If you had 100 cards, what strategy would you use?

## Learning videos

[What’s the fastest way to alphabetize your bookshelf? - Chand John (TED-Ed)](https://www.youtube.com/watch?v=WaNLJf8xzC4)

[Select-sort with Gypsy folk dance (AlgoRythmics)](https://www.youtube.com/watch?v=Ns4TPTC8whw)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. The videos are in English/visual (sorting concepts relevant as supplements); not a replacement for the step-by-step practice in this article.

## Summary

- **Searching** is finding data; **sorting** is arranging data.
- **Linear search** checks data one by one until the target is found.
- Sorted data makes searching more directed and manageable.
- Name-card practice makes algorithms visible, not just theory.

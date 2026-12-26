---
title: "Searching and Sorting: Standard Algorithmic Strategies for Grade X"
date: 2026-12-26
publishedAt: "2026-12-26T10:20:00Z"
description: "A complete Grade X guide to searching and sorting: linear/binary search, bubble/selection/insertion sort, step-by-step examples, comparisons, and practical exercises."
kelas: "X"
elemen: "BK"
topik: ["algoritma", "berpikir-komputasional", "searching-sorting"]
tags: ["informatika-sma", "kelas-x", "algoritma", "searching", "sorting", "berpikir-komputasional"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase E (BK: standard algorithmic strategies)"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "official source; Phase E BK learning outcomes include standard algorithmic strategies for non-small discrete data; accessed 2026-12-26"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Phase E BK: standard algorithms, data structures, problem solutions; accessed 2026-12-26"
  - nama: "Kemendikdasmen - Informatics Subject Guide Phase D-F (2025)"
    url: "https://repositori.kemendikdasmen.go.id/33634/1/32.%20Panduan%20Mata%20Pelajaran%20Informatika.pdf"
    catatan: "official document; Phase E material includes sequential/binary search and bubble/insertion/selection sort; accessed 2026-12-26"
  - nama: "Kemendikbudristek - Informatics Teacher's Guide for Grade X (Kurikulum Merdeka)"
    url: "https://static.buku.kemdikbud.go.id/content/pdf/bukuteks/kurikulum21/Informatika-BG-KLS-X.pdf"
    catatan: "official book; Chapter 2 Computational Thinking: searching (number guessing/binary search) and sorting (cards; bubble/selection/insertion); accessed 2026-12-26"
image: "/images/artikel/searching-sorting-strategi-algoritmik-standar-kelas-x/cover.svg"
draft: false
lang: en
---

When looking for a name in an attendance list, we scan one by one. When arranging scores from smallest to largest, we compare and then swap positions. These two activities look simple, but in informatics they have clear names and strategies: **searching** and **sorting**.

In Grade X (Phase E), you start learning **standard algorithmic strategies**—not just "found it" or "sorted", but *what the steps are*, *when to use them*, and *why one method can be more efficient than another*.

![Illustration of searching and sorting as standard algorithmic strategies](/images/artikel/searching-sorting-strategi-algoritmik-standar-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After this lesson, you can:

- Explain the meaning of searching and sorting in simple language.
- Distinguish linear/sequential search and binary search, including their requirements.
- Explain how bubble sort, selection sort, and insertion sort work.
- Compare algorithms based on data conditions (sorted/unsorted, data size, needs).
- Choose the right algorithmic strategy for simple cases.
- Simulate searching/sorting steps manually and correctly.

## 1. Core concepts

An **algorithm** is a clear, ordered set of steps for solving a problem. They are called *standard algorithmic strategies* because algorithms such as searching and sorting are commonly used, widely studied, and form the foundation for bigger problems.

Two classic data problems:

- **Searching**: finding data/objects that match certain criteria in a collection of data.
- **Sorting**: arranging data according to a rule (for example ascending or descending).

They are closely related. Sorted data often makes searching much faster. Example: looking up a word in a dictionary (already alphabetically sorted) is much easier than searching through a pile of random papers.

![Comparison diagram of searching and sorting strategies](/images/artikel/searching-sorting-strategi-algoritmik-standar-kelas-x/diagram-searching-sorting.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## 2. Searching

A searching problem has three important elements:

1. **A collection of data** (the search space), such as a list of numbers or names.
2. **The criteria** to find, such as the number 9 or the name "Rina".
3. **A check**: compare data with the criteria until it is found or the data runs out.

### a. Linear / Sequential Search

The simplest way: check data **one by one from start to end**.

**Example:** find the number `9` in `[2, 7, 4, 9, 1]`

| Step | Checked value | Equal to 9? | Result |
|---|---:|---|---|
| 1 | 2 | No | continue |
| 2 | 7 | No | continue |
| 3 | 4 | No | continue |
| 4 | 9 | Yes | **found at position 4** |

**Pros:** easy to understand; works on unsorted data (no sorting required).  
**Cons:** can be slow when the data is very large (many elements to check).

### b. Binary Search

Binary search works by **splitting the search space in half**. But there is an important requirement: **the data must already be sorted**.

**Example:** find the number `7` in sorted data `[1, 3, 5, 7, 9]`

| Step | Data | Middle | Compare | Decision |
|---|---|---:|---|---|
| 1 | [1, 3, 5, 7, 9] | 5 | 7 > 5 | search the right half [7, 9] |
| 2 | [7, 9] | 7 | 7 == 7 | **found** |

**Why is it fast?** Each step removes about half of the data that cannot possibly contain the answer.

**Pros:** efficient for large sorted data.  
**Cons:** cannot be used directly on unsorted data (it must be sorted first).

> Practical note: the idea of binary search is similar to a "number guessing" game — guess the middle value, then narrow down to "too big" or "too small".

## 3. Sorting

Sorting arranges data based on a rule. Example rules:

- **Ascending**: 1, 2, 3, 4, 5.
- **Descending**: 5, 4, 3, 2, 1.

Two common actions during sorting: **compare** two values, then **swap/place** them according to the rule.

### a. Bubble Sort

Bubble sort compares **two neighboring values**. If the order is wrong, swap them. Repeat until no more swaps are needed.

**Example (ascending):** `[5, 2, 4]`

- Pass 1: compare 5 & 2 → swap to `[2, 5, 4]`; compare 5 & 4 → swap to `[2, 4, 5]`.
- Result: `[2, 4, 5]`.

**Good for:** learning the sorting concept because it is easy to visualize.  
**Weakness:** many comparisons/swaps when data is large.

### b. Selection Sort

Selection sort finds the **smallest value** (for ascending) from the unsorted part, then places it at the front. The focus is "selecting" the right element.

**Example (ascending):** `[5, 2, 8, 1]`

| Pass | Data before | Minimum found | Result after placing at front |
|---|---|---:|---|
| 1 | [5, 2, 8, 1] | 1 | [1, 2, 8, 5] |
| 2 | [1, 2, 8, 5] | 2 | [1, 2, 8, 5] |
| 3 | [1, 2, 8, 5] | 5 | [1, 2, 5, 8] |

**Good for:** understanding the split between sorted and unsorted parts.  
**Weakness:** it still scans the remaining data to find the minimum.

### c. Insertion Sort

Insertion sort is like **arranging cards in your hand**: take one value, then insert it into the correct position in the already-sorted part.

**Example (ascending):** `[5, 2, 4]`

- Take 2, insert before 5 → `[2, 5, 4]`.
- Take 4, insert between 2 and 5 → `[2, 4, 5]`.

**Good for:** nearly sorted data or small data sets.  
**Weakness:** can involve many shifts when data is very random and large.

## 4. Quick comparison

### Searching

| Aspect | Linear / Sequential Search | Binary Search |
|---|---|---|
| How it works | Checks one by one | Splits the search space in half |
| Data requirement | Does not need to be sorted | **Must be sorted** |
| Pros | Simple, flexible | Fast for large data |
| Cons | Slow on large data | Not directly suitable for unsorted data |
| Good fit | Short lists, unsorted data | Dictionary, sorted score/ID lists |

### Sorting

| Aspect | Bubble Sort | Selection Sort | Insertion Sort |
|---|---|---|---|
| Main idea | Swap wrong-order neighbors | Pick minimum then place at front | Insert value into correct position |
| Easy to understand | Very easy | Easy | Easy (like cards) |
| Key trait | Many comparisons/swaps | Fewer swaps | Nice for nearly sorted data |
| Good fit | Basic concept practice | Practicing minimum selection | Arranging small cards/values step by step |

> Note: there are other sorting algorithms (such as quick sort, merge sort), but for a Grade X introduction to standard algorithmic strategies, focus first on bubble, selection, and insertion.

## 5. Practical steps for choosing a strategy

Use this simple checklist:

1. **Define the problem.** Do you need to *find* data (searching) or *arrange* data (sorting)?
2. **Check the data condition.** Is the data already sorted?
3. **Choose a strategy:**
   - Unsorted + small/simple data → linear search.
   - Already sorted + need speed → binary search.
   - Need to sort small data to learn the concept → bubble/selection/insertion sort.
4. **Test with a small example.** Try 5-6 numbers first before handling more data.
5. **Check the result.** Is the data truly found/sorted according to the rule (ascending/descending)?

### Mini classroom activity (no computer)

- **Searching:** the teacher prepares 10 face-down number cards. Students try to find number 7 with linear search, then try the "number guessing" version (binary search) when the cards are sorted.
- **Sorting:** give 6 random cards. Ask groups to sort using bubble sort rules (swap neighbors) and record how many swaps happened.

## 6. Common mistakes

- **Using binary search on unsorted data.** The result can be wrong because the "split in half" assumption does not hold.
- **Forgetting the sort rule.** Ascending and descending are different.
- **Comparing the wrong pair.** In bubble sort, the comparison is between neighbors.
- **Stopping too early during sorting.** Make sure all data follows the rule, not just part of it.
- **Mixing up index/position.** Write down positions or steps to avoid confusion.
- **Assuming there is only one "best" algorithm.** The best choice depends on data condition and goal.

## 7. Everyday examples

- **Searching contacts** on a phone: you can scan, but an alphabetically sorted list makes searching faster.
- **Class attendance list**: finding a student ID/name (searching).
- **Test scores**: sorting from highest to lowest (descending sorting).
- **Online store queue**: data is processed by certain rules (related to queue data structure, a next topic).

## Learning videos

[Bab 2 Berpikir Komputasional | Informatika Kelas 10 Kurikulum Merdeka - Saung Edukasi Nusantara](https://www.youtube.com/watch?v=f0UXKuvLTKI)

[Algoritma dan Pemrograman 1 Sorting dan Searching - Fery Updi](https://www.youtube.com/watch?v=RPdM4yDKq_M)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-26. Titles/providers/availability may change. Videos were selected because they are relevant to searching and sorting material (linear/binary search and bubble/selection/insertion sort). The second video is a university-style explanation, but its concepts are relevant as a reinforcement for Grade X understanding; it is not a replacement for this article.

## Quick exercise

1. What is the main difference between searching and sorting?
2. When does linear search make more sense than binary search?
3. Why does binary search require data to be already sorted?
4. Sort `[4, 1, 3]` in ascending order using bubble sort. Write the steps.
5. Sort `[7, 2, 5, 1]` in ascending order using selection sort. Write the minimum in each pass.
6. You have a student ID list already sorted from smallest to largest and want to find ID 1045. Which search algorithm is more appropriate? Explain why.

## Summary

- **Searching** is a strategy for finding data that matches criteria; **sorting** is a strategy for arranging data by a rule.
- **Linear search** checks one by one (works on unsorted data), while **binary search** splits the search space in half (requires sorted data).
- **Bubble, selection, and insertion sort** are standard sorting algorithms for understanding how to compare and place data.
- Choose an algorithm based on **data condition, goal, and efficiency**.
- Testing with small examples helps confirm the algorithm steps are correct.
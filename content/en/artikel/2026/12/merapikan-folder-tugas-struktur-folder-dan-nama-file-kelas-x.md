---
title: "Organizing Assignment Folders: Build a Clean Folder Structure and File Naming"
date: 2026-12-27
publishedAt: "2026-12-27T15:00:00Z"
description: "A Grade X hands-on tutorial to organize assignment folders: create per-subject structure, batch-rename files, and separate original files from copies with clear naming rules."
kelas: "X"
elemen: "TIK"
topik: ["literasi-digital", "manajemen-file", "produktivitas"]
tags: ["informatika-sma", "kelas-x", "manajemen-file", "folder", "penamaan-file", "literasi-digital", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase E"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "official source; Phase E (Grade X) includes digital literacy and ICT use; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "GCFGlobal - Windows Basics: Working with Files"
    url: "https://edu.gcfglobal.org/en/windowsbasics/working-with-files/1/"
    catatan: "credible education source; file/folder management basics; accessed 2026-12-27"
  - nama: "Harvard Biomedical Data Management - File Naming Conventions"
    url: "https://datamanagement.hms.harvard.edu/plan-design/file-naming-conventions"
    catatan: "file naming practice guide from an educational institution; accessed 2026-12-27"
image: "/images/artikel/merapikan-folder-tugas-struktur-folder-dan-nama-file-kelas-x/cover.svg"
draft: false
lang: en
---

Ever panicked because your assignment was lost in a pile of "final assignment fix really final (2).docx"? The problem is often not the assignment content, but **how files are stored and named**.

This is a hands-on tutorial to organize assignment folders: build a per-subject structure, use clear file names, batch-rename files, and separate original files from copies.

![Illustration of tidy folders and clear file names](/images/artikel/merapikan-folder-tugas-struktur-folder-dan-nama-file-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain the difference between file, folder, extension, path, and version.
- Create a tidy per-subject assignment folder structure.
- Name files with a consistent, searchable pattern.
- Rename files (single and batch).
- Separate original files and copies to avoid overwriting.

## Prerequisites

- Can use a computer/laptop (Windows/Linux/macOS).
- Have sample assignment files (empty files are fine for practice).

## Tools & materials

- Laptop/PC with a file manager (File Explorer/Finder/Files).
- A practice folder (e.g., `Tugas-SMA`).
- (Optional) Terminal for batch renaming.

## Estimated time & difficulty

- Estimated time: 30–45 minutes.
- Level: beginner (Grade X).

## Quick concept (basic theory)

Before practicing, understand these basic terms:

| Term | Simple meaning | Example |
|---|---|---|
| **File** | A single unit of data/document stored on a computer | `Network-Report.docx`, `photo.jpg` |
| **Folder/directory** | A container to group files (can contain subfolders) | `Informatika/`, `Asli/` |
| **File extension** | The suffix after the dot that indicates file type/format | `.docx`, `.pdf`, `.jpg`, `.pptx` |
| **Path (location)** | The address of a file/folder in storage structure | `Tugas-SMA/Informatika/Report.docx` |
| **Original file** | The main source file that should not be overwritten carelessly | first/original version document |
| **Copy** | A duplicate file to edit/send without damaging the original | `Report_v2.docx` as a copy |
| **Version** | A marker of file changes over time | `v1`, `v2`, `v3` |

Tidy folders = **faster to find, safer from wrong submissions, easier to back up**.

Good file naming principles:
- **Clear**: include date/subject/topic.
- **Consistent**: same pattern for all files.
- **Sortable**: use date format `YYYY-MM-DD`.
- **Safe**: avoid problematic characters (`\ / : * ? " < > |`) and messy spaces.

![File naming pattern diagram](/images/artikel/merapikan-folder-tugas-struktur-folder-dan-nama-file-kelas-x/diagram-nama-file.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Steps

### Step 1 — Audit the current mess

**Do:**
1. Open your current assignment folder (Desktop/Downloads/Documents).
2. Note problems: mixed subjects, names like "new 1", duplicates, unclear versions.
3. Pick 10–20 files to practice organizing.

**Expected result:** You know what "mess" to fix.

### Step 2 — Create a per-subject folder structure

**Do:**
1. Create a main folder: `Tugas-SMA`.
2. Inside it, create one folder per subject, for example:
   - `Informatika/`
   - `Matematika/`
   - `Bahasa-Indonesia/`
   - `Bahasa-Inggris/`
3. In each subject, add subfolders: `Asli/` (Original) and `Salinan/` (Copy) (optional: `Proyek/`, `Referensi/`).

**Expected result:** Every assignment has a clear "home".

![Per-subject folder structure diagram](/images/artikel/merapikan-folder-tugas-struktur-folder-dan-nama-file-kelas-x/diagram-struktur-folder.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

### Step 3 — Apply a file naming rule

**Do:** Use this pattern:

`YYYY-MM-DD_Subject_Topic_Version.ext`

Examples:
- `2026-12-27_Informatika_Laporan-Jaringan_v1.docx`
- `2026-12-20_Matematika_Tugas-Matriks_v2.pdf`

Practical rules:
- Use `-` or `_`, not excessive spaces.
- Use versions `v1`, `v2`, `v3` (or `final` only if truly final).
- Avoid names like "final really final revised fix".

**Expected result:** File names are understandable without opening.

### Step 4 — Rename files (single and batch)

**Single rename (safe for beginners):**
1. Right-click file → Rename.
2. Change to the pattern. Example: `network assignment.docx` → `2026-12-27_Informatika_Laporan-Jaringan_v1.docx`.

**Batch rename (example):**
- **Windows (File Explorer):** select multiple files → `F2` → type a base name (e.g., `2026-12-27_Informatika_Latihan`) → Enter (Windows auto-numbers).
- **Linux (terminal, be careful):** you can use `rename`/`mmv` depending on distro. Practice in a test folder first.

Batch idea (practice): change `IMG_001.jpg` to `2026-12-27_Informatika_Dokumentasi_001.jpg`.

**Expected result:** Many files can be cleaned up quickly (but always review results).

![Example of a tidy folder structure](/images/artikel/merapikan-folder-tugas-struktur-folder-dan-nama-file-kelas-x/screenshot-struktur-folder.png)

*Image: screenshot of a practice folder structure example (author-created capture, taken 2026-12-27). File manager appearance may vary by device.*

### Step 5 — Separate original and copies

**Do:**
1. Keep source/original files in `Asli/` (Original).
2. When editing, work on a copy in the subject folder or `Salinan/` (Copy).
3. Use version names:
   - `..._v1.docx` (original/first)
   - `..._v2.docx` (revision)
4. Don't overwrite the original. When submitting, send a clearly named copy.

**Example:**
- `Asli/2026-12-27_Informatika_Laporan-Jaringan_v1.docx` (do not alter)
- `2026-12-27_Informatika_Laporan-Jaringan_v2.docx` (working version)

**Expected result:** You can go back to a previous version if you make a mistake.

## Verification

- [ ] There is a main folder and per-subject folders.
- [ ] Assignment files are in the correct subject folder.
- [ ] File names follow a consistent pattern.
- [ ] Original and copies/versions are separated.
- [ ] You can find 1 file in < 30 seconds.

## Troubleshooting / common mistakes

- **Symptom:** Files still hard to find. → **Cause:** inconsistent naming. → **Fix:** use one pattern for all new files.
- **Symptom:** File overwritten. → **Cause:** same name / editing original directly. → **Fix:** keep original, work on copy + version.
- **Symptom:** Batch rename went wrong. → **Cause:** wrong file selection. → **Fix:** practice in a test folder first, review before continuing.
- **Symptom:** Confused which one is "final". → **Cause:** too many "final" labels. → **Fix:** use `v1/v2/v3`; only one true final.

## Extension challenge

1. Organize your Downloads folder for 10 minutes using the same rules.
2. Create a folder template for next semester.
3. Apply naming pattern to activity documentation photos.
4. Back up `Tugas-SMA` to drive/cloud with the same structure.

## Learning videos

[The Best Way to Organize Your Computer Files (Thomas Frank)](https://www.youtube.com/watch?v=bKjRKZxr-KY)

[Computer Skills Course: File Management, Part 1 (Dane Hartman)](https://www.youtube.com/watch?v=k-EID5_2D9U)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- Per-subject folder structure makes assignments easy to find.
- Consistent file naming prevents files from "disappearing" in piles.
- Batch renaming helps, but always review results.
- Separate original files and copies/versions to stay safe during revisions.

---
title: "Compressing and Extracting ZIP Files: Send Many Assignments in One File"
date: 2026-12-27
publishedAt: "2026-12-27T16:00:00Z"
description: "A Grade X hands-on tutorial to compress and extract ZIP files: compression basics, zip an assignment folder, send it, then extract and verify contents."
kelas: "X"
elemen: "TIK"
topik: ["literasi-digital", "manajemen-file", "produktivitas"]
tags: ["informatika-sma", "kelas-x", "zip", "kompres", "ekstrak", "manajemen-file", "tutorial"]
sumber:
  - nama: "Guru Kemdikbud/Kemendikdasmen - Informatics Learning Outcomes Phase E"
    url: "https://guru.kemdikbud.go.id/kurikulum/referensi-penerapan/capaian-pembelajaran/sd-sma/informatika/fase-e/"
    catatan: "official source; Phase E (Grade X) includes digital literacy and ICT use; accessed 2026-12-27"
  - nama: "BSKAP Kemendikbudristek - Head of BSKAP Decree No. 032/H/KR/2024 (Kurikulum Merdeka Learning Outcomes)"
    url: "https://kurikulum.kemendikdasmen.go.id/file/1718851677_manage_file.pdf"
    catatan: "official PDF document; Kurikulum Merdeka learning outcomes reference; accessed 2026-12-27"
  - nama: "PKWARE - APPNOTE.TXT (ZIP File Format Specification)"
    url: "https://pkware.cachefly.net/webdocs/casestudies/APPNOTE.TXT"
    catatan: "primary ZIP format specification source; accessed 2026-12-27"
  - nama: "Microsoft Support - Zip and unzip files"
    url: "https://support.microsoft.com/en-us/windows/zip-and-unzip-files-8d28fa72-f2f9-712f-67df-f80cf89fd4e5"
    catatan: "official Windows ZIP usage guide; accessed 2026-12-27"
image: "/images/artikel/mengompres-dan-mengekstrak-zip-mengirim-banyak-tugas-kelas-x/cover.svg"
draft: false
lang: en
---

If you need to send 10 assignment files, sending them one by one is messy and easy to miss. The solution: pack them into one **ZIP** file.

This tutorial covers the basics (what compression/ZIP is) and hands-on practice: zip an assignment folder, send it, extract it, and verify the contents.

![Illustration of compressing and extracting ZIP files](/images/artikel/mengompres-dan-mengekstrak-zip-mengirim-banyak-tugas-kelas-x/cover.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Goals

After this tutorial, you can:

- Explain what compression, archive, ZIP, and extract mean.
- Compress an assignment folder into one ZIP file.
- Extract a ZIP file correctly.
- Verify extracted contents so no files are missing/corrupted.

## Prerequisites

- Basic file/folder management skills.
- A sample assignment folder with several files.

## Tools & materials

- Laptop/PC (Windows/Linux/macOS).
- Built-in file manager (File Explorer/Finder/Files).
- Practice folder: `Tugas-Informatika/` with 3–10 files.

## Estimated time & difficulty

- Estimated time: 25–35 minutes.
- Level: beginner (Grade X).

## Basic theory

| Term | Simple meaning | Example |
|---|---|---|
| **Compression** | A way to reduce data size using encoding techniques | file becomes smaller/easier to send |
| **Lossless** | Compression with no data loss; content can be restored exactly | ZIP is generally lossless for documents |
| **Archive** | A package that bundles one or many files into one container | `Tugas.zip` contains many files |
| **ZIP** | A very common archive/compression format | `Tugas-Informatika.zip` |
| **Extract (unzip)** | Taking contents out of a ZIP back into normal files/folders | ZIP → original folder |
| **Compress vs Extract** | Compress = pack/shrink; Extract = unpack/restore | zip then unzip |

**Why is ZIP useful?**
- Send many files as **1 file**.
- Keeps folder structure tidy.
- Often reduces size (depends on file type).
- Easier to verify: one package, one submission.

**Other formats (brief):** besides ZIP there are RAR, 7z, tar.gz. For school assignments, **ZIP** is safest because almost all OSes support it natively.

![Diagram of compress, send, extract, and check ZIP process](/images/artikel/mengompres-dan-mengekstrak-zip-mengirim-banyak-tugas-kelas-x/diagram-proses-zip-ekstrak.svg)

*Image: original diagram by Catatan AI dan Informatika Nate.*

## Steps

### Step 1 — Prepare an assignment folder

**Do:**
1. Create a folder `Tugas-Informatika/`.
2. Put 3 sample files inside (can be .docx/.pdf/.txt/.jpg).
3. Make sure file names are clear (use a tidy naming pattern).

Example contents:
- `2026-12-27_Informatika_Laporan-Jaringan_v1.docx`
- `2026-12-27_Informatika_Latihan-Data_v1.xlsx`
- `README.txt`

**Expected result:** One folder containing several assignment files.

### Step 2 — Compress the folder into ZIP

**Do (choose your OS):**
- **Windows (File Explorer):** right-click `Tugas-Informatika` folder → *Compress to ZIP file* / *Send to > Compressed (zipped) folder*.
- **macOS (Finder):** right-click folder → *Compress "Tugas-Informatika"*.
- **Linux (file manager):** right-click folder → *Compress...* → choose `.zip` format.
- **Linux (terminal, optional):**

```bash
zip -r Tugas-Informatika.zip Tugas-Informatika/
```

**Expected result:** `Tugas-Informatika.zip` appears.

### Step 3 — Send/move the ZIP and check

**Do:**
1. Check ZIP file size (right-click → Properties/Get Info).
2. Simulate "sending": upload to Google Drive / attach to email / move to flash drive / copy to another folder.
3. Use a clear ZIP name, e.g. `2026-12-27_Informatika_Tugas-Pekan4.zip`.

**Expected result:** One ZIP file ready to send (not 10 separate files).

### Step 4 — Extract the ZIP

**Do:**
- **Windows:** right-click ZIP → *Extract All...* → choose location → Extract.
- **macOS:** double-click ZIP file.
- **Linux (file manager):** right-click ZIP → *Extract Here* / *Extract to...*.
- **Linux (terminal, optional):**

```bash
unzip Tugas-Informatika.zip -d tujuan/
```

**Expected result:** `Tugas-Informatika/` folder reappears at destination.

### Step 5 — Verify extracted contents

**Do:**
1. Compare file count: before compress vs after extract.
2. Open 1–2 files to make sure they're not corrupted.
3. Check folder structure is not duplicated (e.g., `Tugas-Informatika/Tugas-Informatika/...`).

**Expected result:** ZIP contents are intact, complete, and openable.

![Screenshot example of zip and extract process](/images/artikel/mengompres-dan-mengekstrak-zip-mengirim-banyak-tugas-kelas-x/screenshot-zip-ekstrak.png)

*Image: screenshot of a compress-and-extract process example (author-created capture, taken 2026-12-27). File manager/terminal appearance may vary by device.*

## Verification

- [ ] `.zip` file was created successfully.
- [ ] ZIP contains the correct folder/files.
- [ ] Extracted result has the same number of files.
- [ ] Extracted files can be opened.
- [ ] No duplicated nested folder after extraction.

## Troubleshooting / common mistakes

- **Symptom:** Recipient says files are missing. → **Cause:** not all files were in folder before zipping. → **Fix:** check folder contents, then zip again.
- **Symptom:** Nested duplicate folder after extract. → **Cause:** extraction method/archive structure. → **Fix:** use "Extract to..." into a clear destination folder.
- **Symptom:** ZIP can't be opened. → **Cause:** incomplete/corrupted download. → **Fix:** re-download, check file size.
- **Symptom:** ZIP size almost same. → **Cause:** files already compressed (e.g., JPG/MP4). → **Fix:** normal; ZIP is still useful for bundling.
- **Symptom:** Can't extract (password). → **Cause:** encrypted ZIP. → **Fix:** ask sender for password; use a safe password.

## Extension challenge

1. Create a ZIP containing per-subject folders (tidy structure).
2. Compare original folder size vs ZIP and note the difference.
3. Try extracting on a different device/OS to confirm compatibility.
4. Make a class ZIP naming rule: `YYYY-MM-DD_Subject_AssignmentName_StudentName.zip`.

## Learning videos

[How to Zip and Unzip Files in Windows 11 (Tech Tips with Brian Sensei)](https://www.youtube.com/watch?v=a_7oAFR7jOY)

[EASY! How to Zip Files and Folders in Less Than 1 Minute (Mac & Windows PCs) (Lifey Guy)](https://www.youtube.com/watch?v=wUp8RgMj5KQ)

> Access note: videos are embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-27. Titles/providers/availability may change. Videos are in English as practice supplements.

## Summary

- **ZIP** is an archive/compression format to bundle many files into one package.
- ZIP compression is generally **lossless**, so contents can be restored intact when extracted.
- Safe practice: compress → send → extract → **verify contents**.
- A clear ZIP name helps teachers/friends find the assignment quickly.

---
title: "Deploying a Website to the Cloud: From Local Files to a Public Link (Grade 12)"
date: 2026-12-29
publishedAt: "2026-12-29T09:00:00Z"
description: "A complete, easy Grade 12 guide to deploying a static website to the cloud with GitHub Pages: from local files, upload, enabling Pages, to sharing a public link."
kelas: "XII"
elemen: "TIK"
topik: ["web", "hosting", "github-pages", "deploy"]
tags: ["informatika-sma", "kelas-xii", "tik", "web", "hosting", "github-pages", "deploy"]
lang: en
seri:
  id: web-dari-nol
  judul: "Web from Scratch"
  bagian: 5
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics Phase F; web product publishing/deployment practice aligns with the TIK element (using tools/technology to create and publish digital products). Verify the latest applicable CP document version; accessed 2026-12-29."
  - nama: "GitHub Docs - Quickstart for GitHub Pages"
    url: "https://docs.github.com/en/pages/quickstart"
    catatan: "official quickstart guide for creating a GitHub Pages site; accessed 2026-12-29."
  - nama: "GitHub Docs - Creating a GitHub Pages site"
    url: "https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site"
    catatan: "official guide to creating/enabling a GitHub Pages site from a repository; accessed 2026-12-29."
  - nama: "MDN Web Docs - What is a web server?"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Howto/Web_mechanics/What_is_a_web_server"
    catatan: "concept explanation of web servers/hosting (why files need to be served to be accessed on the web); accessed 2026-12-29."
image: "/images/artikel/deploy-website-statis-cloud-github-pages-kelas-xii/cover.svg"
draft: false
---

You can already build a website on your own laptop: there is `index.html`, `style.css`, and some images. But when you send those files to a friend, what they get is just raw files — not necessarily easy to open, let alone nicely displayed. For a website to be opened by anyone on a phone or laptop, you need to **deploy** (publish/serve) it to the internet.

The good news: for a static website (HTML, CSS, images), you can do it **for free**. In this article, we will practice step by step using **GitHub Pages** until your website has a public link you can share. This is the final step of the [Web from Scratch path in Start Here](/en/mulai/); if you don't have a web page yet, start from [One-Page Digital Portfolio Website](/en/artikel/2026/12/portofolio-digital-satu-halaman-web-kelas-xii/).

![Diagram of static website deployment flow from local files to GitHub, GitHub Pages cloud, then a public URL](/images/artikel/deploy-website-statis-cloud-github-pages-kelas-xii/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning goals

After completing this practice, you will be able to:

- Explain the difference between local website files and a website deployed to the cloud.
- Prepare a static website folder that is ready to upload.
- Upload a static website to GitHub and enable GitHub Pages.
- Share a public link and test whether the website can be opened on another device.

## Prerequisites

- You already have a simple static website (at least `index.html`). You can use a previous portfolio/assignment project.
- You can use a browser and do basic file/folder management.
- You have an active email to create a GitHub account (if you don't have one yet).

## Tools & materials

- A laptop/PC with a browser (Chrome/Firefox/Edge).
- Internet connection.
- A static website project folder, for example:

```text
my-website/
├── index.html
├── style.css
└── img/
    └── photo.jpg
```

- A GitHub account (free). If you don't have one, we will create it in the practice steps.

## Estimated time & difficulty

- Estimated time: 30–60 minutes.
- Level: beginner (Grade 12). No terminal/command line needed.

## Quick concept

### What is deploy?

**Deploy** means putting/publishing a website on a server (a computer that is always online) so it can be accessed through the internet. After deployment, your website has a **URL** (link) like:

```text
https://username.github.io/my-website/
```

### Local vs cloud

| Aspect | Local files | Deployed (cloud) |
|---|---|---|
| File location | On your laptop | On a server/hosting |
| How to open | Double-click `index.html` on your own computer | Open the URL in a browser |
| Can others open it? | No (unless you send the files) | Yes, anyone with the link |
| Needs internet? | No | Yes (to access it) |

### Why GitHub Pages?

**GitHub Pages** is a free static hosting service from GitHub. It fits HTML/CSS/JS/image websites because:

- it is free for static sites,
- it is easy to enable from a repository,
- it gives a public URL you can share,
- it is connected to file storage (the repository) so updates are easy.

> **Important note:** a *public* GitHub Pages repository means your website files can be seen by others. Do not upload passwords, tokens, personal data, or secret documents.

![A person working on web code on a laptop](/images/artikel/deploy-website-statis-cloud-github-pages-kelas-xii/foto-coding-laptop-wikimedia.jpg)
*Photo: Matthew (WMF), "Coding Shots Annual Plan high res-5" (Wikimedia Commons, 2011) · https://commons.wikimedia.org/wiki/File:Coding_Shots_Annual_Plan_high_res-5.jpg · CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0) · accessed 2026-12-29. Edited: resized to 1280px width.*

## Steps

### Step 1 — Prepare and test the website locally

Before uploading, make sure your website works normally on your own computer.

**Do this:**
1. Prepare one project folder, for example `my-website`.
2. Make sure the main file is named **`index.html`** (lowercase, exact name).
3. Make sure CSS/images use correct paths (example: `style.css`, `img/photo.jpg`).
4. Double-click `index.html` to open it in a browser.

Minimal structure:

```text
my-website/
├── index.html
├── style.css
└── img/
    └── photo.jpg
```

**Expected result:** the page displays normally in a local browser. Images and CSS load.

> **Why must it be `index.html`?** Many web servers (including GitHub Pages) automatically look for `index.html` as a folder's main page.

### Step 2 — Sign in to GitHub

**Do this:**
1. Open [https://github.com](https://github.com).
2. If you don't have an account, click **Sign up** and create one (use an email you can access).
3. If you already have an account, click **Sign in**.

**Expected result:** you can access the GitHub dashboard.

> **Username tip:** choose a clean/professional username, because it may appear in your website URL.

### Step 3 — Create a new repository

A repository is a "project folder" on GitHub.

**Do this:**
1. In the top-right corner, click the **+** button and choose **New repository**.
2. Fill in the **Repository name**, for example `my-website`.
3. Choose **Public** (so it can be used with GitHub Pages under common settings).
4. (Optional) check **Add a README file**.
5. Click **Create repository**.

**Expected result:** a new repository is created and you see its page.

### Step 4 — Upload the website files

We will use the easiest way: upload through the browser (no terminal).

**Do this:**
1. On the repository page, click **Add file** → **Upload files**.
2. Drag all your website folder contents: `index.html`, `style.css`, and the `img/` folder (if any).
3. Make sure `index.html` is at the repository **root** (not inside a double folder).
4. Write a short "Commit changes" message, for example `upload static website`.
5. Click **Commit changes**.

**Expected result:** your website files appear on the repository's main page.

> **Quick check:** you should see `index.html` directly in the repository file list, not `my-website/index.html` inside a subfolder.

### Step 5 — Enable GitHub Pages

Now turn on the hosting.

**Do this:**
1. In the repository, click the **Settings** tab.
2. In the left menu, find and click **Pages**.
3. In the **Build and deployment** section:
   - **Source**: choose *Deploy from a branch*.
   - **Branch**: choose `main` and the **/ (root)** folder.
4. Click **Save**.

**Expected result:** GitHub shows information that the site is being/will be deployed. The URL usually appears after the process finishes.

Note: GitHub's interface may change over time, but the core is the same: *Settings → Pages → choose `main` branch → root → Save*.

### Step 6 — Open the website URL

**Do this:**
1. Wait 1–3 minutes (sometimes longer).
2. Reload the **Settings → Pages** page.
3. Click the URL that appears, usually in this format:

```text
https://username.github.io/my-website/
```

(Replace `username` with your GitHub username, and `my-website` with your repository name.)

**Expected result:** your website opens in a browser through the internet, not from a local file.

### Step 7 — Share the link and test

Deployment is not done until you test it on another device.

**Do this:**
1. Copy the website URL.
2. Send the link to a friend/teacher via chat.
3. Try opening it on your phone (using internet/mobile data).
4. Check whether the layout, images, and links work.

**Expected result:** other people can open your website with just the link.

### Step 8 — Update the website (when you revise)

If you change files on your laptop, the online website does not change automatically. You need to upload the new version.

**Do this:**
1. Edit the file on your laptop (for example, fix text in `index.html`).
2. Test it locally first.
3. In the GitHub repository, open **Add file → Upload files**.
4. Upload the updated file (same file name to overwrite).
5. Click **Commit changes**.
6. Wait a moment, then refresh the website URL.

**Expected result:** the changes appear on the public website.

## Learning video

[#9 GITHUB PAGES / NGOBAR#12 : Web Hosting Gratis dengan GitHub Pages (WPU / Sandhika Galih)](https://www.youtube.com/watch?v=rgDDWhQe-ow)

*Access note: video checked 2026-12-29 (Indonesian language). The video is played via the `youtube-nocookie` privacy domain by the site; GitHub content/interface shown in the video may change over time.*

## Result verification

Use this checklist:

- [ ] `index.html` is at the repository root.
- [ ] The repository contains the needed CSS/images.
- [ ] GitHub Pages is enabled (Settings → Pages, `main` branch, root).
- [ ] The public URL opens.
- [ ] The website opens on another device (for example, a phone).
- [ ] Images and CSS display normally (not broken).
- [ ] No personal/secret data was uploaded.

If all are checked, the deployment is successful.

## Troubleshooting / common mistakes

- **Symptom:** 404 appears when opening the URL → **Cause:** Pages is not enabled, the file is not named `index.html`, or the file is inside a subfolder → **Fix:** check Settings → Pages, make sure branch/folder are correct, and make sure `index.html` is at the root.
- **Symptom:** The page shows but has no styling (plain) → **Cause:** wrong CSS path or file name mismatch (case difference) → **Fix:** check `<link rel="stylesheet" href="style.css">` and make sure the file name matches exactly.
- **Symptom:** Images do not appear → **Cause:** wrong image path / file not uploaded → **Fix:** make sure the image file exists in the repo and the path is correct, e.g. `img/photo.jpg`.
- **Symptom:** Already uploaded but the site hasn't changed → **Cause:** deployment not finished yet or browser cache → **Fix:** wait 1–3 minutes, then hard refresh (Ctrl+F5) or open in a private window.
- **Symptom:** The URL cannot be opened publicly → **Cause:** private repository/Pages settings not matching → **Fix:** check repo visibility and Pages settings; for school assignments, a public repo is usually easiest.

## Safety & publishing ethics

- Do not upload personal data (home address, private phone number, national ID, friends' data) to a public website.
- Do not upload passwords, API keys, or secret files.
- Use photos/images you own or that have a clear license.
- Write only the necessary identity (nickname/professional name as needed).

## Further challenges

1. Update the website: change one content section, upload again, and check the change online.
2. Use a repository named `username.github.io` to create your main account site (see GitHub Pages docs).
3. Connect your own domain later (optional, paid) if needed.
4. Try comparing with another static hosting service (for example Netlify/Cloudflare Pages) and note the step differences.

## Summary

- Local website files can only be opened on your own computer; a deployed website has a public URL.
- GitHub Pages is a free and easy way to serve a static website.
- The key practice: put `index.html` at the root, upload to a repository, enable Pages, then test and share the link.

---
title: "Your First HTML: Building a Personal Profile Page (Grade 11)"
date: 2026-12-28
publishedAt: "2026-12-28T07:00:00Z"
description: "Learn HTML from scratch by building a personal profile page. Practice: headings, paragraphs, images, links, and lists in a single .html file."
kelas: "XI"
elemen: "TIK"
topik: ["web", "html", "pemrograman-web"]
tags: ["informatika-sma", "kelas-xi", "tik", "html", "web", "profil-diri"]
seri:
  id: web-dari-nol
  judul: "Web from Scratch"
  bagian: 1
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the ICT element includes using technology/tools to create digital content. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "MDN Web Docs - Basic HTML syntax"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Basic_HTML_syntax"
    catatan: "basic reference for HTML syntax, elements/tags, and attributes; accessed 2026-12-28."
  - nama: "MDN Web Docs - HTML: Creating the content"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Creating_the_content"
    catatan: "practical guide to creating first HTML content (headings, paragraphs, images, links, lists); accessed 2026-12-28."
  - nama: "MDN Web Docs - HTML images"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/HTML_images"
    catatan: "reference for using the img tag and alt/src attributes; accessed 2026-12-28."
image: "/images/artikel/html-pertama-halaman-profil-diri-kelas-xi/cover.svg"
lang: en
draft: false
---

Almost every web page you open — from school portals to social media — is built from the same basic material: **HTML**. The good news is, you can build your first web page with just a text editor and a browser.

In this article, we'll create a **personal profile page** in a single `.html` file. The content is simple but complete: headings, paragraphs, an image, a link, and lists. This is Step 1 of the [Web from Scratch path in Start Here](/en/mulai/); next, continue to [First CSS: Styling a Profile Page](/en/artikel/2026/12/css-pertama-halaman-profil-kelas-xi/).

![Illustration of HTML profile page code and its result in a browser](/images/artikel/html-pertama-halaman-profil-diri-kelas-xi/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you should be able to:

- Explain the role of HTML as a markup language for web page structure.
- Recognize the basic HTML document structure (`<!DOCTYPE html>`, `html`, `head`, `body`).
- Use basic tags: headings, paragraphs, images, links, and lists.
- Create a single-file personal profile page and open it in a browser.

## Core concepts

### What is HTML?

**HTML** (*HyperText Markup Language*) is a markup language for structuring web page content. HTML is not a programming language — it doesn't calculate or create logic like Python; it "labels" content: this is a heading, this is a paragraph, this is an image, this is a link.

### Tags, elements, and attributes

- A **tag** is a marker inside angle brackets, such as `<p>` and `</p>`.
- An **element** usually consists of an opening tag, content, and a closing tag: `<p>Hello</p>`.
- An **attribute** provides extra information to a tag: `<img src="photo.jpg" alt="Profile photo">`.

Example:

```html
<a href="https://github.com/natedekaka">My GitHub</a>
```

- `a` = link tag
- `href` = attribute (destination address)
- `My GitHub` = the visible/clickable text

### Basic HTML document structure

Every good HTML file has a basic skeleton:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Page Title</title>
</head>
<body>
  <!-- page content goes here -->
</body>
</html>
```

Quick roles:
- `<!DOCTYPE html>`: tells the browser this is an HTML5 document.
- `<html>`: wraps the whole page.
- `<head>`: page information (not shown as main content).
- `<meta charset="UTF-8">`: so text (including non-English characters) displays correctly.
- `<title>`: title shown in the browser tab.
- `<body>`: the content visible on the page.

### Tags we'll use

| Tag | Function | Example |
|---|---|---|
| `<h1>` - `<h6>` | Headings (h1 is largest) | `<h1>My Profile</h1>` |
| `<p>` | Paragraph | `<p>I am a Grade 11 student.</p>` |
| `<img>` | Displays an image | `<img src="photo.jpg" alt="Profile photo">` |
| `<a>` | Link | `<a href="https://...">Visit</a>` |
| `<ul>` + `<li>` | Bulleted list | `<ul><li>Reading</li></ul>` |
| `<ol>` + `<li>` | Numbered list | `<ol><li>HTML</li></ol>` |

> Note: `<img>` has no closing tag. The `alt` attribute is important for accessibility (replacement text if the image fails to load).

## Prerequisites

- You can create, rename, and save files on your computer.
- No prior HTML experience needed.

## Tools & materials

- A text editor (Notepad/VS Code/etc.).
- A modern browser (Chrome/Firefox/Edge).

## Practice: create a personal profile page

### Step 1 — Prepare a folder and file

1. Create a new folder, for example `profile-html`.
2. Open a text editor (VS Code / Notepad / another editor).
3. Create a new file named `profile.html`.
4. (Optional) Prepare one photo named `profile-photo.jpg` in the same folder.

**Expected result:** a `profile.html` file ready to edit.

### Step 2 — Write the basic HTML structure

Type this skeleton:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Personal Profile - Your Name</title>
</head>
<body>

</body>
</html>
```

Save the file.

**Expected result:** the file has a valid HTML structure.

### Step 3 — Add a heading and paragraph

Inside `<body>`, add:

```html
  <h1>Hello, I'm Your Name</h1>
  <p>I am a Grade 11 student learning Informatics. I'm interested in web technology and want to build my own website.</p>
```

**Expected result:** a big heading and one introduction paragraph.

### Step 4 — Add an image

Add an image tag:

```html
  <h2>Profile Photo</h2>
  <img src="profile-photo.jpg" alt="Your Name's profile photo" width="200">
```

If you don't have a photo yet, you can temporarily use an internet image (URL) or skip this step and add it later. Make sure the file name in `src` matches the image file name exactly.

**Expected result:** the image appears on the page (or a broken-image icon appears if the file is missing — a clue to fix `src`).

### Step 5 — Add a link

```html
  <h2>Find me</h2>
  <p>Visit my profile on <a href="https://github.com/" target="_blank">GitHub</a>.</p>
```

The `target="_blank"` attribute makes the link open in a new tab (optional).

**Expected result:** a clickable link text.

### Step 6 — Add lists

```html
  <h2>Hobbies and Interests</h2>
  <ul>
    <li>Reading</li>
    <li>Design</li>
    <li>Learning programming</li>
  </ul>

  <h2>Learning Goals</h2>
  <ol>
    <li>Understand HTML basics</li>
    <li>Learn CSS for styling</li>
    <li>Build a simple website</li>
  </ol>
```

**Expected result:** a bulleted list (hobbies) and a numbered list (goals).

### Step 7 — Save and open in browser

1. Save the file (`Ctrl+S`).
2. Open `profile.html` by double-clicking it, or right-click → Open with → browser.
3. See the result.

**Expected result:** the profile page appears in the browser with heading, paragraph, image, link, and lists.

## Full example code

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Personal Profile - Nate</title>
</head>
<body>
  <h1>Hello, I'm Nate</h1>
  <p>I am a Grade 11 student learning Informatics. I'm interested in web technology and want to build my own website.</p>

  <h2>Profile Photo</h2>
  <img src="profile-photo.jpg" alt="Nate's profile photo" width="200">

  <h2>Find me</h2>
  <p>Visit my profile on <a href="https://github.com/natedekaka" target="_blank">GitHub</a>.</p>

  <h2>Hobbies and Interests</h2>
  <ul>
    <li>Reading</li>
    <li>Design</li>
    <li>Learning programming</li>
  </ul>

  <h2>Learning Goals</h2>
  <ol>
    <li>Understand HTML basics</li>
    <li>Learn CSS for styling</li>
    <li>Build a simple website</li>
  </ol>
</body>
</html>
```

> Feel free to replace the name, hobbies, links, and content with your own profile.

![A student coding a website on a laptop](/images/artikel/html-pertama-halaman-profil-diri-kelas-xi/foto-mahasiswa-coding-website.jpg)
*Photo: @matylda (hackNY, Flickr), via Wikimedia Commons · [Website Coding.jpg](https://commons.wikimedia.org/wiki/File:Website_Coding.jpg) · license: [CC BY-SA 2.0](https://creativecommons.org/licenses/by-sa/2.0/) · accessed 2026-12-28. (modified: resized to 1280px width).*

## Check your result

- [ ] The file is named `.html` and opens in a browser.
- [ ] The title appears in the browser tab (`<title>`) and on the page (`<h1>`).
- [ ] The paragraph appears as text.
- [ ] The image appears (or `alt` is understood if the image is missing).
- [ ] The link is clickable and opens the correct address.
- [ ] Lists appear as bullets/numbers.

## Common mistakes

- **Forgetting to close a tag.** For example `<p>` without `</p>` can mess up the layout.
- **Wrong image file name.** `photo.jpg` is different from `Photo.jpg` on some systems. Match exactly.
- **Missing attribute quotes.** Write `src="photo.jpg"`, not `src=photo.jpg` without quotes (even if it sometimes works, quotes are good practice).
- **File saved as `.txt`.** Make sure the extension is really `.html`.
- **No `alt` on image.** The image may still show, but accessibility is poor.

## Extension (optional)

- Add `<hr>` for a horizontal line and `<br>` for a line break (use as needed).
- Add simple CSS inside `<style>` in `<head>` for color/font.
- Learn semantic tags: `<header>`, `<main>`, `<section>`, `<footer>`.
- Deploy to GitHub Pages so it can be accessed online (next step).

## Learning video

[HTML Dasar : Pendahuluan HTML (1/13) - WPU (Web Programming UNPAS)](https://www.youtube.com/watch?v=NBZ9Ro6UKV8)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. This video is an introduction to WPU's HTML Dasar series (relevant as a foundation); it is not a substitute for the complete practice in this article.

## Quick practice

1. Change the page content to your own profile (name, hobbies, interests, goals).
2. Add one new `<h2>` heading "Favorite Subjects" and list its items.
3. Add a link to your social media or school website.
4. Add another image (e.g., school logo) with a clear `alt`.
5. Challenge: create a second file `contact.html` and link it from `profile.html`.

## Summary

- **HTML** is a markup language for structuring web page content.
- Basic HTML structure: `<!DOCTYPE html>`, `html`, `head`, `body`.
- With basic tags (`h1`, `p`, `img`, `a`, `ul/ol/li`) you can already build a complete personal profile page.
- A single `.html` file can be opened directly in a browser — this is the first step toward building for the web.

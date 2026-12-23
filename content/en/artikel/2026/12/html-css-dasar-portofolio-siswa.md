---
title: "HTML & CSS Basics for Building a Student Portfolio Website"
date: 2026-12-23
publishedAt: "2026-12-23T09:49:14Z"
description: "A complete tutorial for building a student portfolio website with HTML and CSS: page structure, step by step, a copy-paste template, a downloadable file, and responsive tips."
kelas: "Umum"
elemen: "TIK"
topik: ["web", "html", "css", "desain-web"]
tags: ["html", "css", "web", "portofolio", "informatika-sma"]
sumber:
  - nama: "MDN - HTML"
    url: "https://developer.mozilla.org/en-US/docs/Web/HTML"
    catatan: "official reference; accessed 2026-12-23"
  - nama: "MDN - CSS"
    url: "https://developer.mozilla.org/en-US/docs/Web/CSS"
    catatan: "official reference; accessed 2026-12-23"
  - nama: "web.dev - Learn CSS"
    url: "https://web.dev/learn/css"
    catatan: "CSS course; accessed 2026-12-23"
  - nama: "GitHub Docs - GitHub Pages"
    url: "https://docs.github.com/en/pages"
    catatan: "static hosting documentation; accessed 2026-12-23"
  - nama: "W3C - How to Meet WCAG 2.2"
    url: "https://www.w3.org/WAI/WCAG22/quickref/"
    catatan: "accessibility guidance; accessed 2026-12-23"
image: "/images/artikel/html-css-dasar-portofolio-siswa/cover.svg"
draft: false
lang: en
---

A student portfolio is most useful when it is not just an assignment but a place to keep evidence of learning: projects you have made, skills you are practicing, and a way for people to reach you.

The good news: you do not need a framework or a paid account. One HTML file and one CSS file are enough to make a tidy, responsive page that you can publish for free.

This article guides you from zero:

- understanding HTML and CSS roles,
- planning the portfolio page structure,
- writing the code step by step,
- testing on phone and desktop,
- and using a **complete copy-paste template** (also available as a download).

No prior experience needed. If you can type and save a file, you can follow this tutorial.

![Illustration: a browser window showing a portfolio page with a hero, avatar, and three project cards](/images/artikel/html-css-dasar-portofolio-siswa/cover.svg)

## Learning goals

After this practice, you should be able to:

- Explain the difference between HTML (structure) and CSS (presentation).
- Write a semantic HTML page with headings, links, images, and lists.
- Use CSS for color, typography, spacing, borders, and layout.
- Build a two-column layout that becomes one column on a phone.
- Explain the role of `box-sizing`, Flexbox, Grid, and a simple media query.
- Test the page in a browser and fix common mistakes.
- Publish a static page (optional) with GitHub Pages.

## Core concepts

### 1. HTML is structure, CSS is presentation

Think of a house:

- **HTML** is the frame and the rooms: walls, doors, windows, room labels.
- **CSS** is the paint, furniture, lighting, and arrangement.

HTML gives **meaning** to content: this is a heading, this is a paragraph, this is a link, this is an image. CSS controls **how** it is displayed: size, color, spacing, position.

```html
<h1>Hello, I'm Nadia.</h1>
<p>This is a paragraph about me.</p>
<a href="mailto:nadia@example.com">Contact me</a>
```

```css
h1 { color: #0f766e; }
p  { line-height: 1.7; }
a  { text-decoration: underline; }
```

The browser reads the HTML, then applies matching CSS.

![Comparison of HTML and CSS code for a project card, with the rendered result below](/images/artikel/html-css-dasar-portofolio-siswa/html-css.svg)

### 2. The portfolio page structure

For a first version, you only need one page with six parts:

1. **Header + nav**: your name and links to page sections.
2. **Hero**: who you are, one sentence, and action buttons.
3. **About**: short background and skills.
4. **Projects**: 3 cards with a title, description, and link.
5. **Contact**: email or social media.
6. **Footer**: copyright and year.

![Portfolio page wireframe: header and nav, hero, about, projects, contact, footer, with each section's purpose](/images/artikel/html-css-dasar-portofolio-siswa/struktur-halaman.svg)

### 3. HTML terms you need

| Term | Meaning | Example |
|---|---|---|
| **Element** | One content block | `<p>Hello</p>` |
| **Tag** | Opening/closing marker | `<h1>` and `</h1>` |
| **Attribute** | Extra info on a tag | `href`, `src`, `alt`, `class` |
| **Nesting** | An element inside another | `<div><p>…</p></div>` |
| **Semantic** | Tags that explain meaning | `<header>`, `<nav>`, `<main>`, `<section>`, `<footer>` |

Use semantic tags when they exist, instead of putting everything in `<div>`. Semantic tags help screen readers and make code easier to understand.

```html
<header>...</header>
<main>
  <section>...</section>
</main>
<footer>...</footer>
```

### 4. CSS terms you need

```css
.card { padding: 24px; color: #0f172a; }
```

- `.card` is the **selector** (it picks elements with `class="card"`).
- `padding` is the **property**.
- `24px` is the **value**.
- Each property-value pair ends with a semicolon.

| Selector | Selects |
|---|---|
| `h1` | All `<h1>` elements |
| `.card` | All elements with `class="card"` |
| `#proyek` | The element with `id="proyek"` |
| `.card a` | All `<a>` inside `.card` |

Use **classes** for repeated styles and **ids** for section markers or in-page links. Do not use an id to style many elements.

![CSS box model diagram: content in the middle, then padding, border, and margin, with example code](/images/artikel/html-css-dasar-portofolio-siswa/box-model.svg)

### 5. Folder structure

```text
my-portfolio/
├── index.html
├── style.css
└── assets/
    └── profile.svg
```

The name `index.html` matters: browsers and hosting treat it as the main page.

### 6. Simple design principles

- **One page, one purpose**: show who you are and what work can be seen.
- **Hierarchy**: big headings, medium subheadings, small body text.
- **Contrast**: dark text on a light background (or the reverse) must be easy to read.
- **Space**: leave room between sections; do not pile everything together.
- **Consistency**: one font and 2–3 main colors.
- **Mobile-first**: many visitors will open it on a phone.

## Preparation

Before writing code:

- Editor: VS Code (free) or any editor.
- Browser: the latest Chrome, Edge, Firefox, or Safari.
- Work folder: `my-portfolio/` with `index.html`, `style.css`, and an `assets/` folder.
- Profile photo: one you have the rights to use.

Open the folder in your editor and follow the steps.

## Step-by-step tutorial

### Step 1: HTML skeleton

Create `index.html`:

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nadia Putri - Portofolio Siswa</title>
  <meta name="description" content="Portofolio siswa Nadia Putri: proyek web, data, dan desain.">
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <!-- page content will go here -->
</body>
</html>
```

A quick explanation:

- `lang="id"` tells the page language.
- `charset="UTF-8"` makes letters and symbols display correctly.
- `viewport` is the key to phone display.
- `title` appears in the browser tab and search results.
- `link rel="stylesheet"` connects the CSS file.

Save it and open `index.html` in a browser. The page is still empty, and that is normal.

### Step 2: Header and navigation

Add this inside `<body>`:

```html
<header class="site-header">
  <a class="logo" href="#beranda">Nadia<span>.</span></a>
  <nav aria-label="Navigasi utama">
    <a href="#tentang">Tentang</a>
    <a href="#proyek">Proyek</a>
    <a href="#kontak">Kontak</a>
  </nav>
</header>
```

`#tentang` is an in-page link to the element with `id="tentang"`. The `aria-label` names the navigation for screen readers.

### Step 3: Hero

```html
<main>
  <section class="hero" id="beranda">
    <div>
      <p class="eyebrow">Siswa SMA · Kelas XI</p>
      <h1>Halo, saya <span>Nadia Putri</span>.</h1>
      <p class="lead">Saya suka membuat website, mengolah data, dan menjelaskan hal rumit dengan cara yang sederhana.</p>
      <div class="actions">
        <a class="button primary" href="#proyek">Lihat proyek</a>
        <a class="button secondary" href="#kontak">Hubungi saya</a>
      </div>
    </div>
    <img class="avatar" src="assets/foto-profil.svg" alt="Ilustrasi avatar sederhana berwarna teal" width="220" height="220">
  </section>
</main>
```

Notice:

- `<main>` marks the main content.
- There is only one `<h1>` per page.
- `<img>` must have meaningful `alt`. `width` and `height` help prevent the page from "jumping" while the image loads.

### Step 4: About section

Add this after the hero, still inside `<main>`:

```html
<section class="section" id="tentang">
  <p class="eyebrow">Tentang</p>
  <h2>Belajar dengan membuat.</h2>
  <p>Saya siswa kelas XI yang tertarik pada pengembangan web dan AI. Saya suka mengubah ide menjadi halaman yang bisa dipakai orang lain.</p>
  <ul class="skills">
    <li>HTML &amp; CSS</li>
    <li>Python</li>
    <li>Desain visual</li>
  </ul>
</section>
```

In HTML, an `&` is written `&amp;`.

### Step 5: Project cards

```html
<section class="section" id="proyek">
  <p class="eyebrow">Proyek</p>
  <h2>Beberapa hal yang saya buat.</h2>
  <div class="projects">
    <article class="card">
      <h3>Pemilah Sampah AI</h3>
      <p>Model klasifikasi gambar untuk membedakan sampah organik dan anorganik.</p>
      <p class="tag">Teachable Machine · HTML</p>
      <a href="#" aria-label="Lihat proyek Pemilah Sampah AI">Lihat proyek →</a>
    </article>
    <!-- repeat <article class="card"> for the second and third projects -->
  </div>
</section>
```

`<article>` fits a self-contained content unit such as one project card.

### Step 6: Contact and footer

```html
<section class="contact" id="kontak">
  <h2>Mari berteman.</h2>
  <p>Terbuka untuk diskusi tentang web, AI, atau belajar bersama.</p>
  <a class="button light" href="mailto:nadia@contoh.com">nadia@contoh.com</a>
</section>

<footer class="site-footer">
  <p>© 2026 Nadia Putri. Dibuat dengan HTML &amp; CSS.</p>
</footer>
```

Close with `</body>` and `</html>`.

### Step 7: CSS basics and color variables

Create `style.css`:

```css
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --accent: #0f766e;
  --accent-soft: #ccfbf1;
  --border: #e2e8f0;
  --radius: 16px;
  --max: 1000px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.7;
  color: var(--text);
  background: var(--bg);
}

img {
  display: block;
  max-width: 100%;
}

a {
  color: var(--accent);
}
```

Variables in `:root` make colors easy to change in one place. Try changing `--accent` to `#0284c7` and see the result.

### Step 8: Header and hero with Flexbox/Grid

```css
.site-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  max-width: var(--max);
  margin: 0 auto;
  padding: 1rem 1.25rem;
}

.hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 2rem;
  align-items: center;
  max-width: var(--max);
  margin: 0 auto;
  padding: 3rem 1.25rem 4rem;
}

h1 {
  margin: 0 0 1rem;
  font-size: clamp(2rem, 5vw, 3.25rem);
  line-height: 1.15;
}

.avatar {
  justify-self: center;
  width: min(220px, 60vw);
  border-radius: 50%;
  background: var(--accent-soft);
}
```

- `display: flex` arranges the header in one row.
- `display: grid` with two columns splits the hero: wider text, narrower avatar.
- `clamp()` makes the heading size adapt to screen width.
- `margin: 0 auto` centers a container with `max-width`.

### Step 9: Project cards with Grid

```css
.projects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

.card h3,
.card p {
  margin: 0;
}

.card a {
  margin-top: auto;
  font-weight: 700;
  text-decoration: none;
}
```

`repeat(auto-fit, minmax(240px, 1fr))` is a powerful responsive pattern: cards are at least 240px, fill available space, and wrap on their own on narrow screens.

### Step 10: Media query for phones

```css
@media (max-width: 700px) {
  .hero {
    grid-template-columns: 1fr;
    padding-top: 2rem;
  }

  .avatar {
    grid-row: 1;
  }

  nav {
    gap: 0.75rem;
    font-size: 0.85rem;
  }

  .contact {
    margin-top: 2rem;
    border-radius: 0;
  }
}
```

A media query means: *if the screen is at most 700px wide, apply these rules.* The hero changes from two columns to one, and the avatar moves to the top so it is seen first.

### Step 11: Test in the browser

1. Save both files.
2. Open `index.html` in the browser and refresh.
3. Right-click → **Inspect** (or press `F12`).
4. Turn on the **device toolbar** (phone icon) and try 390px (phone) and 768px (tablet).
5. Check:
   - no horizontal scroll,
   - no clipped text,
   - buttons are easy to tap,
   - images appear and their `alt` makes sense,
   - nav links jump to the right sections.

### Step 12 (optional): Publish with GitHub Pages

1. Create a new repository on GitHub, for example `student-portfolio`.
2. Upload `index.html`, `style.css`, and the `assets/` folder.
3. Open **Settings → Pages**.
4. Choose **Deploy from a branch**, branch `main`, folder `/ (root)`.
5. Save and wait a moment.
6. The address will look like `https://username.github.io/student-portfolio/`.

The GitHub Pages documentation has a quickstart if you want more detail.

## Full copy-paste template

Save the code below as two separate files: `index.html` and `style.css`.

> The template's visible text is in Indonesian. Replace it with your own language and content; the structure and CSS stay the same.

### index.html

```html
<!DOCTYPE html>
<html lang="id">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Nadia Putri - Portofolio Siswa</title>
  <meta name="description" content="Portofolio siswa Nadia Putri: proyek web, data, dan desain.">
  <link rel="stylesheet" href="style.css">
</head>
<body>

  <header class="site-header">
    <a class="logo" href="#beranda">Nadia<span>.</span></a>
    <nav aria-label="Navigasi utama">
      <a href="#tentang">Tentang</a>
      <a href="#proyek">Proyek</a>
      <a href="#kontak">Kontak</a>
    </nav>
  </header>

  <main>
    <section class="hero" id="beranda">
      <div>
        <p class="eyebrow">Siswa SMA · Kelas XI</p>
        <h1>Halo, saya <span>Nadia Putri</span>.</h1>
        <p class="lead">Saya suka membuat website, mengolah data, dan menjelaskan hal rumit dengan cara yang sederhana.</p>
        <div class="actions">
          <a class="button primary" href="#proyek">Lihat proyek</a>
          <a class="button secondary" href="#kontak">Hubungi saya</a>
        </div>
      </div>
      <img class="avatar" src="assets/foto-profil.svg" alt="Ilustrasi avatar sederhana berwarna teal" width="220" height="220">
    </section>

    <section class="section" id="tentang">
      <p class="eyebrow">Tentang</p>
      <h2>Belajar dengan membuat.</h2>
      <p>Saya siswa kelas XI yang tertarik pada pengembangan web dan AI. Saya suka mengubah ide menjadi halaman yang bisa dipakai orang lain, dan saya sedang belajar menulis kode yang rapi serta mudah dibaca.</p>
      <ul class="skills">
        <li>HTML &amp; CSS</li>
        <li>Python</li>
        <li>Desain visual</li>
      </ul>
    </section>

    <section class="section" id="proyek">
      <p class="eyebrow">Proyek</p>
      <h2>Beberapa hal yang saya buat.</h2>
      <div class="projects">

        <article class="card">
          <h3>Pemilah Sampah AI</h3>
          <p>Model klasifikasi gambar untuk membedakan sampah organik dan anorganik.</p>
          <p class="tag">Teachable Machine · HTML</p>
          <a href="#" aria-label="Lihat proyek Pemilah Sampah AI">Lihat proyek →</a>
        </article>

        <article class="card">
          <h3>Jadwal Kelas Digital</h3>
          <p>Halaman jadwal pelajaran yang bisa dicari dan diakses dari HP.</p>
          <p class="tag">HTML · CSS · Responsif</p>
          <a href="#" aria-label="Lihat proyek Jadwal Kelas Digital">Lihat proyek →</a>
        </article>

        <article class="card">
          <h3>Poster Literasi Digital</h3>
          <p>Infografis tentang cara memeriksa berita sebelum membagikannya.</p>
          <p class="tag">Desain · Riset</p>
          <a href="#" aria-label="Lihat proyek Poster Literasi Digital">Lihat proyek →</a>
        </article>

      </div>
    </section>

    <section class="contact" id="kontak">
      <h2>Mari berteman.</h2>
      <p>Terbuka untuk diskusi tentang web, AI, atau belajar bersama.</p>
      <a class="button light" href="mailto:nadia@contoh.com">nadia@contoh.com</a>
    </section>
  </main>

  <footer class="site-footer">
    <p>© 2026 Nadia Putri. Dibuat dengan HTML &amp; CSS.</p>
  </footer>

</body>
</html>
```

### style.css

```css
:root {
  --bg: #f8fafc;
  --surface: #ffffff;
  --text: #0f172a;
  --muted: #475569;
  --accent: #0f766e;
  --accent-dark: #115e59;
  --accent-soft: #ccfbf1;
  --border: #e2e8f0;
  --radius: 16px;
  --max: 1000px;
}

* {
  box-sizing: border-box;
}

body {
  margin: 0;
  font-family: system-ui, -apple-system, "Segoe UI", sans-serif;
  line-height: 1.7;
  color: var(--text);
  background: var(--bg);
}

img {
  display: block;
  max-width: 100%;
}

a {
  color: var(--accent);
}

:focus-visible {
  outline: 3px solid #0ea5a4;
  outline-offset: 3px;
}

.site-header {
  display: flex;
  flex-wrap: wrap;
  justify-content: space-between;
  align-items: center;
  gap: 1rem;
  max-width: var(--max);
  margin: 0 auto;
  padding: 1rem 1.25rem;
}

.logo {
  font-size: 1.25rem;
  font-weight: 800;
  text-decoration: none;
  color: var(--text);
}

.logo span {
  color: var(--accent);
}

nav {
  display: flex;
  gap: 1rem;
  font-size: 0.95rem;
}

nav a {
  color: var(--muted);
  text-decoration: none;
}

nav a:hover {
  color: var(--accent);
}

.hero {
  display: grid;
  grid-template-columns: 1.4fr 1fr;
  gap: 2rem;
  align-items: center;
  max-width: var(--max);
  margin: 0 auto;
  padding: 3rem 1.25rem 4rem;
}

.eyebrow {
  margin: 0 0 0.5rem;
  font-size: 0.75rem;
  font-weight: 700;
  letter-spacing: 0.12em;
  text-transform: uppercase;
  color: var(--accent);
}

h1 {
  margin: 0 0 1rem;
  font-size: clamp(2rem, 5vw, 3.25rem);
  line-height: 1.15;
}

h1 span {
  color: var(--accent);
}

.lead {
  max-width: 42ch;
  font-size: 1.1rem;
  color: var(--muted);
}

.actions {
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem;
  margin-top: 1.5rem;
}

.button {
  display: inline-block;
  padding: 0.7rem 1.2rem;
  border-radius: 999px;
  font-weight: 700;
  text-decoration: none;
}

.primary {
  background: var(--accent);
  color: #ffffff;
}

.primary:hover {
  background: var(--accent-dark);
}

.secondary {
  border: 2px solid var(--accent);
  color: var(--accent);
}

.avatar {
  justify-self: center;
  width: min(220px, 60vw);
  border-radius: 50%;
  background: var(--accent-soft);
}

.section {
  max-width: var(--max);
  margin: 0 auto;
  padding: 2.5rem 1.25rem;
}

.section h2 {
  margin: 0 0 0.75rem;
  font-size: clamp(1.5rem, 3vw, 2rem);
}

.section p {
  max-width: 65ch;
  color: var(--muted);
}

.skills {
  display: flex;
  flex-wrap: wrap;
  gap: 0.5rem;
  margin-top: 1rem;
  padding: 0;
  list-style: none;
}

.skills li {
  padding: 0.35rem 0.8rem;
  border-radius: 999px;
  background: var(--accent-soft);
  color: var(--accent-dark);
  font-size: 0.85rem;
  font-weight: 600;
}

.projects {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(240px, 1fr));
  gap: 1rem;
  margin-top: 1.5rem;
}

.card {
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
  padding: 1.25rem;
  border: 1px solid var(--border);
  border-radius: var(--radius);
  background: var(--surface);
}

.card h3,
.card p {
  margin: 0;
}

.card p {
  font-size: 0.95rem;
}

.card a {
  margin-top: auto;
  font-weight: 700;
  text-decoration: none;
}

.card a:hover {
  text-decoration: underline;
}

.tag {
  font-size: 0.75rem;
  letter-spacing: 0.06em;
  text-transform: uppercase;
  color: #64748b;
}

.contact {
  max-width: var(--max);
  margin: 3rem auto 0;
  padding: 2.5rem 1.25rem;
  border-radius: var(--radius);
  background: var(--accent);
  color: #ffffff;
}

.contact h2 {
  margin: 0 0 0.5rem;
}

.contact p {
  margin: 0 0 1.25rem;
  color: #ccfbf1;
}

.button.light {
  background: #ffffff;
  color: var(--accent);
}

.site-footer {
  max-width: var(--max);
  margin: 0 auto;
  padding: 2rem 1.25rem;
  color: var(--muted);
  font-size: 0.9rem;
}

@media (max-width: 700px) {
  .hero {
    grid-template-columns: 1fr;
    padding-top: 2rem;
  }

  .avatar {
    grid-row: 1;
  }

  nav {
    gap: 0.75rem;
    font-size: 0.85rem;
  }

  .contact {
    margin-top: 2rem;
    border-radius: 0;
  }
}
```

## Result and download

This template has been tested on desktop and phone widths.

![Screenshot of the portfolio template on desktop: hero, about, three project cards, and contact](/images/artikel/html-css-dasar-portofolio-siswa/portofolio-desktop.webp)

*Screenshot: this article's template rendered in Chromium at 1200px. Taken 2026-12-23.*

![Screenshot of the portfolio template on phone: avatar on top, hero, about, and project cards](/images/artikel/html-css-dasar-portofolio-siswa/portofolio-mobile.webp)

*Screenshot: the same template rendered at 390px wide. Taken 2026-12-23.*

[Download the portfolio template (ZIP)](/files/portofolio-siswa/portofolio-siswa.zip)

ZIP contents: `index.html`, `style.css`, `assets/foto-profil.svg`, and a `README.md` with instructions.

## Customization: make it yours

Replace the following:

- [ ] Name, grade, and hero tagline.
- [ ] "About" paragraph and skills list.
- [ ] Three project cards: title, description, tag, and link.
- [ ] Email and social media in the contact section.
- [ ] Profile photo (and its `alt`).
- [ ] Colors in `:root`: `--accent`, `--accent-soft`, `--bg`.
- [ ] Page title in `<title>` and `description`.
- [ ] Footer: name and year.

Tip: change one thing, refresh, and look at the result. Finding mistakes is easier than changing ten things at once.

## Common mistakes

| Symptom | Common cause | Fix |
|---|---|---|
| CSS does not change | Wrong file name / not saved | Make sure `href="style.css"` and save the file |
| Image does not appear | Wrong path / file missing | Check `assets/foto-profil.svg` and letter case |
| Page is too wide on phone | Fixed-width element / large image | `max-width: 100%`, avoid large fixed widths |
| Hero does not become two columns | Typo in `grid-template-columns` | Check semicolons and property names |
| Cards are not aligned | Different heights | `display: flex; flex-direction: column` |
| Text is hard to read | Low contrast | Darken the text or lighten the background |
| Nav links do not jump | `id` mismatch | `href="#proyek"` must match `id="proyek"` |
| Strange font | Font not available | Use `system-ui` or an official web font |

## Accessibility checklist

- [ ] Every image has `alt` describing its content.
- [ ] Text contrast is sufficient (test with a contrast tool).
- [ ] Links have clear text, not just "click here".
- [ ] Keyboard focus is visible (`:focus-visible`).
- [ ] Headings are in order: `h1` → `h2` → `h3`.
- [ ] Navigation uses `<nav>` and works from the keyboard.
- [ ] No information is conveyed by color alone.
- [ ] Text can be enlarged without breaking the layout.

WCAG 2.2 is a more complete reference if you want to go further.

## Development ideas

After the first version:

1. **Separate project pages**: create `project-1.html` and link it from the card.
2. **Dark mode**: add a button that toggles a class on `<body>` with a little JavaScript.
3. **Image gallery**: add several project photos with `alt`.
4. **Contact form**: use a static form service or a `mailto` link.
5. **Smooth animation**: `transition` on hover, respecting `prefers-reduced-motion`.
6. **CV page**: add a PDF link.
7. **Your own domain**: once you are happy with the result.

To go deeper with HTML and CSS:

[Learn HTML & CSS – Full Course for Beginners](https://www.youtube.com/watch?v=a_iQb1lnAEQ)

*Video: freeCodeCamp.org via YouTube, 5:21:44. Accessed 2026-12-23.*

To see a portfolio built from scratch and deployed:

[Build and deploy a portfolio website](https://www.youtube.com/watch?v=_xkSvufmjEs)

*Video: freeCodeCamp.org via YouTube, 2:23:15. Accessed 2026-12-23.*

## Short practice

1. Change the color palette to ocean blue, then compare readability.
2. Add a fourth project card.
3. Make the hero one column at every screen size. What happens to the avatar?
4. Add a "Certificates" section with a list of 3 items.
5. Test your page on a real phone or device mode. Note one problem you find and how you fix it.

## Summary

- HTML gives structure and meaning; CSS controls presentation.
- Start with the page structure: header, hero, about, projects, contact, footer.
- Use semantic tags, meaningful `alt`, and ordered headings.
- CSS variables make colors and spacing easy to change.
- Flexbox suits rows; Grid suits cards and two-column layouts.
- Media queries make the layout adapt to screen size.
- Test on phone and desktop, then fix one problem at a time.
- A good portfolio grows from real projects, not just design.

## References

- MDN Web Docs. *HTML*. https://developer.mozilla.org/en-US/docs/Web/HTML (accessed 2026-12-23).
- MDN Web Docs. *CSS*. https://developer.mozilla.org/en-US/docs/Web/CSS (accessed 2026-12-23).
- web.dev. *Learn CSS*. https://web.dev/learn/css (accessed 2026-12-23).
- GitHub Docs. *GitHub Pages*. https://docs.github.com/en/pages (accessed 2026-12-23).
- W3C. *How to Meet WCAG 2.2*. https://www.w3.org/WAI/WCAG22/quickref/ (accessed 2026-12-23).

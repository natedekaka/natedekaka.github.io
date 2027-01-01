---
title: "Building a One-Page Website for an Extracurricular (Grade 11)"
date: 2026-12-28
publishedAt: "2026-12-28T09:00:00Z"
description: "A complete guide to building a one-page extracurricular website with HTML and CSS. Practice: sections, activity cards, schedule, contact, ready to open in a browser and share."
kelas: "XI"
elemen: "TIK"
topik: ["web", "html", "css"]
tags: ["informatika-sma", "kelas-xi", "tik", "html", "css", "web", "ekstrakurikuler"]
seri:
  id: web-dari-nol
  judul: "Web from Scratch"
  bagian: 3
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the ICT element includes using technology/tools to create digital content. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "MDN Web Docs - Structuring a page of content"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content/Structuring_a_page_of_content"
    catatan: "guide to structuring a web page with sections/semantic elements; accessed 2026-12-28."
  - nama: "MDN Web Docs - CSS: Styling the content"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Styling_the_content"
    catatan: "basic CSS styling guide; accessed 2026-12-28."
  - nama: "MDN Web Docs - Getting started with CSS"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started"
    catatan: "introduction to CSS syntax; accessed 2026-12-28."
image: "/images/artikel/website-satu-halaman-ekstrakurikuler-kelas-xi/cover.svg"
lang: en
draft: false
---

A school extracurricular has exciting activities, but the info is often scattered across group chats, printed posters, or word of mouth. What if there was one simple web page with all the important info: what the activities are, when they happen, and how to join?

In this article, you'll build a **one-page website** for an extracurricular using **HTML + CSS**. The result can be opened directly in a browser and shared with friends.

![Sketch of a one-page extracurricular website](/images/artikel/website-satu-halaman-ekstrakurikuler-kelas-xi/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you should be able to:

- Plan a clear content structure for a one-page website.
- Build page sections with HTML (header/hero, about, activities, schedule, contact, footer).
- Style the page with CSS so it looks clean and appealing.
- Open the website in a browser and prepare it for sharing.

## Core concepts

### What is a one-page website?

A **one-page website** is a site whose main content lives on a single page. Visitors simply scroll down to see important sections. It's a good fit for:
- an extracurricular/community profile,
- an event landing page,
- a simple portfolio.

### A good section structure

To make it easy to read, split the page into sections:

| Section | Content |
|---|---|
| **Hero/Header** | Extracurricular name, short call to action, button |
| **About** | Short explanation |
| **Activities** | List of activities/strengths |
| **Schedule** | Day, time, place |
| **Contact** | How to join / social media |
| **Footer** | Closing note/copyright |

### HTML + CSS: division of roles

- **HTML** builds structure and content.
- **CSS** controls appearance (colors, fonts, spacing, layout).

For this project, we use two files: `index.html` and `style.css` to keep things tidy.

## Practice: one-page extracurricular website

Example project: **School Coding Club**. You can replace the content with your own extracurricular (Scouts, Paskibra, science club, music club, etc.).

### Step 1 — Prepare the project folder

Create a folder:

```text
coding-club/
├── index.html
└── style.css
```

(Optional) add an `img/` folder if you want to use images.

**Expected result:** the file structure is ready.

### Step 2 — Build the HTML skeleton

Fill `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>School Coding Club</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="hero" id="home">
    <nav class="nav">
      <div class="logo">Coding Club</div>
      <ul class="menu">
        <li><a href="#about">About</a></li>
        <li><a href="#activities">Activities</a></li>
        <li><a href="#schedule">Schedule</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
    <div class="hero-text">
      <p class="label">SCHOOL EXTRACURRICULAR</p>
      <h1>Learn, build projects, and grow together.</h1>
      <p>Coding Club is where students learn web, programming, and digital project collaboration.</p>
      <a class="btn" href="#contact">Join Us</a>
    </div>
  </header>

  <main>
    <section id="about" class="section">
      <h2>About the Club</h2>
      <p>We are an extracurricular focused on digital literacy and making real work. You don't have to be an expert first — what matters is the willingness to learn.</p>
    </section>

    <section id="activities" class="section alt">
      <h2>Our Activities</h2>
      <div class="cards">
        <article class="card">
          <h3>Learn HTML & CSS</h3>
          <p>Build simple web pages from scratch.</p>
        </article>
        <article class="card">
          <h3>Mini Projects</h3>
          <p>Create small team works: profile web, digital poster, or a simple app.</p>
        </article>
        <article class="card">
          <h3>Share Your Work</h3>
          <p>Present project results and give each other feedback.</p>
        </article>
      </div>
    </section>

    <section id="schedule" class="section">
      <h2>Practice Schedule</h2>
      <table>
        <tr><th>Day</th><th>Time</th><th>Place</th></tr>
        <tr><td>Friday</td><td>15:00 – 17:00</td><td>Computer Lab</td></tr>
      </table>
    </section>

    <section id="contact" class="section alt">
      <h2>Contact & Registration</h2>
      <p>Want to join? Reach us:</p>
      <ul>
        <li>Instagram: <a href="https://instagram.com/" target="_blank">@codingclub</a></li>
        <li>Email: <a href="mailto:club@school.sch.id">club@school.sch.id</a></li>
      </ul>
    </section>
  </main>

  <footer class="footer">
    <p>© 2026 School Coding Club. Built with HTML & CSS.</p>
  </footer>
</body>
</html>
```

**Expected result:** the full content is visible, but not yet styled (no CSS yet).

### Step 3 — Add CSS

Fill `style.css`:

```css
* { box-sizing: border-box; }
body {
  margin: 0;
  font-family: Arial, sans-serif;
  color: #1f2a37;
  line-height: 1.6;
  background: #f6f8fb;
}
a { color: #2563eb; }

.nav {
  display: flex;
  justify-content: space-between;
  align-items: center;
  padding: 18px 24px;
  max-width: 1000px;
  margin: 0 auto;
}
.logo { font-weight: 700; font-size: 20px; color: #fff; }
.menu { list-style: none; display: flex; gap: 16px; margin: 0; padding: 0; }
.menu a { color: #dbeafe; text-decoration: none; font-weight: 600; }
.menu a:hover { color: #fff; }

.hero {
  background: linear-gradient(135deg, #1d4ed8, #2563eb);
  color: #fff;
  padding-bottom: 48px;
}
.hero-text { max-width: 1000px; margin: 40px auto 0; padding: 0 24px; }
.hero .label { font-size: 13px; letter-spacing: 1px; color: #bfdbfe; margin: 0; }
.hero h1 { font-size: 40px; margin: 10px 0; line-height: 1.2; max-width: 700px; }
.hero p { max-width: 650px; color: #dbeafe; }
.btn {
  display: inline-block;
  margin-top: 14px;
  background: #fff;
  color: #1d4ed8;
  padding: 12px 20px;
  border-radius: 10px;
  text-decoration: none;
  font-weight: 700;
}

.section { max-width: 1000px; margin: 0 auto; padding: 48px 24px; }
.section.alt { background: #ffffff; max-width: none; }
.section.alt > * { max-width: 1000px; margin-left: auto; margin-right: auto; }
.section h2 { margin-top: 0; color: #1e3a5f; font-size: 30px; }

.cards { display: grid; grid-template-columns: repeat(auto-fit, minmax(220px, 1fr)); gap: 18px; }
.card {
  background: #f8fafc;
  border: 1px solid #dbe3ef;
  border-radius: 14px;
  padding: 20px;
}
.card h3 { margin-top: 0; color: #2563eb; }

table { width: 100%; border-collapse: collapse; background: #fff; border-radius: 10px; overflow: hidden; }
th, td { padding: 12px 14px; border-bottom: 1px solid #e5e7eb; text-align: left; }
th { background: #eff6ff; color: #1e3a5f; }

.footer {
  background: #1e293b;
  color: #cbd5e1;
  text-align: center;
  padding: 22px;
}
```

Save, then refresh the browser.

**Expected result:** the page looks like a clean, readable one-page website.

### Step 4 — Personalize the content

Replace:
- extracurricular name, description, activities, schedule, contact;
- main colors in CSS (`#2563eb` / `#1d4ed8`) to match the club identity;
- add an image/logo if available (make sure license/permission is clear).

**Expected result:** the website feels like it belongs to your extracurricular.

### Step 5 — Test and share

**Local test:**
- click all menu links (they should jump to sections);
- check contact links;
- check layout on a small screen (shrink the browser window).

**Share:**
- easiest way: send the project folder (ZIP) to friends/teacher;
- online way: upload to GitHub Pages/Netlify (next step).

**Expected result:** the website can be opened by others easily.

![A person learning to code on a laptop](/images/artikel/website-satu-halaman-ekstrakurikuler-kelas-xi/foto-belajar-coding.jpg)
*Photo: Preply.com Images (Flickr), via Wikimedia Commons · [Learning to Code.jpg](https://commons.wikimedia.org/wiki/File:Learning_to_Code.jpg) · license: [CC BY 2.0](https://creativecommons.org/licenses/by/2.0/) · accessed 2026-12-28. (modified: resized to 1280px width).*

## Check your result

- [ ] `index.html` and `style.css` are correctly linked (`<link rel="stylesheet" href="style.css">`).
- [ ] All sections appear: hero, about, activities, schedule, contact, footer.
- [ ] Navigation links jump to the right section.
- [ ] Schedule table is readable.
- [ ] The page opens in a browser and layout is not broken.

## Common mistakes

- **Wrong CSS path.** If `style.css` doesn't load, check file name and location.
- **Missing section `id`.** A `#schedule` link won't work if the section has no `id="schedule"`.
- **Too much info.** A one-page site should be concise; pick the most important info.
- **Poor color contrast.** Make sure text is easy to read.
- **Oversized/unlicensed images.** Use images sparingly and with clear permission/license.

## Extension (optional)

- Add activity photos (self-made/clear permission).
- Add a "Register" button linking to a Google Form.
- Make the mobile layout even nicer.
- Publish via GitHub Pages so you have a public link.

## Learning video

[Membuat WEBSITE Kedai Kopi RESPONSIVE dengan HTML & CSS dari 0 + Autodeploy ke WEB HOSTING - WPU](https://www.youtube.com/watch?v=MCVkMmYL-aY)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. The project example in the video is a coffee shop website (not an extracurricular), but the concept of building a one-page website with HTML+CSS is highly relevant as a reference; it is not a substitute for the practice in this article.

## Quick practice

1. Replace the website content with your chosen extracurricular.
2. Add 1 new section: "Achievements" or "Gallery".
3. Add 1 button linking to a registration form.
4. Change the theme color to match the extracurricular identity.
5. Challenge: publish the page to GitHub Pages and share the link.

## Summary

- A one-page website is a great fit for an extracurricular profile because it's concise and easy to read.
- **HTML** builds section structure, **CSS** makes it look good.
- With two files (`index.html` + `style.css`), you can build a site that opens in a browser.
- After testing, the site can be shared as a folder/ZIP or published online.

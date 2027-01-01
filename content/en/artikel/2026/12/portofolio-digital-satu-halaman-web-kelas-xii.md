---
title: "Digital Portfolio: Showcasing Your Work as a One-Page Website (Grade 12)"
date: 2026-12-29
publishedAt: "2026-12-29T06:00:00Z"
description: "A Grade 12 practice: build a one-page digital portfolio by collecting projects from Grades 10–12, writing a short reflection for each piece, then presenting it with HTML and CSS."
kelas: "XII"
elemen: "TIK"
topik: ["web", "html", "css", "portofolio"]
tags: ["informatika-sma", "kelas-xii", "tik", "web", "html", "css", "portofolio", "refleksi"]
lang: en
seri:
  id: web-dari-nol
  judul: "Web from Scratch"
  bagian: 4
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics Phase F; a web digital portfolio/product aligns with the TIK element (using tools/technology to create digital content/products). Verify the latest applicable CP document version; the official site may not always be reachable at the time of writing, accessed 2026-12-29."
  - nama: "MDN Web Docs - Structuring content with HTML"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Structuring_content"
    catatan: "guide to structuring web pages with semantic HTML; accessed 2026-12-29."
  - nama: "MDN Web Docs - Getting started with CSS"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started"
    catatan: "CSS syntax basics and how to apply CSS; accessed 2026-12-29."
  - nama: "web.dev - Learn HTML"
    url: "https://web.dev/learn/html"
    catatan: "HTML fundamentals; accessed 2026-12-29."
image: "/images/artikel/portofolio-digital-satu-halaman-web-kelas-xii/cover.svg"
draft: false
---

Over three years of studying Informatics, you have probably created many works: documents, small programs, data analyses, web projects, and even AI experiments. The problem is that these works often end up scattered across different folders. A **digital portfolio** organizes them into one place you can show to teachers, friends, or even during college admissions.

In this practice, you will collect projects from Grades 10 to 12, write a **short reflection** for each piece, and arrange them into a simple **one-page website**.

![Diagram of a one-page digital portfolio structure with sections for Grade 10, 11, 12 projects and reflection](/images/artikel/portofolio-digital-satu-halaman-web-kelas-xii/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning goals

After completing this practice, you will be able to:

- Collect and select Informatics work from Grades 10–12 that is worth showcasing.
- Write a clear short reflection for each piece (context, process, result, lesson learned).
- Build a digital portfolio as a one-page website using HTML and CSS.
- Present learning evidence in a neat, honest, and shareable way.

## Prerequisites

- Basic HTML and CSS knowledge (basic tags, file structure, how to open a file in a browser).
- At least a few Informatics projects/works from Grades 10–12 (files, screenshots, links, or notes).
- Account/access: not required. If you want to publish it, prepare a GitHub account (optional).

## Tools & materials

- A laptop/PC with a browser (Chrome/Firefox/Edge).
- A text editor (VS Code, Notepad++, or similar).
- A folder containing work evidence (documents, screenshots, project links).
- Internet connection (optional, for references/publishing).

## Estimated time & difficulty

- Estimated time: 60–90 minutes (depending on how many works you curate).
- Level: beginner–intermediate (Grade 12).

## Quick concept

A **digital portfolio** is a curated collection of work evidence that shows your learning process and skills. A good portfolio is not just "many files", but has three things:

1. **Selected work** — not every assignment, but the ones that best represent your growth.
2. **Evidence** — screenshots, links, files, or photos that prove the work is real.
3. **Reflection** — a short explanation of what you did and what you learned.

Why a one-page website? Because it opens easily in a browser, is lightweight, and can become the foundation for a larger portfolio later.

![A person coding on a laptop with two screens](/images/artikel/portofolio-digital-satu-halaman-web-kelas-xii/foto-coding-laptop-wikimedia.jpg)
*Photo: Matthew (WMF), "Coding Shots Annual Plan high res-5" (Wikimedia Commons, 2011) · https://commons.wikimedia.org/wiki/File:Coding_Shots_Annual_Plan_high_res-5.jpg · CC BY-SA 3.0 (https://creativecommons.org/licenses/by-sa/3.0) · accessed 2026-12-29. Edited: resized to 1280px width.*

## Steps

### Step 1 — Prepare the project folder

Create one dedicated portfolio folder to keep things tidy:

```text
my-portfolio/
├── index.html
├── style.css
└── img/
    ├── grade-10-project.png
    ├── grade-11-project.png
    └── grade-12-project.png
```

**Do this:**
1. Create a folder named `my-portfolio`.
2. Create two empty files: `index.html` and `style.css`.
3. Create an `img/` folder to store screenshots/work evidence.

**Expected result:** all materials are gathered in one place, not scattered.

### Step 2 — Collect and select projects from Grades 10–12

This is the first core practice: **curate**, not pile up every file.

**Do this:**
1. Look back at your Informatics notes/assignments from Grades 10, 11, and 12.
2. Choose **1–2 best works per grade** (3–6 works total). Pick the ones that best show your learning progress.
3. Record them in an inventory table like this:

| Grade | Project/work name | Evidence type | Link/file location |
|---|---|---|---|
| 10 | Example: Simple algorithm & program | Code/result screenshot | `img/grade-10-project.png` |
| 11 | Example: One-page extracurricular website | Page screenshot | `img/grade-11-project.png` |
| 12 | Example: AI/data analysis project | Screenshot/chart | `img/grade-12-project.png` |

**Expected result:** you have a selected list of works that represents your X → XI → XII learning journey.

> **Tip:** choose varied works (not all the same type) so your portfolio shows a range of skills.

### Step 3 — Write a short reflection for each piece

This is the second core practice: each work needs a **short reflection** so readers understand its meaning.

**Do this:** for each work, write 3–5 sentences using this guide:

| Reflection part | Guiding question | Short example |
|---|---|---|
| **Context** | What was the assignment/project? When/which topic? | "This project was made during the Grade 11 web topic." |
| **Role & process** | What did you do? What tools did you use? | "I structured the HTML and then styled it with CSS." |
| **Result** | What was produced/what worked? | "The page opened in a browser and showed the activity info." |
| **Lesson** | What did you learn / what would you improve? | "I learned the importance of clear section structure; next time I want to add responsiveness." |

**Example of a short reflection (one work):**

> **Extracurricular One-Page Website (Grade 11).** I built a simple web page containing activity info, schedule, and contact using HTML and CSS. The main challenge was arranging the layout so it was easy to read. From this project I learned that a clear content structure makes a website more useful.

**Expected result:** each work has a learning story, not just a screenshot.

### Step 4 — Build the one-page HTML skeleton

Open `index.html` and write the basic structure. This single page will hold all portfolio sections.

**Do this:** copy the following skeleton into `index.html`:

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Digital Portfolio - Your Name</title>
  <link rel="stylesheet" href="style.css">
</head>
<body>
  <header class="hero" id="home">
    <nav class="nav">
      <div class="logo">My Portfolio</div>
      <ul class="menu">
        <li><a href="#about">About</a></li>
        <li><a href="#projects">Projects</a></li>
        <li><a href="#reflection">Reflection</a></li>
        <li><a href="#contact">Contact</a></li>
      </ul>
    </nav>
    <div class="hero-text">
      <p class="label">DIGITAL PORTFOLIO · GRADE 12</p>
      <h1>Your Full Name</h1>
      <p>A high school student learning Informatics and building digital work from Grade 10 to Grade 12.</p>
      <a class="btn" href="#projects">See Projects</a>
    </div>
  </header>

  <main>
    <section id="about" class="section">
      <h2>About Me</h2>
      <p>Write 2–3 sentences about your Informatics interests and what you want to develop next.</p>
    </section>

    <section id="projects" class="section section-alt">
      <h2>Selected Projects (Grades 10–12)</h2>
      <div class="grid">
        <article class="card">
          <p class="badge badge-x">Grade 10</p>
          <h3>Grade 10 Project Name</h3>
          <p class="bukti">Evidence: screenshot / project link</p>
          <p><strong>Reflection:</strong> Write 2–3 sentences: context, process, result, and lesson learned.</p>
        </article>
        <article class="card">
          <p class="badge badge-xi">Grade 11</p>
          <h3>Grade 11 Project Name</h3>
          <p class="bukti">Evidence: screenshot / project link</p>
          <p><strong>Reflection:</strong> Write 2–3 sentences: context, process, result, and lesson learned.</p>
        </article>
        <article class="card">
          <p class="badge badge-xii">Grade 12</p>
          <h3>Grade 12 Project Name</h3>
          <p class="bukti">Evidence: screenshot / project link</p>
          <p><strong>Reflection:</strong> Write 2–3 sentences: context, process, result, and lesson learned.</p>
        </article>
      </div>
    </section>

    <section id="reflection" class="section">
      <h2>Learning Reflection</h2>
      <p>Write one short paragraph: how did you grow from Grade 10 to Grade 12? Which skill grew the most? What do you want to learn next?</p>
    </section>

    <section id="contact" class="section section-alt">
      <h2>Contact</h2>
      <p>Email: name@email.com</p>
      <p>GitHub / other link: https://github.com/username</p>
    </section>
  </main>

  <footer class="footer">
    <p>© 2026 Your Name · Informatics Digital Portfolio</p>
  </footer>
</body>
</html>
```

**Expected result:** when opened in a browser, the content appears (still plain, no styling yet).

### Step 5 — Add CSS to make it neat

Open `style.css` and add the base styles:

```css
* { box-sizing: border-box; }
body { margin: 0; font-family: Arial, sans-serif; line-height: 1.6; color: #1f2a3a; background: #f6f8fb; }
a { color: inherit; }

.nav { display: flex; justify-content: space-between; align-items: center; padding: 16px 24px; max-width: 1000px; margin: 0 auto; }
.logo { font-weight: 700; font-size: 20px; }
.menu { list-style: none; display: flex; gap: 16px; margin: 0; padding: 0; }
.menu a { text-decoration: none; font-weight: 600; }

.hero { background: #1f4b99; color: #fff; padding-bottom: 48px; }
.hero-text { max-width: 1000px; margin: 32px auto 0; padding: 0 24px; }
.label { letter-spacing: 1px; font-size: 13px; opacity: 0.9; }
.hero h1 { font-size: 40px; margin: 8px 0; }
.btn { display: inline-block; margin-top: 12px; background: #fff; color: #1f4b99; padding: 10px 18px; border-radius: 8px; text-decoration: none; font-weight: 700; }

.section { max-width: 1000px; margin: 0 auto; padding: 40px 24px; }
.section-alt { background: #ffffff; max-width: none; }
.section-alt > * { max-width: 1000px; margin-left: auto; margin-right: auto; }
.section-alt .grid { max-width: 1000px; margin: 16px auto 0; }
h2 { margin-top: 0; color: #1f4b99; }

.grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(240px, 1fr)); gap: 16px; margin-top: 16px; }
.card { background: #fff; border: 1px solid #dbe3ef; border-radius: 10px; padding: 18px; }
.section-alt .card { background: #f8fafc; }
.bukti { color: #4a5a70; font-size: 14px; }

.badge { display: inline-block; padding: 4px 10px; border-radius: 999px; font-size: 13px; font-weight: 700; margin: 0 0 8px; }
.badge-x { background: #e8f7ef; color: #1f6a45; }
.badge-xi { background: #fff6dd; color: #7a5a00; }
.badge-xii { background: #fdeeee; color: #9a2c2c; }

.footer { text-align: center; padding: 24px; color: #4a5a70; font-size: 14px; }
```

**Expected result:** the page looks neater, with navigation, project cards per grade, and color badges.

### Step 6 — Fill in real works and reflections

Now replace the placeholders with your real data from Steps 2 and 3.

**Do this:**
1. Replace "Your Full Name", the description, and contact info.
2. Fill each card with a real project name, evidence, and a short reflection.
3. Add an evidence image (optional but recommended) inside a card:

```html
<article class="card">
  <p class="badge badge-x">Grade 10</p>
  <img src="img/grade-10-project.png" alt="Screenshot of a Grade 10 Python program output" style="width:100%;border-radius:8px;border:1px solid #dbe3ef;">
  <h3>Grade Processing Program</h3>
  <p class="bukti">Evidence: program output screenshot</p>
  <p><strong>Reflection:</strong> I built a simple program to calculate grade averages. I learned branching and loop logic. Next time I want to add input validation.</p>
</article>
```

4. Write the "Learning Reflection" paragraph summarizing your growth from Grade 10 to Grade 12.

**Expected result:** the portfolio contains real works and personal reflections, not an empty template.

### Step 7 — Open and test in a browser

**Do this:**
1. Double-click `index.html` (or open it in a browser).
2. Check all navigation links (About, Projects, Reflection, Contact).
3. Narrow the browser window to see how it looks on a phone-sized screen.

**Expected result:** the page is readable on both desktop and small screens.

## Learning video

[MEMBUAT WEBSITE PORTOFOLIO DENGAN HTML CSS DAN JAVASCRIPT (RumahRafif)](https://www.youtube.com/watch?v=WrReJSbvLfY)

*Access note: video checked 2026-12-29 (Indonesian language). The video is played via the `youtube-nocookie` privacy domain by the site; content may change or become unavailable over time.*

## Result verification

Check your portfolio with this list:

- [ ] There are at least 3 works (representing Grades 10, 11, and 12).
- [ ] Each work has a name, evidence (screenshot/link), and a short reflection.
- [ ] The reflection answers context, process/result, and lesson learned.
- [ ] The `index.html` page opens in a browser without errors.
- [ ] Navigation/menu links go to the correct sections.
- [ ] The layout is still readable when the window is narrowed (phone).
- [ ] There is no sensitive personal data (home address, private number, etc.).

If all boxes are checked, your one-page portfolio is ready to show.

## Troubleshooting / common mistakes

- **Symptom:** Image does not appear → **Cause:** wrong file name/path or the file is not in the `img/` folder → **Fix:** make sure the file name matches exactly (including case) and the path is correct, e.g. `img/grade-10-project.png`.
- **Symptom:** The page looks plain (CSS not applied) → **Cause:** `<link rel="stylesheet" href="style.css">` has the wrong path or file name → **Fix:** make sure `style.css` is in the same folder as `index.html` and the name matches exactly.
- **Symptom:** Project cards feel crowded/hard to read → **Cause:** reflections are too long or too many works included → **Fix:** pick 1–2 best works per grade, keep each reflection to 2–4 sentences.
- **Symptom:** Menu links do not jump to sections → **Cause:** `href="#projects"` does not match `id="projects"` → **Fix:** make the `href` and `id` values match.

## Further challenges

1. Add a "View project" button/link pointing to a demo or GitHub repository.
2. Add a profile photo and a more personal short description (still safe, no sensitive data).
3. Publish it to GitHub Pages so it can be shared via a link.
4. Add a "Certificates/Achievements" section with relevant evidence.

## Summary

- A good digital portfolio contains selected works, real evidence, and short reflections.
- This practice curates works from Grades 10–12 and arranges them into a one-page website (HTML + CSS).
- Reflection makes a portfolio more than a pile of files—it becomes an accountable story of learning growth.

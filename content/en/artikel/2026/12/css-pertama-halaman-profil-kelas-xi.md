---
title: "Your First CSS: Making a Plain Page Look Good (Grade 11)"
date: 2026-12-28
publishedAt: "2026-12-28T08:00:00Z"
description: "Learn basic CSS to style an HTML page. Practice: colors, fonts, spacing, and a simple profile card."
kelas: "XI"
elemen: "TIK"
topik: ["web", "css", "html"]
tags: ["informatika-sma", "kelas-xi", "tik", "css", "html", "web", "profil-diri"]
seri:
  id: web-dari-nol
  judul: "Web from Scratch"
  bagian: 2
  total: 5
sumber:
  - nama: "Kemendikdasmen - Capaian Pembelajaran Mata Pelajaran Informatika Fase F (SMA Kelas XI–XII) / Kurikulum Merdeka"
    url: "https://kurikulum.kemdikdasmen.go.id/"
    catatan: "official curriculum/CP reference for Informatics; the ICT element includes using technology/tools to create digital content. Check the latest applicable CP version/document; accessed 2026-12-28."
  - nama: "MDN Web Docs - CSS: Styling the content"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Getting_started/Your_first_website/Styling_the_content"
    catatan: "basic guide to using CSS to style a web page; accessed 2026-12-28."
  - nama: "MDN Web Docs - Getting started with CSS"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Getting_started"
    catatan: "introduction to CSS syntax, selectors, properties, and values; accessed 2026-12-28."
  - nama: "MDN Web Docs - The box model"
    url: "https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Styling_basics/Box_model"
    catatan: "explanation of the box model (content, padding, border, margin) for spacing/layout; accessed 2026-12-28."
image: "/images/artikel/css-pertama-halaman-profil-kelas-xi/cover.svg"
lang: en
draft: false
---

Your HTML profile page is done: it has a heading, paragraph, image, link, and lists. But it still looks plain — black and white, default font, everything cramped together.

This is where **CSS** comes in. With a few lines of CSS, the same page can look much cleaner: colors, comfortable fonts, proper spacing, and a simple profile card.

![Comparison of a plain HTML page and a profile page styled with CSS](/images/artikel/css-pertama-halaman-profil-kelas-xi/cover.svg)
*Image: original diagram by Catatan AI dan Informatika Nate.*

## Learning objectives

After studying this material, you should be able to:

- Explain the role of CSS in controlling web page appearance.
- Understand basic CSS syntax (selector, property, value).
- Set colors, fonts, and spacing (margin/padding) on HTML elements.
- Create a clean simple profile card with CSS.

## Core concepts

### What is CSS?

**CSS** (*Cascading Style Sheets*) is a language for controlling the appearance of HTML elements. If HTML is the "structure/content", CSS is the "outfit/presentation".

Example roles:
- HTML: "This is a heading." (`<h1>Hello</h1>`)
- CSS: "The heading is dark blue, 32px, sans-serif font."

### Basic CSS syntax

CSS is written in this pattern:

```css
selector {
  property: value;
}
```

Example:

```css
h1 {
  color: #1f2a37;
  font-size: 32px;
}
```

- `h1` = selector (the element being selected)
- `color` = property (what is being set)
- `#1f2a37` = value (the setting)

### How to add CSS

There are 3 ways, but for beginners we'll use the easiest: **internal CSS** with a `<style>` tag inside `<head>`.

```html
<head>
  <style>
    body {
      font-family: Arial, sans-serif;
    }
  </style>
</head>
```

Later, when you're comfortable, CSS can be moved to a separate file (`style.css`) — a cleaner approach for larger projects.

### The box model (brief)

Every HTML element is like a "box". The box model has 4 layers:

| Part | Function |
|---|---|
| **Content** | The content (text/image) |
| **Padding** | Space inside the box (between content and border) |
| **Border** | The box edge line |
| **Margin** | Space outside the box (between elements) |

If a layout feels "tight" or "stuck together", you usually need to adjust `padding` and `margin`.

## Practice: style the profile page

We'll use the `profile.html` page (from the previous HTML lesson) and add CSS.

### Step 1 — Open profile.html

1. Open your profile project folder.
2. Open `profile.html` in a text editor.
3. Make sure the structure is there (heading, paragraph, image, link, lists).

**Expected result:** the HTML file is ready to style.

### Step 2 — Add a CSS area

Inside `<head>`, add `<style>`:

```html
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Personal Profile - Nate</title>
  <style>
    /* CSS will go here */
  </style>
</head>
```

**Expected result:** the page looks the same, but now has a place for CSS.

### Step 3 — Set basic colors and font

Fill `<style>` with:

```css
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f7fb;
      color: #1f2a37;
      margin: 0;
      padding: 24px;
    }

    h1 {
      color: #1e3a5f;
      margin-bottom: 8px;
    }

    h2 {
      color: #2563eb;
      margin-top: 24px;
    }

    p {
      line-height: 1.6;
    }
```

Save and refresh the browser.

**Expected result:** the background becomes soft, the font looks cleaner, and spacing is easier to read.

### Step 4 — Style image and link spacing/appearance

Add:

```css
    img {
      width: 160px;
      border-radius: 12px;
      border: 3px solid #dbeafe;
    }

    a {
      color: #2563eb;
      text-decoration: none;
      font-weight: bold;
    }

    a:hover {
      text-decoration: underline;
    }
```

**Expected result:** the photo has rounded corners, and the link changes on hover.

### Step 5 — Create a simple profile card

Wrap the profile content with `<div class="card"> ... </div>` inside `<body>`. Then add CSS:

```html
<body>
  <div class="card">
    <!-- all profile content here -->
  </div>
</body>
```

```css
    .card {
      background-color: #ffffff;
      max-width: 720px;
      margin: 0 auto;
      padding: 28px;
      border-radius: 16px;
      border: 1px solid #dbe3ef;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
    }
```

**Expected result:** the profile appears as a white "card" centered with a soft shadow.

### Step 6 — Turn the hobby list into labels (optional but nice)

Add a class to the hobby list:

```html
  <ul class="hobbies">
    <li>Reading</li>
    <li>Design</li>
    <li>Learning programming</li>
  </ul>
```

CSS:

```css
    .hobbies {
      list-style: none;
      padding: 0;
    }

    .hobbies li {
      display: inline-block;
      background-color: #eff6ff;
      color: #2563eb;
      padding: 8px 14px;
      margin: 4px 6px 4px 0;
      border-radius: 999px;
      border: 1px solid #bfdbfe;
    }
```

**Expected result:** hobbies appear as neat small "pills/chips".

## Full example code

```html
<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>Personal Profile - Nate</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      background-color: #f4f7fb;
      color: #1f2a37;
      margin: 0;
      padding: 24px;
    }
    .card {
      background-color: #ffffff;
      max-width: 720px;
      margin: 0 auto;
      padding: 28px;
      border-radius: 16px;
      border: 1px solid #dbe3ef;
      box-shadow: 0 8px 24px rgba(0, 0, 0, 0.06);
    }
    h1 { color: #1e3a5f; margin-bottom: 8px; }
    h2 { color: #2563eb; margin-top: 24px; }
    p { line-height: 1.6; }
    img {
      width: 160px;
      border-radius: 12px;
      border: 3px solid #dbeafe;
    }
    a { color: #2563eb; text-decoration: none; font-weight: bold; }
    a:hover { text-decoration: underline; }
    .hobbies { list-style: none; padding: 0; }
    .hobbies li {
      display: inline-block;
      background-color: #eff6ff;
      color: #2563eb;
      padding: 8px 14px;
      margin: 4px 6px 4px 0;
      border-radius: 999px;
      border: 1px solid #bfdbfe;
    }
  </style>
</head>
<body>
  <div class="card">
    <h1>Hello, I'm Nate</h1>
    <p>I am a Grade 11 student learning Informatics. I'm interested in web technology and want to build my own website.</p>

    <h2>Profile Photo</h2>
    <img src="profile-photo.jpg" alt="Nate's profile photo">

    <h2>Find me</h2>
    <p>Visit my profile on <a href="https://github.com/natedekaka" target="_blank">GitHub</a>.</p>

    <h2>Hobbies and Interests</h2>
    <ul class="hobbies">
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
  </div>
</body>
</html>
```

![Computer screen showing programming code](/images/artikel/css-pertama-halaman-profil-kelas-xi/foto-kode-programming.jpg)
*Photo: Martin Vorel (Wikimedia Commons) · [Programming code.jpg](https://commons.wikimedia.org/wiki/File:Programming_code.jpg) · license: [CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/) · accessed 2026-12-28. (modified: resized to 1280px width).*

## Check your result

- [ ] The page opens in the browser without obvious display errors.
- [ ] Background color, text color, and font changed as expected.
- [ ] The profile card appears centered with padding/border/shadow.
- [ ] The image has size and rounded corners.
- [ ] The link changes on hover.
- [ ] Hobby list appears as labels/pills.

## Common mistakes

- **Wrong brackets/braces.** CSS uses `{ }` and each property line ends with `;`.
- **Wrong selector.** `.card` for a class, `h1` for a tag. Don't mix them up.
- **CSS in the wrong place.** Make sure it's inside `<style>` in `<head>` (for internal CSS).
- **Class name mismatch.** `class="card"` in HTML must match `.card` in CSS.
- **Too many colors.** Start with 2-3 main colors to keep it clean.

## Extension (optional)

- Move CSS to a `style.css` file and link it with `<link rel="stylesheet" href="style.css">`.
- Explore `:hover`, `transition`, and `border-radius` further.
- Try a simple responsive layout with `max-width` and `padding`.
- Add a Google Font (while considering license/privacy).

## Learning video

[CSS Dasar - 1 - Pendahuluan - WPU (Web Programming UNPAS)](https://www.youtube.com/watch?v=CleFk3BZB3g)

> Access note: the video is embedded from YouTube (privacy-enhanced `youtube-nocookie` domain), checked 2026-12-28. Title/channel/availability may change. This video is an introduction to WPU's CSS Dasar series (relevant as a foundation); it is not a substitute for the complete practice in this article.

## Quick practice

1. Change the profile card color palette (background, heading, link/button).
2. Adjust font and heading/paragraph sizes for better readability.
3. Add a new "Contact" section/card with padding and border.
4. Add a hover effect on hobby items (e.g., color changes on hover).
5. Challenge: move CSS into a `style.css` file and link it to HTML.

## Summary

- **CSS** controls HTML appearance: colors, fonts, spacing, and layout.
- Basic syntax: `selector { property: value; }`.
- The **box model** (content, padding, border, margin) helps manage spacing neatly.
- With simple CSS, a plain HTML profile page can become a clean, good-looking profile card.

---
title: "How to Use Google Colab for Learning Python & AI in Class (Grade XI)"
date: 2026-12-24
publishedAt: "2026-12-24T03:30:00Z"
description: "Practical Google Colab guide for Grade XI Informatics: notebook setup, CPU/GPU/TPU runtime, dummy data, a scikit-learn classification model, safe save/share/export, lab tips, and ready-to-download files."
kelas: "XI"
elemen: "AP"
topik: ["google-colab", "python", "ai", "machine-learning"]
tags: ["informatika-sma", "google-colab", "python", "ai", "machine-learning", "kelas-xi", "algoritma-dan-pemrograman"]
sumber:
  - nama: "Kemendikdasmen - National Curriculum Information System: Coding and KA"
    url: "https://kurikulum.kemendikdasmen.go.id/koding-ka"
    catatan: "Official curriculum page; Coding and KA can be offered as an elective subject; accessed 2026-12-24"
  - nama: "Kemendikdasmen - Guide to Subjects"
    url: "https://kurikulum.kemendikdasmen.go.id/panduan-mapel"
    catatan: "Basis for translating learning outcomes; accessed 2026-12-24"
  - nama: "Kemendikdasmen - Academic Paper on Coding and AI Education (February 2025)"
    url: "https://kurikulum.kemendikdasmen.go.id/service/download.php?kategori=rujukan&id=117"
    catatan: "Official document; accessed 2026-12-24"
  - nama: "Kemendikdasmen - Pedagogical Guide for Coding and AI Education (4 September 2025)"
    url: "https://kurikulum.kemendikdasmen.go.id/service/download.php?kategori=rujukan&id=124"
    catatan: "Official document; accessed 2026-12-24"
  - nama: "Google - Colab FAQ"
    url: "https://research.google.com/colaboratory/faq.html"
    catatan: "Official source; accessed 2026-12-24; resources and limits are not guaranteed"
  - nama: "Google - Welcome to Colab (notebook)"
    url: "https://colab.research.google.com/notebooks/welcome.ipynb"
    catatan: "Official documentation; accessed 2026-12-24"
  - nama: "Google - External data: Local Files, Drive, Sheets, and Cloud Storage (notebook)"
    url: "https://colab.research.google.com/notebooks/io.ipynb"
    catatan: "Official documentation for upload, download, and Drive mount; accessed 2026-12-24"
  - nama: "Google Colab tools - userdata.py source"
    url: "https://raw.githubusercontent.com/googlecolab/colabtools/main/google/colab/userdata.py"
    catatan: "Verified source code for the secrets API; accessed 2026-12-24"
  - nama: "Google Workspace Admin Help - Turn Google Colab on or off for users"
    url: "https://support.google.com/a/answer/11254550?hl=en"
    catatan: "Admin documentation; access to Colab is controlled by the admin; accessed 2026-12-24"
  - nama: "Wikimedia Commons - Computer Lab Baraboo"
    url: "https://commons.wikimedia.org/wiki/File:Computer_Lab_Baraboo.jpg"
    catatan: "CC0 photo; accessed 2026-12-24"
  - nama: "scikit-learn - LogisticRegression"
    url: "https://scikit-learn.org/stable/modules/generated/sklearn.linear_model.LogisticRegression.html"
    catatan: "API of the model used; accessed 2026-12-24"
  - nama: "BPK - Law No. 27 of 2022 on Personal Data Protection"
    url: "https://peraturan.bpk.go.id/Details/229798/uu-no-27-tahun-2022"
    catatan: "Legal basis; accessed 2026-12-24"
image: "/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/cover.svg"
draft: false
lang: en
---

In the [Getting Started with Python (part 1)](/en/artikel/2026/12/dasar-pemrograman-python-pemula-bagian-1) article we saw that Python can run on a computer. This article continues with the Google Colab workflow: running Python notebooks in a browser, loading dummy data, training a classification model with scikit-learn, and saving results safely. If the supervised learning concept is still new, read [How AI Learns from Data: Simple Supervised Learning for High School Students](/en/artikel/2026/12/cara-ai-belajar-dari-data-supervised-learning) first. Because all data used here is synthetic dummy data, the article can be followed without real student data.

<picture>
  <source srcset="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/cover.webp" type="image/webp">
  <img src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/cover.svg" alt="Illustration: a Colab notebook containing Python code cells and output of a model accuracy of 91.7%, connected to a code cell card, dummy data, and model evaluation.">
</picture>

*Original illustration: flow from the Colab notebook to dummy data, AI model, and model evaluation. All numbers come from the dummy data in this article.*

## Learning objectives

After reading and practicing this article, students should be able to:

- Explain what Google Colab is, why it needs no setup, and where Colab notebooks are stored.
- Choose between Google Colab and local Python based on needs, data, and internet access.
- Run the Colab setup: open a notebook, choose a CPU/GPU/TPU runtime, load data, and run cells.
- Load 120 dummy rows, check their quality, and build a `LogisticRegression` classification model.
- Interpret model accuracy (0.917), baseline (0.625), confusion matrix, and predictions on new profiles.
- Safely save, share, and export a notebook, including the option to omit code cell output.

## What is Google Colab?

Google Colab (Colaboratory) is a Jupyter notebook service that runs on Google servers and works in a browser. According to the [official Colab FAQ](https://research.google.com/colaboratory/faq.html), Colab "requires no setup" and "is able to provide resources free of charge in part by having dynamic usage limits". This means:

- **No Python installation needed** on the computer; you only need a browser and an approved school Google account.
- **Jupyter-based notebooks**: you can write code cells and text (Markdown) cells in one document, then run code cells one by one. Text cells are not executed; code cells run and their output appears below the cell.
- **Cloud runtime**: code runs on an account-owned VM, so variables defined in one cell can be used in later cells while the runtime is connected.
- **Notebooks are stored in Google Drive**: notebooks you create are saved in Drive and can be imported from GitHub. Notebooks are saved in the open `.ipynb` format.
- **Resource limits**: resources are not guaranteed and not unlimited. Idle runtimes stop, VMs have a maximum lifetime, and the free tier allows at most 12 hours (Colab Pro+ can allow up to 24 hours with enough compute units). Treat Colab as a practice tool, not a solution for large-scale tasks.

Anatomy of the Colab interface (original illustration):

<picture>
  <source srcset="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/anatomi-colab.webp" type="image/webp">
  <img src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/anatomi-colab.svg" alt="Illustration of the Colab interface anatomy: menu and notebook title, cell toolbar, code cell and play button, Markdown text cell, sidebar with Secrets and Files, outline list, runtime status, and Share button.">
</picture>

*Original illustration: eight important parts of the Colab interface; its appearance can change.*

Near the interface there is a **computer lab**. The photo below shows a computer lab (source [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Computer_Lab_Baraboo.jpg), license [CC0](https://creativecommons.org/publicdomain/zero/1.0/)):

![Photo of the University of Wisconsin Platteville-Baraboo Sauk County computer lab; photo CC0 by JackFromWisconsin](/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/foto-lab-komputer.webp)

*Photo: "Computer Lab Baraboo" by JackFromWisconsin, source [Wikimedia Commons](https://commons.wikimedia.org/wiki/File:Computer_Lab_Baraboo.jpg), license [CC0 1.0](https://creativecommons.org/publicdomain/zero/1.0/), accessed 2026-12-24. The photo shows a computer lab, not a school event.*

## When to use Google Colab instead of local Python?

Colab is free to try, but there are cases where local Python is more suitable. The decision guide (original illustration):

<picture>
  <source srcset="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/panduan-memilih-colab.webp" type="image/webp">
  <img src="/images/artikel/cara-mengunakan-google-colab-pembelajaran-python-ai-kelas/panduan-memilih-colab.svg" alt="Decision illustration: three questions to choose Colab or local Python, comparison of pros and cons, and runtime selection guide for CPU, GPU, or TPU.">
</picture>

*Original illustration: a simple decision flow; see the [Colab FAQ](https://research.google.com/colaboratory/faq.html) for changing limits.*

Considerations:

- **Use Google Colab** when: you need to run Python in a browser without installation; all classes use the same machine; you want to use GPU/TPU occasionally; you store work in Drive; or you want consistency with collaboration among students.
- **Use local Python** when: your computer already has Python and required packages; you need offline access (without internet) after installation; sensitive data must not leave the machine; or you want full control over the VM, files, and environment.

For this article, we use Colab with the CPU runtime because the model on the 120-row dummy data is light enough for CPU.

## AI-First Colab: Gemini and Data Science Agent

Colab now has AI features that are enabled by default for eligible users (Google account age **18+** and supported locale). Features verified in the [Colab FAQ](https://research.google.com/colaboratory/faq.html):

- **Gemini spark icon** in the notebook footer: open the chat panel to ask, create code, transform code across cells, and fix errors.
- **Iterative querying**: a conversational interface to generate code, explain concepts, and fix errors.
- **Code transformation**: modify or refactor code in the notebook with natural language descriptions.
- **Data Science Agent (DSA)**: an autonomous agent that can make a plan, execute code, and present findings for a high-level goal (e.g., "analyze this column").
- AI must not replace human review: you must review, test, and validate generated code.

Important limits:

- Access to Colab AI **does not have access by default to Google Drive files or user secrets**. AI can only access data through code you explicitly request.
- When using Colab AI features, Google collects prompts, related code, generated output, and feedback. Internal Google reviewers may read and process this data. Do not put sensitive or personal data (real names, NIDs, student scores) into Colab AI features.

## Setup in Colab

The screenshots below were taken from public Colab pages without login; they are used for education and Google's trademarks can change.

![Screenshot of the Colab homepage: "New notebook", "Upload notebook", example notebooks, "What's new", and "Downloads"](/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/screenshot-beranda-colab.webp)

*Screenshot: the Colab homepage showing "New notebook", "Upload notebook", example notebooks, "What's new", and "Downloads". Source: [Google Colab](https://colab.research.google.com) (screenshot by the author), accessed 2026-12-24. The appearance can change.*

Steps:

1. Open [colab.research.google.com](https://colab.research.google.com) and sign in with an approved school Google account.
2. Create a new notebook (**New notebook**) or upload a notebook from a file (**File → Upload notebook**).
3. Choose a code cell or a text cell; text (Markdown) cells only explain, they do not run.
4. Connect the runtime: **Runtime → Connect** (connection icon in the top bar). Choose the **CPU** runtime for this lab; **GPU** and **TPU** runtimes are available when available and can change anytime.

![Screenshot of the "Welcome To Colab" notebook interface: menu File/Edit/View/Insert/Runtime/Tools/Help, code and text cells, and Share and Sign in buttons](/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/screenshot-antarmuka-colab.webp)

*Screenshot: the Colab notebook interface showing the File/Edit/View/Insert/Runtime/Tools/Help menu, code and text cells, and Share and Sign in buttons. Source: [Welcome To Colab notebook](https://colab.research.google.com/notebooks/welcome.ipynb) (screenshot by the author), accessed 2026-12-24. The appearance can change.*

Test the environment: run the environment check cell (from the template notebook) to print Python, pandas, and scikit-learn versions. If a package is missing, install it with `!pip install <package>` or via **Runtime → Install packages**.

## Practice: classification with scikit-learn

This article uses the 120-row dummy data (`data-belajar-dummy.csv`: `siswa_id`, `jam_belajar`, `kehadiran`, `tugas_selesai`, `lulus`) and a template notebook. All code runs in Colab with scikit-learn; we verify results by executing the code (scikit-learn 1.9.1, accessed 2026-12-24).

Download the template and data:

- [`template-notebook-python-ai-id.ipynb`](/files/google-colab/template-notebook-python-ai-id.ipynb)
- [`template-notebook-python-ai-en.ipynb`](/files/google-colab/template-notebook-python-ai-en.ipynb)
- [`data-belajar-dummy.csv`](/files/google-colab/data-belajar-dummy.csv)

Template notebook cell map (original illustration):

<picture>
  <source srcset="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/peta-sel-template.webp" type="image/webp">
  <img src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/peta-sel-template.svg" alt="Illustration of the 18 template notebook cells: 9 text cells and 9 code cells, grouped into workflow steps.">
</picture>

*Original illustration: one notebook, one flow; variables carry over between cells while the runtime is connected.*

Workflow (original illustration):

<picture>
  <source srcset="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/alur-belajar.webp" type="image/webp">
  <img src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/alur-belajar.svg" alt="Illustration of the six steps: open and copy a notebook, connect and recognize cells, load dummy data, split data, read results and fix errors, then save and share safely.">
</picture>

*Original illustration: suggested allocation for the core practice; adjust to the class situation.*

Brief steps:

1. Load dummy data (cell "Load dummy data").
2. Check data quality (cell "Check data quality").
3. Brief exploration (cell "Brief exploration").
4. Split data: `train_test_split(X, y, test_size=0.2, random_state=42)` → 96 train rows, 24 test rows.
5. Train a `LogisticRegression(max_iter=1000)` model.
6. Evaluate: accuracy, baseline, confusion matrix, and classification report on the test data.

Expected results (with dummy data and seed `42`):

| Measure | Value |
|---|---|
| Data | 120 rows × 5 columns, 0 missing values |
| Train / test | 96 / 24 |
| Accuracy | 0.917 (22 of 24 correct) |
| Baseline | 0.625 (15 of 24) |
| Confusion matrix | `[[9, 0], [2, 13]]` |
| Main coefficients | `jam_belajar` 1.661; `kehadiran` 0.098; `tugas_selesai` 1.578 |

These numbers come from executing the notebook on dummy data; if pandas/scikit-learn versions in Colab change, coefficient values can shift slightly, but the workflow and evaluation strategy stay the same.

Predictions on three new profiles (from the "Test new profiles" cell):

| Profile (hours, attendance, tasks) | Prediction | Lulus probability |
|---|---|---|
| (6, 90, 8) | Lulus | ≈ 0.979 |
| (4, 80, 4) | Not graduated | ≈ 0.001 |
| (8, 95, 9) | Lulus | ≈ 1.000 |

Because the model only sees training data (96 rows), predictions on new profiles are not definite conclusions about individuals.

## Safely saving, sharing, and exporting a notebook

- **Save**: Colab notebooks are saved in Google Drive automatically (or **File → Save a copy in Drive**).
- **Share**: the **Share** button in the top-right. Sharing a notebook shares all its contents: text, code, output, and comments. The VM and libraries are not shared. To hide code cell output, enable **Edit → Notebook settings → Omit code cell output when saving this notebook**.
- **Export**: **File → Download** or the menu **⋮ → Download** → **Download .ipynb** to save the notebook as a `.ipynb` file; notebooks can also be imported from GitHub.
- **Drive**: `from google.colab import drive; drive.mount('/content/drive')` makes Drive available in the runtime. Mounting supports only reading, writing, and moving files; it cannot change sharing settings or metadata.
- **Secrets**: `from google.colab import userdata` then `userdata.get('SECRET_NAME')`. Secret names must not contain spaces. If the secret is missing, Colab raises `SecretNotFoundError`; if the notebook lacks access, `NotebookAccessError`; and outside the Colab UI, `TimeoutException`.

## Tips for teachers

- Focus on one flow (load → split → train → evaluate) so the class is not overwhelmed.
- Use the CPU runtime for model practice on small data; let students choose GPU only for specific projects.
- Provide the template notebook and CSV data; students mainly run cells without writing all code from scratch.
- Discuss interpreting results: accuracy 0.917 and baseline 0.625 are not the same thing; predictions on new profiles should not be read as definite about individuals.

## Common mistakes

| Mistake | Consequence | Fix |
|---|---|---|
| Runtime not connected | Code cells cannot run | Click **Connect** / **Runtime → Connect** |
| Runtime stopped due to idle | Variables are lost when re-run | Run again from the first cell; save in Drive |
| Using a text cell for code | Code does not run | Use a code cell (not a text cell) |
| `ModuleNotFoundError: No module named 'pandas'` | Package not installed | Install with `!pip install pandas` or **Runtime → Install packages** |
| Misreading accuracy | The score looks bad even though it is good | Read accuracy, baseline, confusion matrix, and classification report together |
| Computing the baseline with a model | The baseline number is unfair | Baseline = best value without a model (0.625 on this data) |
| Using test data to train | The accuracy number is invalid | Test data must not be used during training |

## Ethics, privacy, and data security

Processing school data may involve **personal data**. The Indonesian Law No. 27 of 2022 on Personal Data Protection regulates personal data processing, including the obligation to use data for the intended purpose, limit collection, and secure it. Practical principles for Colab practice:

- **Use dummy or aggregate data.** Real names, NIDs, individual scores, per-date attendance, photos, and health conditions must not go into a notebook, dashboard, or public link.
- **Minimize data.** Take only the columns you need. Use anonymized codes (like `S001`) if identity is not needed.
- **Get permission and follow school policy.** Real data may only be accessed by authorized parties according to school procedures.
- **Be careful with Colab AI.** Do not put sensitive data into Gemini or Data Science Agent; Google collects prompts, code, output, and feedback, and internal Google reviewers may process them.
- **Limit sharing.** Sharing a notebook shares its contents; choose "Omit code cell output" if output should not be shared.

Data in this article—120 dummy rows, 5 columns, and a model on dummy data—are all **dummy and synthetic**. No real student is represented.

## Local demo video

<video controls muted loop playsinline preload="metadata" poster="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/demo-colab-ai-poster.webp" style="width:100%; max-width:720px; display:block; border-radius:12px; margin:0 auto;">
  <source src="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/demo-colab-ai.mp4" type="video/mp4">
  Your browser does not support the HTML5 video player. <a href="/images/artikel/cara-menggunakan-google-colab-pembelajaran-python-ai-kelas/demo-colab-ai.mp4">Download the demo video</a>.
</video>

*Demo video (original animation, no sound): one flow from loading dummy data, splitting 96/24, training the model, evaluating accuracy 91.7%, and predicting three new profiles. All numbers are computed from `data-belajar-dummy.csv`; the data is synthetic dummy data.*

## Further videos

Want to see Colab from the Google teams and community? Four videos provide additional context; check the steps against the official documentation listed in the sources.

[Supercharge Your Workflows with AI-First Colab](https://www.youtube.com/watch?v=SThT9rw0sPU)

*Video by Google for Developers (459 sec, 9 October 2025, English) via YouTube; accessed 2026-12-24. Shows AI features in Colab.*

[Upgrading Colab: Pro, Pro+, and Enterprise](https://www.youtube.com/watch?v=tZAu76U9NG8)

*Video by Google Cloud Tech (202 sec, 11 February 2025, English) via YouTube; accessed 2026-12-24. Discusses paid plans and free tier limits.*

[Get started with Google Colaboratory (Coding TensorFlow)](https://www.youtube.com/watch?v=inN8seMm7UI)

*Video by TensorFlow (190 sec, 30 January 2019, English) via YouTube; accessed 2026-12-24. Introduces Colab for beginners.*

[Cara Menggunakan Google Colab - Kelas Data Science - Python #01](https://www.youtube.com/watch?v=E_hNf-fmRTw)

*Video by HaloTech Academy (922 sec, 19 November 2026, Indonesian) via YouTube; accessed 2026-12-24. Not a Google official channel; useful as a comparison.*

## Downloads and worksheets

All practice files are available for download:

- [`data-belajar-dummy.csv`](/files/google-colab/data-belajar-dummy.csv) — 120 dummy rows (5 columns).
- [`template-notebook-python-ai-id.ipynb`](/files/google-colab/template-notebook-python-ai-id.ipynb) — template notebook (ID).
- [`template-notebook-python-ai-en.ipynb`](/files/google-colab/template-notebook-python-ai-en.ipynb) — English version of the same template.
- [Student worksheet — Bahasa Indonesia](/files/google-colab/lembar-kerja-google-colab-id.md) — activities 1–5, observation tables, and checklist.
- [Student worksheet — English](/files/google-colab/google-colab-worksheet-en.md) — English version of the student worksheet.
- [Teacher key — Bahasa Indonesia](/files/google-colab/kunci-guru-google-colab-id.md) — answer key, lesson plan, misconceptions, and differentiation.

## Exercises and reflection

1. Explain in your own words the differences between Colab, local Python, and CPU/GPU/TPU runtimes.
2. Change `test_size` from `0.2` to `0.5`, then compare accuracy and baseline. What changes and why?
3. Create three new profiles with different values. Determine predictions and lulus probabilities, then explain the limitations of the predictions.
4. Enable the "Omit code cell output" option and share the notebook with a friend. What changes, and what is not shared?
5. **Ethics:** a friend posts a link to a notebook containing real student names and scores in the class group. What is the risk, and what should be done immediately?

## Summary

- Google Colab runs Python notebooks in a browser with a cloud runtime, without installing Python on the computer.
- Colab stores notebooks in Drive; sharing a notebook shares its contents, and the VM is not shared.
- For model practice on dummy data, the CPU runtime is enough; the `LogisticRegression` model reaches accuracy 0.917 (22/24) with baseline 0.625 (15/24).
- Predictions on new profiles show the model's output, not a definite conclusion about individuals.
- Colab limits (resources not guaranteed, idle timeout, 12-hour cap on the free tier) must be understood before assigning tasks.

> **Catatan untuk guru (Perlu verifikasi):** the official allocation time for Koding and KA in Grade XI classes needs to be checked with school policy (the Academic Paper mentions 2 hours per week with gradual increases). Details of the Informatics Class XI textbook chapters and pages are not verified; connect this practice with the Algorithms and Programming (AP) element and check the official outcomes in the Kemendikdasmen textbook.

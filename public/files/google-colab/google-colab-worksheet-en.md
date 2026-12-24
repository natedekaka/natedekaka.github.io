# Worksheet: Google Colab for Learning Python & AI in Class (Grade XI)

**Subject:** Informatics · **Class:** XI · **Element:** Algorithms and Programming (AP)
**Allocation:** 2 periods (90–135 minutes) · **Form:** individual or group of 2–3
**Name:** ______________________________  **Class:** __________  **Group:** __________

> **Data rule:** all data in this worksheet is **dummy/fictional** data. Do not replace dummy data with real student names, NIDs, or scores. For school practice, use aggregate or anonymized data, and follow personal data protection policy.

## Objectives

After completing this worksheet, you should be able to:

1. Open and run the template notebook in Google Colab without installing Python on the computer.
2. Load the 120-row dummy data from the public URL (or upload `data-belajar-dummy.csv`).
3. Assess data quality: shape, column names, missing values, and class distribution.
4. Reproduce the workflow: split data into train/test (80/20), train a `LogisticRegression` model, and evaluate accuracy.
5. Test the model on three new profiles and judge whether the predictions make sense.
6. Explain two key numbers—model accuracy and baseline—while upholding data ethics.

## Materials

Download the files below from the article (folder `/files/google-colab/`):

- [`template-notebook-python-ai-id.ipynb`](/files/google-colab/template-notebook-python-ai-id.ipynb) — template notebook (ID version).
- [`template-notebook-python-ai-en.ipynb`](/files/google-colab/template-notebook-python-ai-en.ipynb) — English version of the same template.
- [`data-belajar-dummy.csv`](/files/google-colab/data-belajar-dummy.csv) — 120 dummy rows.

How to open the template:

1. Open [colab.research.google.com](https://colab.research.google.com) and sign in with an approved school Google account.
2. Choose **File → Upload notebook**, then select `template-notebook-python-ai-id.ipynb`.
3. Wait for status **Runtime: CPU** (green connection icon in the top bar).
4. Run cells from top to bottom with the **▶** button next to a cell, or `Command/Ctrl+Enter`.

If your account has not enabled Colab (for example in Workspace for Education), ask the teacher or administrator to enable it.

### Data dictionary for `data-belajar-dummy.csv`

| Column | Content | Example | Note |
|---|---|---|---|
| `siswa_id` | Anonymized student code (not name/NID) | S001 | Text |
| `jam_belajar` | Study hours (decimal) | 5.7 | Number |
| `kehadiran` | Attendance figure (decimal) | 79 | Number |
| `tugas_selesai` | Number of tasks completed (count) | 4 | Number |
| `lulus` | Class target (0 = not graduated, 1 = graduated) | 1 | Binary |

**Data facts:** 120 rows, 5 columns, 0 missing values. Class distribution: 61 rows with `0`, 59 rows with `1`.

---

## Activity 1 — Run the template notebook (±10 minutes)

In the notebook, check the first cell (environment check) and the second cell (load data).

| No | What to find | Expected result |
|---|---|---|
| 1 | Type of the environment-check cell | Python code (not text) |
| 2 | Output of the environment-check cell | Versions of Python, pandas, and scikit-learn printed |
| 3 | Output of the load-data cell | Data shape `(120, 5)` printed |

**Questions:**

1. Why does the text cell not need to be run to load data?
2. What does output `(120, 5)` mean?

---

## Activity 2 — Check data quality (±10 minutes)

Run the data-quality cell, then record your findings in the "Your result" column.

| No | What to find | Expected result |
|---|---|---|
| 1 | Data shape | 120 rows × 5 columns |
| 2 | Column names | `siswa_id`, `jam_belajar`, `kehadiran`, `tugas_selesai`, `lulus` |
| 3 | Missing count | 0 |
| 4 | Class distribution | 61 for `0`, 59 for `1` |

**Question:** Why should you check data quality before training a model?

---

## Activity 3 — Brief exploration (±10 minutes)

Run the exploration cell, then fill in the table.

| No | What to find | Expected result |
|---|---|---|
| 1 | Mean of `jam_belajar` overall | ≈5.09 |
| 2 | Mean of `kehadiran` overall | ≈85.69 |
| 3 | Mean of `tugas_selesai` overall | ≈6.43 |
| 4 | Mean of `jam_belajar` for graduated students | ≈5.62 |
| 5 | Mean of `tugas_selesai` for graduated students | ≈7.64 |

**Question:** What differs between the means for the two classes?

---

## Activity 4 — Split data, train model, evaluate (±35 minutes)

1. Run the split cell, then record: number of train rows (96) and number of test rows (24).
2. Run the train cell, then record the fitted model (`LogisticRegression`).
3. Run the evaluation cell, then fill in the table.

| No | What to find | Expected result |
|---|---|---|
| 1 | Model accuracy | 22 of 24 correct → 0.917 (0,917) |
| 2 | Baseline (majority-class guessing) | 0,625 (15 of 24) |
| 3 | Confusion matrix | `[[9, 0], [2, 13]]` |
| 4 | Prediction for profile (6 hours, 90 attendance, 8 tasks) | Lulus; lulus probability ≈ 0,979 |
| 5 | Prediction for profile (4 hours, 80 attendance, 4 tasks) | Not graduated; lulus probability ≈ 0,001 |
| 6 | Prediction for profile (8 hours, 95 attendance, 9 tasks) | Lulus; lulus probability ≈ 1,000 |

**Questions:**

1. Why is baseline 0,625 not evidence that the model is useless?
2. What does `[[9, 0], [2, 13]]` mean in the context of 24 test rows?

---

## Activity 5 — Reflection and ethics (±10 minutes)

Answer the four questions in the notebook (add a text cell at the last cell).

1. Explain the difference between train data and test data. Why should test data not be used when training the model?
2. Explain two ways to check that the model is useful: accuracy and baseline.
3. What does the lulus probability for the three new profiles mean? Is it a definite conclusion about "new students"?
4. Name two things to do before uploading data containing real names, NIDs, or scores.

---

## Checklist

- [ ] Notebook opened, runtime CPU active.
- [ ] The environment check, load data, data quality, exploration, split, train, evaluation, prediction, and export cells all run without errors.
- [ ] Data used is dummy (120 rows, 5 columns, 0 missing).
- [ ] Evaluation results: accuracy 0,917 (22/24), baseline 0,625, confusion matrix `[[9, 0], [2, 13]]`.
- [ ] Reflection explains test data, baseline, and data ethics.

---
title: "How AI Learns from Data: Simple Supervised Learning for High School Students"
date: 2026-12-22
publishedAt: "2026-12-21T22:49:05Z"
description: "Understanding how AI learns from labeled examples: supervised learning, training and test data, classification vs regression, plus hands-on practice with Teachable Machine and Google Colab."
kelas: "Umum"
elemen: "AD"
topik: ["ai", "machine-learning", "supervised-learning"]
tags: ["informatika-sma", "ai", "machine-learning"]
sumber:
  - nama: "Kemendikdasmen - Buku Teks Informatika SMA"
    url: "https://buku.kemdikbud.go.id/"
    catatan: "official source; verify the AI/Data Analysis chapter in the Grade 11/12 textbook"
  - nama: "Google - Machine Learning Crash Course"
    url: "https://developers.google.com/machine-learning/crash-course"
    catatan: "accessed 2026-12-22; basic supervised learning concepts"
  - nama: "Google - Teachable Machine"
    url: "https://teachablemachine.withgoogle.com/"
    catatan: "accessed 2026-12-22; no-code practice tool"
  - nama: "Google - Colab"
    url: "https://colab.research.google.com/"
    catatan: "accessed 2026-12-22; online Python notebooks"
  - nama: "scikit-learn - official documentation"
    url: "https://scikit-learn.org/"
    catatan: "accessed 2026-12-22; examples in this article verified with scikit-learn 1.10.0"
image: "/images/artikel/cara-ai-belajar-dari-data-supervised-learning/cover.svg"
draft: false
lang: en
---

In the previous article, *Understanding Generative AI*, we looked at AI that can produce text and images. Now the question is more fundamental: **how does AI actually "learn"?** This article dives into one of the most fundamental ideas in the field, *supervised learning*, with a small dataset example and practice you can try at school.

![Illustration: labeled examples go into a model, the model finds patterns, then predicts on new data](/images/artikel/cara-ai-belajar-dari-data-supervised-learning/cover.svg)

## Learning objectives

After reading this article, students should be able to:

- Explain what **learning** means for AI: finding patterns in data rather than memorizing hand-written rules.
- Explain the principle of **supervised learning** using the terms **features** and **labels**.
- Distinguish **training data** from **test data**, and why the split matters.
- Tell **classification** and **regression** apart with everyday examples.
- Explain what **accuracy** means and its limits on a small test set.
- Try building a simple model with **Teachable Machine** (no code) and **Google Colab** (short Python).

## Core concepts

### 1. "Learning" for AI: finding patterns, not memorizing rules

Ordinary programming works with **rules written by humans**:

```text
if attendance < 70% then not passed
if study_hours > 4 then predict high score
```

Machine learning takes a different approach: we **give examples**, and the algorithm **finds the rules itself** from those examples. This is called *machine learning*.

> Analogy: instead of giving a farmer the rule "fruit is ripe if red AND slightly soft", we show 100 photos of ripe fruit and 100 of unripe fruit. The model learns the distinguishing traits on its own.

### 2. Supervised learning: learning from labeled examples

**Supervised learning** is the most common type of learning. Every training example consists of:

- **Features** (input): what is measured. Example: study hours, attendance percentage, average grade.
- **Label** (desired output): the correct answer from an expert. Example: `passed` / `not passed`.

The model is given thousands of (features, label) pairs and then asked to guess the label for features it has never seen. When a guess is wrong, the model's weights are adjusted slightly, over and over, until its guesses improve.

It is called *supervised* because the learning is guided by answer keys, like practice problems with solutions.

### 3. Dataset: training, validation, and test data

A single dataset is not spent entirely on training. The standard practice is to split it:

| Part | Purpose | Typical share |
|---|---|---|
| **Training data** (train) | Used by the model to learn patterns | 60-80% |
| **Validation data** (validation) | Used to pick model settings and control *overfitting* | 10-20% |
| **Test data** (test) | Final exam on data the model has **never seen** | 10-20% |

Why split? Because a model can "memorize" training data. If it is only tested on training data, the result can look perfect while it fails on new data. Test data simulates the real world.

### 4. Classification vs regression

The two most common kinds of supervised learning problems:

| Aspect | **Classification** | **Regression** |
|---|---|---|
| Output | Discrete categories/labels | Continuous numbers |
| Examples | Spam/not spam, ripe/unripe fruit, passed/not passed | House price, tomorrow's temperature, exam score |
| Question | "Which class does this belong to?" | "What is the value?" |

Teachable Machine with images is an example of **classification** (image categories). Predicting a price, on the other hand, would be **regression**.

### 5. Supervised learning workflow

```text
1. Collect labeled data  →  2. Clean & inspect  →  3. Split train/test
        ↓
4. Train model  →  5. Predict on test data  →  6. Measure accuracy
        ↓
7. Improve (features/data/settings)  →  repeat  →  8. Use it if good enough
```

### 6. Accuracy and its limits

**Accuracy** = the percentage of correct predictions.

```text
accuracy = correct predictions ÷ all test data
```

An important warning: high accuracy on **3 test samples** does not prove a model is good. It could be luck. The more varied the test data, the more trustworthy the number. Also, on imbalanced cases (say 95% normal transactions, 5% fraud), accuracy can deceive: a model that always answers "normal" already scores 95% but cannot detect fraud at all.

## Example: a simple dataset

Imagine records of 10 students with two features and one label. `1` = passed, `0` = not yet:

| Study hours | Attendance (%) | Passed? |
|---|---|---|
| 1 | 50 | 0 |
| 2 | 55 | 0 |
| 2 | 65 | 0 |
| 3 | 60 | 0 |
| 3 | 75 | 1 |
| 3 | 80 | 1 |
| 4 | 70 | 1 |
| 4 | 85 | 1 |
| 5 | 90 | 1 |
| 6 | 95 | 1 |

From this table the model can find a rough pattern like "attendance above 70% tends to pass". That pattern is **discovered**, not hand-written.

## Practice 1: Teachable Machine (no code)

1. Open https://teachablemachine.withgoogle.com/ and click **Get Started**.
2. Choose **Image Project** → **Standard image model**.
3. Prepare two classes, for example `Ripe` and `Unripe` (or `Smiling face` and `Serious face`, or another object).
4. Capture samples for each class with a webcam or upload photos. The more varied the examples, the better.
5. Click **Train Model**. The process learns from the examples you gave.
6. Test in the preview panel: show a new image and watch the confidence score of each class.
7. Export the model if needed (**Export Model**) to use it in your own app.

**Discussion question:** what happens if every "Ripe" photo was taken from the same angle, then tested from a different angle? That is an example of data that is not varied enough.

## Practice 2: Google Colab (with code)

Open https://colab.research.google.com/ → **New notebook** → paste the code below → run it (**Shift+Enter**):

```python
from sklearn.model_selection import train_test_split
from sklearn.tree import DecisionTreeClassifier
from sklearn.metrics import accuracy_score

# 1. Data: [study hours, attendance (%)] -> 1 = passed, 0 = not yet
X = [[1, 50], [2, 55], [2, 65], [3, 60], [3, 75],
     [3, 80], [4, 70], [4, 85], [5, 90], [6, 95]]
y = [0, 0, 0, 0, 1, 1, 1, 1, 1, 1]

# 2. Split training and test data
X_train, X_test, y_train, y_test = train_test_split(
    X, y, test_size=0.3, random_state=42)

# 3. Train the model
model = DecisionTreeClassifier(random_state=42)
model.fit(X_train, y_train)

# 4. Test on data the model has never seen
prediksi = model.predict(X_test)
print("Prediksi :", prediksi)
print("Jawaban  :", y_test)
print("Akurasi  :", accuracy_score(y_test, prediksi))

# 5. Try a new student
print("Siswa baru [4 jam belajar, 60% kehadiran] ->", model.predict([[4, 60]]))
```

Output seen when this code runs (verified with scikit-learn 1.10.0):

```text
Prediksi : [1 0 1]
Jawaban  : [1, 0, 1]
Akurasi  : 1.0
Siswa baru [4 jam belajar, 60% kehadiran] -> [0]
```

**Read the result critically:**

- `Prediksi : [1 0 1]` means the model guessed passed, not passed, passed for the **three** test students.
- `Jawaban : [1, 0, 1]` is the real answer key. All match → accuracy `1.0`.
- **But** accuracy 1.0 on only 3 test samples is **not proof of a perfect model**. Try changing `random_state` (for example to `7`) or `test_size`, run again, and compare. You will see the accuracy can change.
- The new student with 4 study hours and 60% attendance is predicted `0` (not passed) by this model. Do you agree? A model is only as good as the data it learned from.

> Colab note: scikit-learn is usually preinstalled. If you get a `ModuleNotFoundError`, run a first cell containing `!pip install scikit-learn` and try again.

![Diagram: the supervised learning flow from labeled data, splitting train/test, training the model, prediction, to accuracy evaluation](/images/artikel/cara-ai-belajar-dari-data-supervised-learning/alur-supervised-learning.svg)

## Common mistakes

- **Testing the model on training data.** The result looks great but is misleading. Always use a separate test set.
- **"The model is 100% accurate, so it is perfect."** On small data that number can be luck. Make the data larger and more varied.
- **Data that lacks variety.** A model trained on fruit photos from one background will fail on another background.
- **Wrong labels.** Mislabeled examples teach the wrong pattern ("garbage in, garbage out").
- **Inferring causation from correlation.** A model finds correlation, not necessarily cause and effect.
- **Imbalanced datasets.** With 90% class A and 10% class B, the model tends to always answer A.

## Short practice

1. For each case, decide **classification** or **regression**: (a) detecting spam email, (b) estimating the price of a used bicycle, (c) detecting whether a plant leaf is sick, (d) forecasting tomorrow's temperature.
2. Write 5 rows of your own toy dataset (3 features + 1 label) for "should I bring an umbrella?"
3. Run the Colab code above with `random_state=7`. Is the accuracy still 1.0? Why is it different?
4. **Class discussion:** which app on your phone do you think uses supervised learning? What are its features and labels?


## Supporting video

[Jenis Machine Learning #1 - Mengenal Supervised Learning | Episode AI #2](https://www.youtube.com/watch?v=dSY3DEFgnwk)

*Access note: An introductory supervised learning video in Indonesian (basic concepts that match this article). The video is in Indonesian but the concept matches. Video checked 2026-12-29, playable via the YouTube player (`youtube-nocookie` privacy domain). Title/channel may change.*

## Check your result

- [ ] I can tell data, label, model, and prediction apart.
- [ ] I understand a real-life supervised learning example.
- [ ] I know data quality affects model results.

## Summary

- AI *learns* by finding patterns in data, not from rules written by humans.
- **Supervised learning** learns from pairs of **features** (input) and **labels** (correct answer).
- Datasets are split into **training**, **validation**, and **test** data so evaluation is honest.
- **Classification** predicts categories; **regression** predicts numbers.
- **Accuracy** measures the percentage of correct predictions, but it must be read critically, especially on small test sets.
- Practice can start with no code (Teachable Machine) or with simple code (Colab + scikit-learn).

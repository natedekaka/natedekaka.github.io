# Worksheet: Grouping Without Labels (Clustering)

**Name:** ______________________  **Class:** __________  **Date:** __________

> All data in this worksheet is **fictional** for practice. Do not enter real names, student IDs, grades, or personal data of classmates into any app.

## A. Observe the data (before any groups exist)

The table below lists 12 fictional students. The columns are only `id`, `study_hours_per_week`, and `attendance_pct`. **There is no label column.**

| ID | Study hours/week | Attendance (%) |
|---|---|---|
| S1 | 1 | 55 |
| S2 | 2 | 60 |
| S3 | 1 | 65 |
| S4 | 2 | 70 |
| S5 | 5 | 80 |
| S6 | 6 | 85 |
| S7 | 5 | 90 |
| S8 | 6 | 95 |
| S9 | 10 | 92 |
| S10 | 11 | 95 |
| S11 | 10 | 98 |
| S12 | 12 | 100 |

1. Without a computer, try grouping these 12 points into 2, 3, or 4 clusters by similarity. Write the members of each group:
   - Group 1: ________________________________________
   - Group 2: ________________________________________
   - Group 3: ________________________________________
2. What was your reason for separating them? ________________________________________
3. Is there a point that sits "in between" and is hard to assign? Which one? ______________

## B. Practice with Orange (Interactive k-Means)

Open [orangedatamining.com](https://orangedatamining.com/) → download & install → launch Orange.

1. **File** widget → load `data-siswa-fiktif.csv`.
2. Connect it to **Educational → Interactive k-Means**.
3. Choose `X = jam_belajar_per_minggu`, `Y = kehadiran_persen`, *Number of centroids* = **3**.
4. Press **Recompute centroids**, then **Reassign membership** repeatedly until no point changes cluster.
5. Record the result:

| Cluster | Members | Approximate centroid | Name you gave it |
|---|---|---|---|
| C0 |  | ( , ) |  |
| C1 |  | ( , ) |  |
| C2 |  | ( , ) |  |

6. Repeat with *Number of centroids* = **2**, **4**, and **5**. What changes? ___________________

## C. Practice with the k-Means + Silhouette Plot widgets

1. **File** → **Unsupervised → k-Means**. Enable **Preprocessing** (normalization).
2. Choose **From X to Y** from 2 to 5 and observe the *silhouette* score.
3. Connect **k-Means → Silhouette Plot** and **k-Means → Scatter Plot**.
4. Fill in the table:

| k | Silhouette | Members per cluster | Does it make sense? |
|---|---|---|---|
| 2 |  |  |  |
| 3 |  |  |  |
| 4 |  |  |  |
| 5 |  |  |  |

5. Which k do you choose? __________ Why? ______________________________________

## D. Interpretation & ethics (class discussion required)

1. Give each cluster a **non-judgmental name** (avoid "lazy", "smart", "failure").
2. Does a cluster mean *cause* (e.g. studying causes attendance to rise)? Explain: ___________
3. A teacher wants to use this result to create a permanent "remedial group". What is the problem? ________________________________________
4. What additional features should be gathered before making any decision? _____________________

## E. Short reflection

- One thing I now understand better about unsupervised learning: ______________________
- One question I still have: _______________________________________

## Teacher's key (brief, for discussion — not the only correct answer)

- With the same initialization and standardization (mean 0, standard deviation 1), k=3 separates S1–S4, S5–S8, S9–S12; centroids ≈ (1.5 h; 62.5%), (5.5 h; 87.5%), (10.75 h; 96.25%). Silhouette ≈ 0.55 (k=2 ≈ 0.20; k=4 ≈ 0.53; k=5 ≈ 0.38). Numbers vary with random initialization.
- Cluster names are interpretive: e.g. "short study & lower attendance", "moderate study & high attendance", "intensive study & very high attendance" — **not** labels of a student's character.
- Ethics points: correlation ≠ causation; clustering is descriptive, not a permanent grading tool; avoid real personal data; check feature bias and each student's context.

*Prepared for Catatan AI dan Informatika Nate · natedekaka.github.io · fictional data, 2026-12-24.*

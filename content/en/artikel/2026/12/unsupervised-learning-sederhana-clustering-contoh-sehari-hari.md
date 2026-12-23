---
title: "Simple Unsupervised Learning: Clustering with Everyday Examples"
date: 2026-12-24
publishedAt: "2026-12-23T23:20:00Z"
description: "A follow-up to supervised learning: understand unsupervised learning and clustering through student, music-genre, and photo examples, plus visual Orange practice, diagrams, videos, and downloadable worksheets."
kelas: "Umum"
elemen: "AD"
topik: ["ai", "machine-learning", "unsupervised-learning", "clustering"]
tags: ["informatika-sma", "ai", "machine-learning", "unsupervised-learning", "clustering", "k-means", "orange", "teachable-machine"]
sumber:
  - nama: "Google for Developers - Clustering overview (Machine Learning)"
    url: "https://developers.google.com/machine-learning/clustering/overview"
    catatan: "definition of clustering as unsupervised learning on unlabeled examples; accessed 2026-12-24"
  - nama: "Google for Developers - Clustering algorithms"
    url: "https://developers.google.com/machine-learning/clustering/clustering-algorithms"
    catatan: "types of clustering and O(n) complexity of k-means; accessed 2026-12-24"
  - nama: "Orange Data Mining - Widget Catalog: k-Means"
    url: "https://orangedatamining.com/widget-catalog/unsupervised/kmeans/"
    catatan: "Fixed / From X to Y, Preprocessing, k-Means++, silhouette; accessed 2026-12-24"
  - nama: "Orange Data Mining - Widget Catalog: Interactive k-Means"
    url: "https://orangedatamining.com/widget-catalog/educational/interactive-kmeans/"
    catatan: "step-by-step educational widget; accessed 2026-12-24"
  - nama: "Orange Data Mining - Widget Catalog: Image Embedding"
    url: "https://orangedatamining.com/widget-catalog/image-analytics/imageembedding/"
    catatan: "turns photos into numeric vectors before clustering; accessed 2026-12-24"
  - nama: "scikit-learn - Clustering documentation"
    url: "https://scikit-learn.org/stable/modules/clustering.html"
    catatan: "technical reference for k-means, k-means++ initialization, and evaluation metrics; accessed 2026-12-24"
  - nama: "Google - Teachable Machine"
    url: "https://teachablemachine.withgoogle.com/"
    catatan: "key contrast: requires labeled classes, so it is supervised learning; accessed 2026-12-24"
image: "/images/artikel/unsupervised-learning-clustering/cover.svg"
draft: false
lang: en
---

Imagine opening a folder of 200 unnamed holiday photos, or a list of 12 students recording only **study hours** and **attendance percentage**—with no "bright", "diligent", or "needs help" column. There is no answer key. Nobody tells you: "this is group A, that is group B".

Yet your eyes still spot patterns: some points sit close together, some photos look alike, some songs share a tempo and mood. **That is unsupervised learning**: AI finds structure in unlabeled data, and **we** decide what to call each group.

This article continues [How AI Learns from Data: Simple Supervised Learning](/en/artikel/2026/12/cara-ai-belajar-dari-data-supervised-learning/). There, the AI learned from examples with an answer key. Now we enter a more open territory—which is exactly what makes it interesting and worth handling carefully.

![Unlabeled points grouped into three colored clusters around three centroids](/images/artikel/unsupervised-learning-clustering/cover.svg)

## Learning goals

After reading and trying this article, you can:

- Tell **supervised** from **unsupervised learning** simply by checking whether labels exist.
- Explain **clustering** and how **K-Means** works (centroids, distance, iteration, convergence).
- Choose the number of clusters `k` using *inertia* and *silhouette*, not just a guess.
- Run visual clustering on fictional data in **Orange**, and explain why **Teachable Machine** is not a clustering tool.
- Name clusters honestly and without judgment, and recognize their ethical limits.

## 1. Continuing supervised learning: what changes without labels?

In [supervised learning](/en/artikel/2026/12/cara-ai-belajar-dari-data-supervised-learning/), every training example comes as a pair: **features + label**. The model learns to predict the label (`spam` / `not spam`, `pass` / `fail`, or an image class in Teachable Machine). The answer key makes evaluation straightforward: right or wrong, then accuracy.

In **unsupervised learning**, **labels are absent**. Only features remain. So the task is not to guess an answer, but to **discover natural groupings** by similarity. This is called **clustering**.

![Comparison of supervised learning with labels and unsupervised learning without labels](/images/artikel/unsupervised-learning-clustering/supervised-vs-unsupervised.svg)

| Aspect | Supervised learning | Unsupervised learning (clustering) |
|---|---|---|
| Data | Features **+ labels** | **Features only**, no labels |
| Core question | "Which known class does this new item belong to?" | "What groups exist inside this data?" |
| Example tasks | Spam classification, grade prediction, object detection | Student segments, song-genre groups, photo groups |
| Evaluation | Against answer keys (accuracy, F1) | Internal metrics (*silhouette*, inertia) + human interpretation |
| Main risk | Memorizing labels / biased labels | Clusters have no "official name"; easy to over-interpret |

> **Terms that often get mixed up:** *Clustering* groups **data points** by similarity. *Classification* assigns new data to **predefined classes**. Both produce "groups", but they differ in whether labels exist from the start. This follows [Google for Developers: Clustering overview](https://developers.google.com/machine-learning/clustering/overview) (accessed 2026-12-24).

## 2. Clustering is all around us

Before opening an app, look at three everyday examples. Notice the common thread: **no labels, but measurable features**.

| Example | Objects | Measured features | Possible groups |
|---|---|---|---|
| **Student grouping** | 12 fictional students | Study hours per week, attendance percentage | Patterns of study habits and attendance |
| **Music genres** | Songs in a playlist | *Tempo* (BPM), *energy*, *danceability*, duration | Fast/energetic vs slow/calm songs |
| **Photo collection** | Photos in a folder | Numeric representation (*image embedding*) of color, texture, shape | Beach, city, or close-up plant photos |

In all three cases, the computer has no idea what "beach" or "chill song" means. It only sees **points in a multi-dimensional space**: two features are easy to draw on a plane, while dozens or hundreds of features can still be compared by distance in exactly the same way.

## 3. How do we measure "similar"?

Clustering needs a definition of **distance** (or similarity). The most common choice for numeric features is **Euclidean distance**—straight-line distance, like a ruler.

Take two students: `S1 = (1 hour, 55%)` and `S2 = (2 hours, 60%)`.

$$d(S1, S2) = \sqrt{(1-2)^2 + (55-60)^2} = \sqrt{1 + 25} = \sqrt{26} \approx 5{,}10$$

Compare with `S4 = (2 hours, 70%)`:

$$d(S1, S4) = \sqrt{(1-2)^2 + (55-70)^2} = \sqrt{1 + 225} = \sqrt{226} \approx 15{,}03$$

S1–S2 is much closer, so S1 is more "similar" to S2 than to S4. That is the heart of clustering.

### Why normalize features?

Here one unit is **hours (1–12)** and another is **percentage (55–100)**. The percentage range is much wider, so without adjustment it can dominate the distance. The standard fix is **standardization** (shift the mean to 0, scale standard deviation to 1) before running K-Means. In Orange, this is the **Preprocessing** option of the *k-Means* widget ([k-Means widget docs](https://orangedatamining.com/widget-catalog/unsupervised/kmeans/), accessed 2026-12-24).

## 4. K-Means: four steps you can explain to a classmate

**K-Means** is the most popular introductory clustering algorithm because its idea is simple and its runtime is linear, `O(n)` in the number of examples ([Google: Clustering algorithms](https://developers.google.com/machine-learning/clustering/clustering-algorithms), accessed 2026-12-24).

1. **Pick `k`** (the desired number of clusters) and place `k` initial centers (*centroids*).
2. **Assign members:** each point joins its **nearest** centroid.
3. **Move centroids:** shift each centroid to the **mean coordinates** of its members.
4. **Repeat steps 2–3** until no point changes cluster (*converged*).

![Four steps of K-Means: pick k, assign members, move centroids, repeat until stable](/images/artikel/unsupervised-learning-clustering/kmeans-langkah.svg)

In Orange, the **Educational → Interactive k-Means** widget lets you press **Recompute centroids** and **Reassign membership** one step at a time, even step backwards with **Step back**—so you see every movement rather than only the final answer.

## 5. Full worked example: 12 fictional students

We use this fictional dataset (not real class data):

| ID | Study hours/week | Attendance (%) | ID | Study hours/week | Attendance (%) |
|---|---|---|---|---|---|
| S1 | 1 | 55 | S7 | 5 | 90 |
| S2 | 2 | 60 | S8 | 6 | 95 |
| S3 | 1 | 65 | S9 | 10 | 92 |
| S4 | 2 | 70 | S10 | 11 | 95 |
| S5 | 5 | 80 | S11 | 10 | 98 |
| S6 | 6 | 85 | S12 | 12 | 100 |

After standardization (hours mean ≈ 5.92, SD ≈ 3.84; attendance mean ≈ 82.08, SD ≈ 15.11) with `k = 3` and a fixed initialization, K-Means converges in **2 iterations** into three clusters of four students each:

| Cluster | Members | Center in original units | Descriptive name (not a judgment!) |
|---|---|---|---|
| C0 | S1, S2, S3, S4 | ≈ (1.5 h; 62.5%) | Short study & lower attendance |
| C1 | S5, S6, S7, S8 | ≈ (5.5 h; 87.5%) | Moderate study & high attendance |
| C2 | S9, S10, S11, S12 | ≈ (10.75 h; 96.25%) | Intensive study & very high attendance |

![Scatter plot of 12 fictional students with three colored clusters and three centroids](/images/artikel/unsupervised-learning-clustering/dataset-siswa-scatter.svg)

Notice two things:

- **Nothing here is right or wrong.** This is not an answer key of "good / bad students"; it is simply three patterns in two numeric columns.
- **Results can change** when initial centroids are chosen at random. That is why Orange offers *k-Means++* and **Re-runs** (try several initializations and keep the best result), as also explained in the [scikit-learn clustering docs](https://scikit-learn.org/stable/modules/clustering.html) (accessed 2026-12-24).

## 6. Choosing `k`: don't just keep adding clusters

As `k` increases, clusters get smaller and points sit closer to their centers. So **inertia** (sum of squared distances to centroids) **always decreases**—that does not mean the result is better. We need another measure: **silhouette**, which compares how close a point is to its own cluster versus the next-nearest cluster. Values near `1` mean clear separation, near `0` mean overlap, and negative values suggest an *outlier*.

For this 12-student dataset (standardized, fixed initialization):

| k | Inertia | Silhouette | Note |
|---|---|---|---|
| 2 | ≈ 6.26 | ≈ 0.20 | Two clusters are too coarse; S5–S8 are "squeezed" |
| **3** | ≈ 1.58 | **≈ 0.55** | **Three clearest patterns, 4 students per cluster** |
| 4 | ≈ 1.23 | ≈ 0.53 | Inertia drops, but one cluster has only 1 point |
| 5 | ≈ 0.92 | ≈ 0.38 | Clusters fragment, silhouette falls |

![Inertia decreasing while silhouette peaks at k=3](/images/artikel/unsupervised-learning-clustering/pilih-k.svg)

**Practical recipe:** combine three things—the *elbow* in inertia, the peak *silhouette*, **and** whether the clusters make sense to humans. The numbers above use a fixed initialization; random initializations can differ slightly. In Orange, *k-Means* with **From X to Y** shows silhouette scores for the range of `k` you choose, and **Silhouette Plot** reveals which points are representative and which are *outliers*.

## 7. Hands-on visual practice: Orange, not Teachable Machine

A common confusion after the Teachable Machine article is: *"Can Teachable Machine group photos without labels?"* **No.** [Teachable Machine](https://teachablemachine.withgoogle.com/) asks you to create classes first (e.g. "rock", "paper", "scissors"), collect examples for each class, then train a classifier. That is **supervised learning**.

For **unsupervised** work, use [Orange Data Mining](https://orangedatamining.com/) (free, visual, no code). The workflows:

```
[File: data-siswa-fiktif.csv] ──▶ [Interactive k-Means] ──▶ [Data Table / Scatter Plot]
[File] ──▶ [k-Means (Preprocessing, From X to Y: 2–5)] ──▶ [Silhouette Plot + Scatter Plot]
```

1. Download the fictional dataset and step-by-step guide in the **Downloads** section below.
2. In **Interactive k-Means**, set `X = jam_belajar_per_minggu`, `Y = kehadiran_persen`, *Number of centroids* = 3. Press **Recompute centroids** then **Reassign membership** until stable; tick **Show membership lines**.
3. In **k-Means**, enable **Preprocessing**, choose **From X to Y** from 2 to 5, compare silhouette scores, then inspect **Silhouette Plot** and **Scatter Plot** for cluster membership.
4. Bonus challenge: click **Randomize** several times. Is the result always identical? If not, that is an important lesson about initialization.

> **Official interface screenshots:** Orange publishes a [Screenshots page](https://orangedatamining.com/screenshots/) and [widget catalog screenshots for every step](https://orangedatamining.com/widget-catalog/educational/interactive-kmeans/). We link directly to the official documentation instead of copying copyrighted screenshots; the interface may change with Orange versions. *(Accessed 2026-12-24.)*

## 8. From 12 students to music genres and photos

The same idea powers the other two examples.

**Music genres.** Gather songs with no genre labels, then extract numeric features such as *tempo*, *energy*, *danceability*, and duration. Two songs close together in feature space tend to share a "feel". Once K-Means finishes, you open each cluster and name it yourself: for example "fast & dense" or "slow & calm". The genre name is **not** machine output—it is human interpretation.

**Photo collections.** Photos are not tables of numbers yet. Orange provides **Image Analytics → Import Images → Image Embedding**, which uses a neural network to turn each photo into a numeric vector (*embedding*); that vector is what **k-Means** groups ([Image Embedding docs](https://orangedatamining.com/widget-catalog/image-analytics/imageembedding/), accessed 2026-12-24). Picture 200 holiday photos automatically splitting into a landscape group, a food group, and an architecture group—without typing a single label.

| Example | Features before clustering | What humans do afterwards |
|---|---|---|
| Students (fictional) | Study hours, attendance | Name the patterns, add context, **never** judge |
| Songs | Tempo, energy, danceability, duration | Listen to samples per cluster and name the genre |
| Photos | *Image embedding* vectors | Review each cluster and name the folder |

## 9. Limits and ethics: a cluster is not a verdict

This is the most important part to bring into the classroom:

1. **Correlation is not causation.** S1–S4 have both low study hours and lower attendance. That does not prove "studying longer raises attendance", nor the reverse; a third factor may be involved (transport, health, family work schedules).
2. **Cluster names are human judgments and can be biased.** Calling a group "lazy" or "troublesome" turns a statistical description into a character verdict. Use neutral, feature-based names.
3. **Clustering is descriptive, not a permanent grading tool.** Do not place students into a fixed "remedial group" based on two features. Add interviews, context, and other relevant data—and practice with **fictional or anonymized data** (see also [Data Privacy & AI](/en/artikel/2026/12/data-privacy-ai-apa-yang-boleh-diunggah-ke-chatgpt/)).
4. **Features determine the outcome.** If the collected features are incomplete or biased, the clusters will be too. Always ask: *"What have we not measured?"*
5. **There is no absolute "accuracy".** Without an answer key, cluster quality is judged by metric consistency **and** the usefulness of the interpretation.

## Learning videos

[StatQuest: K-means clustering (Josh Starmer)](https://www.youtube.com/watch?v=4b5d3muPQmA)

*A widely used visual explanation of K-Means steps, ideal before trying Orange. YouTube, accessed 2026-12-24.*

[Cara Melakukan Clustering K-Means Menggunakan Aplikasi Orange Data Mining (Muhammad Iqbal Fakhrizal)](https://www.youtube.com/watch?v=d_7wJs6LYfs)

*Hands-on K-Means tutorial in Orange, in Indonesian. YouTube, accessed 2026-12-24.*

Additional video links: [Getting Started With Orange 05: Hierarchical Clustering — official Orange Data Mining channel](https://www.youtube.com/watch?v=dJ5z2SRwzgs) (comparison with another clustering method) and [Tutorial Orange #2: Supervised, Unsupervised, dan Reinforcement Learning (Fahmi Noor Fiqri)](https://www.youtube.com/watch?v=0JewtBmYEMg).

## Downloads

| File | Contents |
|---|---|
| [data-siswa-fiktif.csv](/files/clustering/data-siswa-fiktif.csv) | 12 fictional students, unlabeled — ready for Orange |
| [Clustering Worksheet (ID, Markdown)](/files/clustering/lembar-kerja-clustering-id.md) | Manual grouping, Orange practice, ethics discussion, teacher's key |
| [Clustering Worksheet (EN, Markdown)](/files/clustering/clustering-worksheet-en.md) | English version of the worksheet |
| [Panduan cepat Orange k-Means (ID, Markdown)](/files/clustering/panduan-orange-kmeans-id.md) | Step-by-step widget workflow + evaluation tips |
| [Orange k-Means Quick Guide (EN, Markdown)](/files/clustering/orange-kmeans-guide-en.md) | English quick-start guide |

## Class exercises & discussion

1. **Without a computer:** pick 8 points from the 12-student table and make your own 2 clusters. Compare with a classmate—did you use the same reasoning?
2. **Test `k`:** in Orange, run *k-Means* with `k = 2, 3, 4, 5`. Record silhouette and fill the worksheet table. Why is `k = 5` not automatically better?
3. **Explain the difference:** in three sentences, distinguish Teachable Machine from Orange for the task "group holiday photos with no labels".
4. **Practice neutral language:** rewrite the cluster C0 name "lazy students" into a neutral description using only the measured features.
5. **Ethics debate:** a school wants to use clustering on grades to form study groups. Write 3 conditions needed so the result does not harm students.

## Summary

Unsupervised learning works **without an answer key**: clustering groups data by feature similarity, then humans give meaning to the groups. K-Means does this by repeating two moves—assign each point to the nearest centroid, then move centroids to their members' mean—until stable. Choose `k` by combining *inertia*, *silhouette*, and common sense; use Orange to practice visually, and remember that Teachable Machine is actually supervised because it requires labels. Above all: **a cluster is a description, not a verdict**.

## References

- Google for Developers. *What is clustering? (Clustering overview)*. https://developers.google.com/machine-learning/clustering/overview (accessed 2026-12-24).
- Google for Developers. *Clustering algorithms*. https://developers.google.com/machine-learning/clustering/clustering-algorithms (accessed 2026-12-24).
- Orange Data Mining. *k-Means widget*. https://orangedatamining.com/widget-catalog/unsupervised/kmeans/ (accessed 2026-12-24).
- Orange Data Mining. *Interactive k-Means widget*. https://orangedatamining.com/widget-catalog/educational/interactive-kmeans/ (accessed 2026-12-24).
- Orange Data Mining. *Image Embedding widget*. https://orangedatamining.com/widget-catalog/image-analytics/imageembedding/ (accessed 2026-12-24).
- scikit-learn. *Clustering*. https://scikit-learn.org/stable/modules/clustering.html (accessed 2026-12-24).
- Google. *Teachable Machine*. https://teachablemachine.withgoogle.com/ (accessed 2026-12-24).

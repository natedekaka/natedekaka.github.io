# Quick Guide: Clustering in Orange (no code)

**For:** high-school students and beginners who want to try unsupervised learning visually.
**Needs:** Orange Data Mining (free, Windows / macOS / Linux) — https://orangedatamining.com/download/
**Sources accessed:** 2026-12-24.

## 1. Prepare the data

- Download `data-siswa-fiktif.csv` from the article.
- Columns: `id`, `jam_belajar_per_minggu`, `kehadiran_persen`. **No label column.**
- For practice, use **fictional or anonymized data**, never identifiable data of classmates.

## 2. Workflow 1 — See each K-Means step (Educational → Interactive k-Means)

```
[File: data-siswa-fiktif.csv] ──▶ [Interactive k-Means] ──▶ [Data Table]
```

1. Drag a **File** widget onto the canvas and load the CSV.
2. Drag **Educational → Interactive k-Means** and connect **File** to it.
3. Choose `X = jam_belajar_per_minggu` and `Y = kehadiran_persen`.
4. Set *Number of centroids* = 3. Click on the plot to place initial centroids, or use **Randomize**.
5. Tick **Show membership lines** to see each point's nearest centroid.
6. Alternate **Recompute centroids** (move each centroid to the mean of its members) and **Reassign membership** (assign points to the closest centroid). **Step back** undoes a step; **Run** steps automatically.
7. Stop when no point changes cluster (*converged*). **Save Image** exports the diagram as `.svg` or `.png`.

## 3. Workflow 2 — Test the number of clusters k (Unsupervised → k-Means + Silhouette Plot)

```
[File] ──▶ [k-Means] ──▶ [Scatter Plot]
                  └───▶ [Silhouette Plot]
```

1. Switch to **Unsupervised → k-Means**.
2. Enable **Preprocessing** so features with different units are normalized (mean 0, standard deviation 1).
3. Choose **From X to Y** from 2 to 5 to compare *silhouette* scores across k. Or **Fixed** once k is decided.
4. **k-Means++** initialization is more stable than *Random initialization*; raise **Re-runs** if results feel inconsistent.
5. Connect to **Silhouette Plot**: high positive values mean a point fits its cluster; negative values suggest an *outlier*.
6. Connect to **Scatter Plot** and set *Color* = `Cluster` to see the groups.

## 4. How to judge the result (don't rely on one number)

| Question | Tool / method |
|---|---|
| Which k is clearest? | *Elbow* in inertia + peak *silhouette* |
| Are clusters tight and separated? | Silhouette Plot & Scatter Plot |
| Is the result stable? | **Randomize** / change *Re-runs*, compare several runs |
| Do the cluster names make sense? | Human discussion: inspect feature means in **Data Table** |

## 5. Beyond Orange's classroom dataset

- **Music genres / photos:** features are no longer just two numbers. Orange offers **Image Analytics → Import Images → Image Embedding** to turn images into numeric vectors, which **k-Means** can then group. For songs, features can be *tempo*, *energy*, *danceability* (e.g. from a public dataset), then the steps are the same.
- **Teachable Machine is not for clustering:** it asks you to create labeled classes (e.g. "rock", "jazz", "classical") and trains a classifier. That is **supervised learning**, not unsupervised.

## 6. A short ethics note

Clusters **have no ground-truth label from nature**. Calling a group "lazy students" or "bad music" is a human judgment that can be biased. Do not use clustering to punish, permanently label people, or make high-stakes decisions without verification and context.

*Catatan AI dan Informatika Nate · natedekaka.github.io · Orange widget docs accessed 2026-12-24.*

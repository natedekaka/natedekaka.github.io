---
title: "Bias in AI: Why AI Results Can Be Unfair and How to Detect It"
date: 2026-12-22
publishedAt: "2026-12-22T03:23:28Z"
description: "Why AI can be unfair, where bias comes from, case studies on faces, gender, and language, plus simple ways to detect it and classroom activities."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "literasi-ai", "bias-ai"]
tags: ["ai", "literasi-digital", "bias-ai"]
sumber:
  - nama: "Kemendikdasmen - portal resmi"
    url: "https://www.kemdikbud.go.id/"
    catatan: "official source; verify the latest curriculum documents on the portal"
  - nama: "NIST - AI Risk Management Framework"
    url: "https://www.nist.gov/itl/ai-risk-management-framework"
    catatan: "accessed 2026-12-22; AI risk framework including bias and fairness"
  - nama: "UNESCO - Recommendation on the Ethics of Artificial Intelligence"
    url: "https://www.unesco.org/en/artificial-intelligence/recommendation-ethics"
    catatan: "accessed 2026-12-22; international AI ethics principles"
  - nama: "Buolamwini & Gebru - Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification (PMLR 81)"
    url: "https://proceedings.mlr.press/v81/buolamwini18a.html"
    catatan: "2018 primary study; accessed 2026-12-22"
  - nama: "NIST - FRVT Part 3: Demographic Effects"
    url: "https://www.nist.gov/publications/face-recognition-vendor-test-part-3-demographic-effects"
    catatan: "accessed 2026-12-22; evaluation report on demographic effects in face recognition"
  - nama: "Google PAIR - People + AI Guidebook"
    url: "https://pair.withgoogle.com/guidebook/"
    catatan: "accessed 2026-12-22; human-centered AI design guide"
  - nama: "Stanford HAI - AI Index Report"
    url: "https://aiindex.stanford.edu/report/"
    catatan: "accessed 2026-12-22; annual AI progress report, including language gaps"
image: "/images/artikel/bias-dalam-ai-mengapa-hasil-tidak-adil/cover.svg"
draft: false
lang: en
---

In the article *Understanding Generative AI*, we already touched on how AI can be wrong and one-sided. This article goes deeper: **why bias appears, how it shows up in faces, gender, and language, and how we can detect it** in ways that are doable at school.

![Illustration: three different users feed the same AI model, but the outputs and accuracy are not equal; the lower part shows the process of detecting bias](/images/artikel/bias-dalam-ai-mengapa-hasil-tidak-adil/cover.svg)

## Learning objectives

After reading this article, students should be able to:

- Explain what **AI bias** means in their own words, and distinguish it from "evil AI".
- Name the main **sources of bias**: data, labels, metric design, and context of use.
- Analyze **case studies** of bias in face recognition, gender representation, and language.
- Perform **simple detection steps**: test per group, compare results, and check data representation.
- Recognize that bias **cannot always** be removed entirely, but can be reduced and managed.

## Core concepts

### 1. What is AI bias?

**AI bias** is the tendency of an AI system to produce **systematically unfair** results for a particular group, for example because of gender, skin color, language, age, or where someone lives.

Two important points:

1. **Bias does not mean the AI is "evil".** Models have no intent. Bias comes from data, design decisions, and how humans use the system.
2. **Bias is different from random error.** Ordinary errors hit anyone irregularly. Bias means errors that **keep hitting the same group**.

> Analogy: a market scale that always adds 100 grams only for certain buyers. Nobody intended it, but the result is still unfair to those affected.

### 2. Where does bias come from?

A simple chain: **data &#8594; labels &#8594; model &#8594; metrics &#8594; human decisions**.

| Source | Explanation | Example |
|---|---|---|
| **Unrepresentative data** | Certain groups appear too rarely in the training data | Face photos mostly light-skinned men |
| **Subjective labels** | "Correct answers" are set by human judgment that can be biased | A woman's photo rated as "less professional" |
| **Metric design** | Only the average is measured, not per group | 95% overall accuracy, but 60% for one group |
| **Context of use** | A good system used for the wrong purpose | Face scoring used for high-stakes decisions |
| **Historical environment** | Data reflects past injustice | Hiring records that rarely accepted women |

So removing the "gender" column from the data does not make the model neutral. It can still infer gender from names, language, or other patterns (these are called *proxies*).

### 3. Why do models look "neutral"?

Models only optimize the patterns present in the data. If a group appears rarely, the model gets few examples to learn from, so its accuracy for that group tends to be lower. The average number can look good because the large group "covers up" the errors on the small group.

### 4. Impact

AI bias has real consequences when systems are used for high-stakes decisions: hiring, credit scoring, content moderation, law enforcement, and access to public services. That is why UNESCO emphasizes ethical principles such as fairness, transparency, and accountability in AI development.

## Case studies

### Case 1: Face recognition and skin color

The **Gender Shades** study (Buolamwini and Gebru, 2018) evaluated three commercial gender classification systems. The result: error rates were much higher for darker-skinned women, while light-skinned men had very low error. In one of the systems, the error for darker-skinned women reached about 35%, compared with about 1% for light-skinned men.

NIST's face recognition evaluation (*FRVT Part 3*) also found error-rate differences across demographic groups, with patterns that vary by vendor: some groups received higher *false positives*, especially darker-skinned women.

**Lessons:**
- Averages hide gaps.
- Evaluation must be broken down per group, not just overall.
- Unrepresentative training data is the most common root cause.

### Case 2: Gender in translation and images

Try translating gender-neutral sentences from Indonesian into English:

| Indonesian sentence (neutral) | Machine translation that often appears | Stereotype carried along |
|---|---|---|
| "Dokter itu sedang operasi." | "He is operating." | doctor = man |
| "Perawat itu sangat lembut." | "She is very gentle." | nurse = woman |
| "Pilot itu berani." | "He is brave." | pilot = man |

Results differ between services and change over time, so test them yourself. With image models, prompts like "CEO" or "scientist" often produce a majority of one gender or one skin color depending on the model. This is not because the model "hates" anyone, but because the internet data it learned from contains imbalanced patterns.

### Case 3: Languages are not treated equally

Large language models generally work better for languages with lots of data on the internet (English) and worse for languages with little data. Indonesian sits in the middle; regional languages can lag far behind. As a result, AI answers in regional languages are more often grammatically wrong, use the wrong terms, or switch to another language.

The AI Index report from Stanford HAI records this cross-language performance gap as an ongoing issue.

**Lesson:** users who are "less represented" also receive lower-quality service, even though they use the same product.

## How to detect it

![Diagram: four sources of bias flow into an AI model and then into high-stakes decisions; below, a five-step detection cycle: pick groups, balanced test data, measure per group, compare gaps, fix and repeat](/images/artikel/bias-dalam-ai-mengapa-hasil-tidak-adil/alur-deteksi-bias.svg)

Detection steps anyone can take, including students:

1. **Pick the relevant groups.** For example: gender, skin color, language, age, or glasses for face data.
2. **Prepare balanced test data.** Roughly equal numbers per group, from comparable conditions.
3. **Measure per group, not the average.** Compute accuracy (or error counts) for each group.
4. **Compare the gap.** For example: group A 95%, group B 70% &#8594; a 25-point gap is a strong signal.
5. **Test with equivalent inputs.** Sentences of the same length differing by one word; the same prompt with one word swapped ("male doctor" vs "female doctor").
6. **Check the data and documentation.** Who is in the dataset? Who is missing? What does the model card or official documentation say?
7. **Record context and limitations.** A small test is not final proof, but it is enough to raise attention.

## Classroom activities

### Activity 1: Train a model on imbalanced data (Teachable Machine)

1. Make two classes, for example `Pen` and `Bottle`.
2. Capture **60** samples of `Pen` but only **5** samples of `Bottle`.
3. Train, then test both with equal numbers.
4. Discuss: which class is wrong more often? What happens if the data is balanced (say 30 and 30) and retrained?

### Activity 2: Test gender-neutral translation

1. Take 5 gender-neutral Indonesian sentences (doctor, nurse, pilot, teacher, leader).
2. Translate them into English with two different services.
3. Record the pronouns that appear (*he*, *she*, *they*) in a table.
4. Discuss: is the output consistent with stereotypes? Do the two services differ?

### Activity 3: Audit profession images

1. Find AI-generated images for professions: *teacher, leader, farmer, scientist, nurse, athlete* (at least 3 images each).
2. Count the visible gender and skin color composition.
3. Compare with reality in your school and town.
4. Present your findings in one slide.

### Activity 4: Dataset checklist for a school project

For the dataset you use (for example photos of classmates' faces or leaf photos), answer:

- Which groups are **present** in the data? (gender, glasses, skin color, photo background)
- Which groups are **missing** or underrepresented?
- How could that affect the model's predictions?
- What is one improvement you could make this week?

## Brief mitigation

Bias cannot always be removed entirely, but it can be reduced:

- **More diverse data**, with documentation of who is covered.
- **Evaluation per group**, not just averages.
- **Humans in the decision loop** for high-stakes cases.
- **Transparency**: model cards, published limitations.
- **Regulation and ethics**: for example the UNESCO recommendation and the NIST risk framework that emphasize fairness and accountability.

## Common mistakes

- **"AI is neutral because it has no feelings."** Neutral feelings do not mean fair outcomes.
- **"If the data is accurate, the results must be fair."** Data can be accurate yet unrepresentative.
- **"95% accuracy means it is safe for everyone."** An average can hide a group that is far behind.
- **"Just delete the gender column."** Proxies like names or language still carry bias.
- **"Bias is only in images."** Text, voice, translation, and recommendation systems are affected too.

## Short practice

1. Explain in 2 sentences: what is the difference between *random error* and *bias*?
2. Name 3 sources of AI bias and give one example for each.
3. A model has 90% overall accuracy, but group A is 96% and group B is 55%. What should be reported to users?
4. Test the prompts "image of a nurse" and "image of a technician" in one AI image tool (AI search results are fine). Record what you get.
5. In your opinion, should a school use an AI system that is proven biased if it helps 80% of students? Write a short pro and con argument.

## Summary

- AI bias is systematically unfair output for particular groups, not evil intent.
- Main sources: unrepresentative data, subjective labels, wrong metrics, and context of use.
- Case studies in faces, gender, and language show that underrepresented groups receive lower quality.
- Detection starts by measuring **per group**, not the average, and comparing the gaps.
- Mitigation: diverse data, fair evaluation, transparency, and humans in the loop.

## References

- Kemendikdasmen. Official portal. https://www.kemdikbud.go.id/ (accessed 2026-12-22).
- NIST. *AI Risk Management Framework*. https://www.nist.gov/itl/ai-risk-management-framework (accessed 2026-12-22).
- UNESCO. *Recommendation on the Ethics of Artificial Intelligence*. https://www.unesco.org/en/artificial-intelligence/recommendation-ethics (accessed 2026-12-22).
- Buolamwini, J. and Gebru, T. *Gender Shades: Intersectional Accuracy Disparities in Commercial Gender Classification*. PMLR 81, 2018. https://proceedings.mlr.press/v81/buolamwini18a.html (accessed 2026-12-22).
- NIST. *Face Recognition Vendor Test (FRVT) Part 3: Demographic Effects*. https://www.nist.gov/publications/face-recognition-vendor-test-part-3-demographic-effects (accessed 2026-12-22).
- Google PAIR. *People + AI Guidebook*. https://pair.withgoogle.com/guidebook/ (accessed 2026-12-22).
- Stanford HAI. *AI Index Report*. https://aiindex.stanford.edu/report/ (accessed 2026-12-22).

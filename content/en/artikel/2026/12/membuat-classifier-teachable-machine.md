---
title: "Building a Simple Classifier with Teachable Machine (Classroom Practice)"
date: 2026-12-22
publishedAt: "2026-12-22T13:17:50Z"
description: "A step-by-step tutorial for building an image, audio, or pose classifier with Teachable Machine, plus project ideas, a worksheet, a rubric, and tips for grades X–XI."
kelas: "Umum"
elemen: "AI-Umum"
topik: ["ai", "machine-learning", "literasi-ai", "teachable-machine"]
tags: ["ai", "machine-learning", "teachable-machine", "kelas-x", "kelas-xi", "informatika-sma", "literasi-digital"]
sumber:
  - nama: "Teachable Machine - GitHub README (Google Creative Lab)"
    url: "https://github.com/googlecreativelab/teachablemachine-community"
    catatan: "official project documentation; accessed 2026-12-22"
  - nama: "Experiments with Google - Teachable Machine"
    url: "https://experiments.withgoogle.com/teachable-machine"
    catatan: "official experiment page; accessed 2026-12-22"
  - nama: "TensorFlow.js"
    url: "https://www.tensorflow.org/js"
    catatan: "official documentation; accessed 2026-12-22"
  - nama: "Google - Machine Learning Crash Course"
    url: "https://developers.google.com/machine-learning/crash-course"
    catatan: "official machine learning fundamentals course; accessed 2026-12-22"
image: "/images/artikel/membuat-classifier-teachable-machine/cover.svg"
draft: false
lang: en
---

You can train a model to recognize organic vs inorganic waste, read hand gestures, or tell a clap from a bell — without writing a single line of machine learning code. In one class session, students can have a working model they can test.

The tool: **Teachable Machine**, a free web tool from Google Creative Lab for training image, sound, and pose models right in the browser. Under the hood is TensorFlow.js, a machine learning library for JavaScript.

But a good result is not about clicking "Train". The key is data quality, honest testing, and the ability to explain why a model can be wrong. This article walks you through it step by step, with project ideas, a worksheet, a rubric, and tips for grades X–XI.

![Illustration: Teachable Machine interface with a camera capturing an apple and a bottle, class panel for organic, inorganic, other, plus train and export buttons](/images/artikel/membuat-classifier-teachable-machine/cover.svg)

## Learning goals

After this practice, students should be able to:

- Explain what a classifier is and its components: classes, examples, labels, scores.
- Train an image, audio, or pose model with Teachable Machine.
- Test the model on new examples it has never seen.
- Explain why data quality and variety determine the result.
- Design and present a small classification project.
- Use AI safely, honestly, and ethically.

## Core concepts

### 1. What is a classifier?

A **classifier** is a model that chooses one category out of several options. Its input can be an image, sound, or pose; its output is a label and a confidence score.

Examples:

- Email: spam or not spam.
- Photo: mask or no mask.
- Pose: rock, paper, or scissors.
- Sound: clap, bell, or silence.

A classifier does not "know" what waste or scissors mean. It learns from labeled examples, then finds patterns that separate the classes.

### 2. What is Teachable Machine?

According to the project's documentation, Teachable Machine is a web-based tool that makes creating machine learning models fast, easy, and accessible for everyone. You train a computer to recognize images, sounds, and poses without writing any ML code. The models you make can be used in your own projects, sites, or apps.

Important note: this is a Google Creative Lab experiment, not an official Google product. Its features and interface may change. That is why this article teaches principles that last, not button memorization.

<video controls muted loop playsinline preload="metadata" poster="/images/artikel/membuat-classifier-teachable-machine/demo-gather.webp" style="width:100%; max-width:720px; display:block; border-radius:12px; margin:0 auto;">
  <source src="/images/artikel/membuat-classifier-teachable-machine/demo-teachable-machine.mp4" type="video/mp4">
  Your browser does not support the HTML5 video player. <a href="/images/artikel/membuat-classifier-teachable-machine/demo-teachable-machine.mp4">Download the demo video</a>.
</video>

*Demo video: the Teachable Machine interface, converted from the official animation in the [Teachable Machine Community](https://github.com/googlecreativelab/teachablemachine-community) repository. Source: Google Creative Lab · repository license: Apache-2.0 · accessed 2026-12-22.*

### 3. Three project types

| Type | Input | Good for | Practice note |
|---|---|---|---|
| **Image** | Camera or image files | Objects, waste, leaves, fruit | Background and lighting must vary |
| **Audio** | Microphone or sound files | Claps, bells, words, instruments | Record in a reasonably quiet space |
| **Pose** | Camera | Hand gestures, posture, exercise | One person, stable camera distance |

Choose the type that fits the question, not the most advanced one.

### 4. Practice vocabulary

| Term | Simple meaning |
|---|---|
| **Class** | A category you want to separate, e.g. "organic" |
| **Sample** | One example uploaded or recorded |
| **Label** | The class name for an example |
| **Training** | The process of a model learning from examples |
| **Testing** | Checking the model with new examples |
| **Confidence** | The model's confidence score, not a guarantee of correctness |
| **Data bias** | Examples that do not represent reality |
| **Overfitting** | The model memorizes training examples but fails on new data |

### 5. Why data quality matters more than data quantity

Adding 100 identical photos does not help much. What helps is **variety**:

- Different objects within the same class.
- Different backgrounds.
- Different distances, angles, and lighting.
- Different hands or people.

If every "mask" photo is taken in one room, the model may learn the room instead of the mask. If there is no "not waste" class, the model is forced to put every object into one of the existing classes.

Rules of thumb:

- Start with 30–50 examples per class for a demo; 100+ if you want more stability.
- Keep class sizes reasonably balanced.
- Include an "other" or "none" class for things that are not the object.
- Keep **10–20 test examples outside Teachable Machine** (do not upload them) to check the model honestly later.

![Comparison: bad data uses the same background and angle so the model memorizes the background; good data is varied, balanced, and includes an other class](/images/artikel/membuat-classifier-teachable-machine/data-bagus-vs-jelek.svg)

### 6. The practice flow

1. **Set the question**: what are you trying to separate?
2. **Collect data**: varied, balanced, correctly labeled.
3. **Train**: click Train and watch.
4. **Test**: new examples, harder conditions.
5. **Improve or export**: add data, then use it.

![Diagram of five practice steps in 60 minutes: question, data, train, test, improve and export](/images/artikel/membuat-classifier-teachable-machine/alur-praktik.svg)

## Practice: step-by-step tutorial

> Button names may change slightly with updates. Look for the same function if the interface looks different.

[Teachable Machine 2.0: Making AI easier for everyone](https://www.youtube.com/watch?v=T2qQGqZxkD0)

*Official intro video: Google via YouTube, 2:09. Accessed 2026-12-22. The interface shown may differ from the current version.*

### Preparation

- Laptop/Chromebook + camera and microphone (or existing image/sound files).
- A modern, up-to-date browser.
- Internet access to open the tool.
- 3–5 kinds of objects, several backgrounds, and enough light.
- Parent/school permission if recording students. Prefer recording **objects or hands**, not faces.
- Worksheet (below) and groups of 3–4.

### Step 1: Open Teachable Machine

Go to `https://teachablemachine.withgoogle.com/` and choose **Get Started**.

### Step 2: Choose a project type

Choose **Image Project**, **Audio Project**, or **Pose Project** depending on your goal. For a first class, **Image Project** is easiest.

If an image model option appears, choose the standard one first. Experiment with other options after the first model works.

### Step 3: Define the classes

Rename **Class 1**, **Class 2**, and so on. Example for a waste project:

- `organic`
- `inorganic`
- `other`

Class naming rules:

- Specific and mutually exclusive.
- Do not use "not X" as the only distinction.
- At most 3–4 classes for a first practice.

### Step 4: Collect samples

Use **Webcam** to record directly or **Upload** to add files.

For each class:

- Record 5–10 seconds while rotating the object, changing distance, and switching backgrounds.
- Repeat under several lighting conditions.
- Make sure the same object appears with enough variation.

Avoid:

- All samples from one background.
- One class far smaller than another.
- Recording classmates without permission.
- Uploading personal photos or confidential documents.

![Teachable Machine interface still: image sample panels for two classes, the Hold to Record button, and the Training and Preview panels](/images/artikel/membuat-classifier-teachable-machine/demo-gather.webp)

*Official demo still: step 1, gathering image samples. Source: [Teachable Machine Community](https://github.com/googlecreativelab/teachablemachine-community), Google Creative Lab · repository license: Apache-2.0 · accessed 2026-12-22.*

### Step 5: Train the model

Click **Train Model**. Wait until it finishes and do not switch tabs. If there is an error, check that every class has enough samples.

![Teachable Machine interface while training: the Training button running with progress, two classes filled with dozens of image samples](/images/artikel/membuat-classifier-teachable-machine/demo-train.webp)

*Official demo still: step 2, training the model. Source: [Teachable Machine Community](https://github.com/googlecreativelab/teachablemachine-community), Google Creative Lab · repository license: Apache-2.0 · accessed 2026-12-22.*

### Step 6: Test in the preview

This is the most skipped part. Test with new objects, not the ones used for training.

Record in a table:

| Test object | True class | Model prediction | Score | Correct? |
|---|---|---|---|---|
|  |  |  |  |  |

Also test hard conditions: dim light, far distance, new background, similar objects.

### Step 7: Improve

If the model is wrong:

- Add variety to the class that fails most.
- Reduce classes that are too similar.
- Add an "other" class.
- Do not just add the same example over and over.

Train and test again. One targeted fix is more useful than ten random samples.

### Step 8: Export the model

Click **Export Model**. Choose **TensorFlow.js**, then follow the instructions to upload and get a model link. Save the link in your worksheet.

For advanced use, the model can be downloaded and run yourself with TensorFlow.js. For class practice, share the link so classmates can test it.

![Teachable Machine interface after training: the Preview panel with camera and output scores, plus the Export Model button](/images/artikel/membuat-classifier-teachable-machine/demo-export.webp)

*Official demo still: step 3, previewing and exporting the model. Source: [Teachable Machine Community](https://github.com/googlecreativelab/teachablemachine-community), Google Creative Lab · repository license: Apache-2.0 · accessed 2026-12-22.*

### Step 9 (optional): Use it on a web page

The snippet from the export panel can be pasted into a simple HTML file. This is great for showing that the model can run outside Teachable Machine.

### Step 10: One-minute presentation

Each group presents:

1. The question they wanted to answer.
2. Classes and number of samples.
3. Test results: how many correct, how many wrong.
4. The most common error and how they fixed it.
5. One ethical question that came up.

### If there is no camera

Use **Upload** with a set of images prepared by the teacher (for example cards with fruit, leaves, or waste). For audio, use sound files recorded on a phone. For pose, use one short video played repeatedly. The practice still works without a webcam.

## Project ideas

### 10 quick ideas

| Project | Type | Level | Critical question |
|---|---|---|---|
| Waste sorter | Image | Beginner | Is the model recognizing the object or the background? |
| Rock-paper-scissors | Pose | Beginner | Are left and right hands recognized equally? |
| Clap vs bell detector | Audio | Beginner | How far can the microphone hear? |
| Leaf identifier | Image | Intermediate | Are the classes clear without scientific names? |
| Ripe vs unripe fruit | Image | Intermediate | Does lighting color affect the result? |
| Class signal: focused vs noisy | Audio | Intermediate | Is this comfortable for every student? |
| Sitting posture | Pose | Intermediate | Does the camera record faces? Can it avoid them? |
| Hand gesture for volume | Pose | Intermediate | Is the model fair across different people? |
| Book page detector | Image | Beginner | Does it read the text rather than memorize the desk? |
| Virtual instrument | Audio | Intermediate | Does background noise interfere? |

![Six project idea cards: waste sorter, rock-paper-scissors, class signal, leaf identifier, ripe fruit, and sitting posture](/images/artikel/membuat-classifier-teachable-machine/ide-proyek.svg)

### Project recipe A: Waste sorter

- **Question**: can the model distinguish organic waste, inorganic waste, and non-waste?
- **Classes**: `organic`, `inorganic`, `other`.
- **Data**: 60 examples per class, different table/canteen/bin backgrounds.
- **Test**: new objects, clear plastic, wet paper, dark background.
- **Extension**: connect it to a simple web app that suggests a bin.
- **Ethics**: do not make the model the only judge; explain its limits.

### Project recipe B: Rock-paper-scissors

- **Question**: can the model recognize three hand gestures and "no hand"?
- **Classes**: `rock`, `paper`, `scissors`, `none`.
- **Data**: 50 examples per class, two different people, 1–2 meters, different backgrounds.
- **Test**: left hand, long sleeves, dim light.
- **Extension**: build the scoring rules in an HTML page; the model is only the input.
- **Ethics**: the game must be fair across skin tones and hand sizes. Test and document bias.

### Project recipe C: Classroom sound signal

- **Question**: can the model distinguish a clap, a bell, and normal classroom noise?
- **Classes**: `clap`, `bell`, `classroom-noise`.
- **Data**: record in the same room under noisy and quiet conditions.
- **Test**: another room, a different number of students.
- **Extension**: show a visual signal, not a shaming sound.
- **Ethics**: do not record conversations; record short clips only and delete them after practice.

## Practice worksheet

```text
TEACHABLE MACHINE WORKSHEET
Name: ____________________  Group: ____________________
Grade: ___________________  Date: _____________________

1. QUESTION
   What do you want to distinguish?

2. CLASSES
   - ____________________  samples: ____
   - ____________________  samples: ____
   - ____________________  samples: ____

3. TEST DATA OUTSIDE TM (10–20 examples)
   - Special conditions tested: ______________________________

4. TEST RESULTS
   Correct: ____   Wrong: ____
   Most common error: ____________________________________

5. IMPROVEMENT
   What did you change? __________________________________
   Result after the fix: _________________________________

6. ETHICS
   Were people on camera? Was there permission? ____________
   What data should not be recorded? ______________________

7. CONCLUSION
   This model can be used for ______________________________
   But it cannot yet be used for ___________________________
```

## Assessment rubric

| Criterion | Developing | Proficient | Advanced |
|---|---|---|---|
| **Data quality** | Few examples, little variation | Classes reasonably balanced, some variation | Variation is planned deliberately and documented |
| **Model function** | Model often wrong / cannot be tested | Model runs and is tested | Tested on new data, results recorded per class |
| **Concept explanation** | Names features without reasons | Explains classes, data, and predictions | Explains errors, data bias, and model limits |
| **Improvement** | No iteration | One improvement | Improvements based on evidence of errors |
| **Ethics & collaboration** | Ignores permission or task sharing | Permission and task sharing present | Considers privacy, fairness, and impact |
| **Presentation** | Incomplete | Communicates results | Communicates results, limits, and next questions |

## Troubleshooting

| Symptom | Likely cause | Fix |
|---|---|---|
| All predictions fall into one class | Imbalanced data / classes too similar | Balance data, make classes distinct |
| High training accuracy, fails in use | Overfitting / same background | Add background and object variation |
| Model recognizes the background, not the object | All samples share one background | Change backgrounds deliberately |
| Camera does not appear | Browser permission / insecure site | Allow camera; open via HTTPS |
| Audio is always wrong | Noise / changing microphone distance | Record more varied clips, reduce noise |
| Pose keeps disappearing | Too far, too dark | Move camera closer, light the room |
| Prediction is overconfident but wrong | A score is not a guarantee | Test more, do not trust the score alone |

## Ethics, privacy, and safety

- **Permission**: do not record a friend's face or voice without consent. Prefer objects or hands.
- **Minimal data**: record only what you need, delete it after practice.
- **Do not upload** school documents, ID cards, grades, or other people's photos.
- **Do not claim**: this simple model is not a medical tool, not a person rater, and not scientific proof.
- **Bias**: the model may work better for certain skin tones, lighting, or backgrounds. Test and document it.
- **Human decision**: the model only gives a signal; teachers and students still decide.
- **Copyright**: use your own images or clearly licensed ones.

## Practice and reflection

1. Name one thing a classifier can do that a chatbot cannot.
2. Name one thing a chatbot can do that a classifier cannot.
3. Why can a model that is accurate on training data fail in a real classroom?
4. How do you test a model without adding data to Teachable Machine?
5. What is one decision in your project that should never be handed to a model?

## Summary

- A classifier chooses a category; Teachable Machine trains one from examples, without ML code.
- Image, audio, and pose each have different data challenges.
- Data variety, class balance, and an "other" class matter more than simply adding samples.
- Test with new data outside the tool, not just training data.
- Record errors, fix based on evidence, and repeat.
- A simple model is not scientific proof and not a replacement for human decisions.

## References

- Google Creative Lab. *Teachable Machine Community* (README). https://github.com/googlecreativelab/teachablemachine-community (accessed 2026-12-22).
- Experiments with Google. *Teachable Machine*. https://experiments.withgoogle.com/teachable-machine (accessed 2026-12-22).
- Google. *TensorFlow.js*. https://www.tensorflow.org/js (accessed 2026-12-22).
- Google. *Machine Learning Crash Course*. https://developers.google.com/machine-learning/crash-course (accessed 2026-12-22).

---
title: "Reinforcement Learning: AI That Learns from Reward (with Game Analogy)"
date: 2026-12-24
publishedAt: "2026-12-24T00:05:00Z"
description: "A follow-up to supervised learning: understanding reinforcement learning through game/score analogies, real-world AlphaYouTube examples, and interactive class activities with SVG, videos, and downloadable worksheets."
kelas: "Umum"
elemen: "AD"
topik: ["ai", "machine-learning", "reinforcement-learning", "reward"]
tags: ["informatika-sma", "ai", "machine-learning", "reinforcement-learning", "reward", "alphago", "game", "trial-and-error"]
sumber:
  - nama: "DeepMind - AlphaGo"
    url: "https://deepmind.google/research/alphago/"
    catatan: "AlphaGo defeated world Go champion; RL demonstration; accessed 2026-12-24"
  - nama: "OpenAI Spinning Up - Reinforcement Learning Intro"
    url: "https://spinningup.openai.com/en/latest/spinningup/rl_intro.html"
    catatan: "basic RL concepts: agent, environment, reward, policy; accessed 2026-12-24"
  - nama: "Google for Developers - Machine Learning Crash Course"
    url: "https://developers.google.com/machine-learning/crash-course"
    catatan: "supervised, unsupervised, and reinforcement learning approaches; accessed 2026-12-24"
  - nama: "arXiv:1812.02353 - Top-K Off-Policy Correction for a REINFORCE Recommender System"
    url: "https://arxiv.org/abs/1812.02353"
    catatan: "RL applications in YouTube recommender system; accessed 2026-12-24"
  - nama: "Orange Data Mining - Widget Catalog"
    url: "https://orangedatamining.com/widget-catalog/"
    catatan: "visualization reference if needed; accessed 2026-12-24"
image: "/images/artikel/reinforcement-learning/cover.svg"
draft: false
lang: en
---

Reinforcement Learning (RL) is **a continuation** of supervised learning and unsupervised learning—but with a very different mechanism. While in supervised learning AI learns from examples that already have an **answer key**, and in unsupervised learning AI **finds groups** without labels, in RL, AI **learns from the results**—good or bad—from each of its actions.

This article continues [Simple Unsupervised Learning: Clustering with Everyday Examples](/en/artikel/2026/12/unsupervised-learning-sederhana-clustering-contoh-sehari-hari/). In the previous article, we explored structure in unlabeled data. Now we enter a territory where AI **tries, gets reward, and improves** its strategy.

![AI learns through trial-and-error with reward/penalty, like a game player seeking the highest score](/images/artikel/reinforcement-learning/cover.svg)

## Learning goals

After reading and trying this article, you can:

- Tell **supervised**, **unsupervised**, and **reinforcement learning** apart simply by checking the mechanism: labels, no labels, or reward signals.
- Explain the **agent, environment, state, action, reward, policy, and return** concepts within one RL interaction cycle.
- Analyze the **AlphaGo** real-world case as the most famous RL example that made AI capable of creating creative moves.
- Explain the **"training runner" analogy** as an intuitive understanding of how RL maximizes cumulative return.
- Recognize RL ethical limits: unexpected behavior can emerge if reward is not carefully designed.

## 1. From Supervised & Unsupervised to Reinforcement Learning

In [supervised learning](/en/artikel/2026/12/cara-ai-belajar-dari-data-supervised-learning/), every training example comes as a **features + label** pair. The model learns to predict the correct label (`spam` / `not spam`, `pass` / `fail`). The answer key makes evaluation straightforward: right or wrong, then accuracy is computed.

In [unsupervised learning](/en/artikel/2026/12/unsupervised-learning-sederhana-clustering-contoh-sehari-hari/), **labels are absent**. Only features exist. So the AI's task is not to guess an answer but to **find natural groupings** by similarity. This process is called **clustering**.

In this article, we enter **reinforcement learning (RL)**. Its mechanism:

- **No answer key given from the start.**
- **No "groups" to find.**
- **Only an agent** that interacts with an **environment** and receives a **reward signal** after each action.

> **Often-confused terms:** *Reward* is a numeric signal (typically +1, 0, -1) that tells the agent how "good" or "bad" its action was in the current state. *Return* is the **cumulative sum of rewards** from start to end of an episode. *Policy* is the **strategy** the agent uses to select actions in each state. Definitions follow [OpenAI Spinning Up: RL Intro](https://spinningup.openai.com/en/latest/spinningup/rl_intro.html) (accessed 2026-12-24).

## 2. Four Pillars of Reinforcement Learning

Every RL interaction cycle relies on four interrelated components. Visualization is available in the diagram below.

![Trial-and-error loop: agent-interaction-reward](/images/artikel/reinforcement-learning/rl-loop-v2.svg)

### A. Agent

This is the **learner** or **decision-maker**. The agent makes decisions: at each step, it chooses an **action** to take based on the **state** it currently sees.

- Real example: **AlphaGo** is the agent. At each turn, it decides which Go stone placement.
- Everyday example: a robot finding a path, AI watching a video and choosing the next video.

### B. Environment

This is the **world** around the agent. The environment is where the agent lives and moves. It changes when the agent acts, but may also change on its own (random, opponent, physics).

- Real example: The **Go board**, Go rules, and human opponent are the environment for AlphaGo.
- Everyday example: video game, robot simulation, recommendation app.

### C. State (S)

State is the **complete** (or partial) world condition seen by the agent at a given time. State answers the question: *"What is the current condition?"*

- Example: In AlphaGo, state is the position of all stones on the board plus whose turn it is.
- Everyday example: In a racing game, state is the vehicle position, speed, and distance to the finish line.

### D. Action (A)

This is the **action** taken by the agent at each state. Action can be **discrete** (choose A, B, C, D) or **continuous** (e.g., move robot arm to coordinates x=5, y=3).

- Example: AlphaGo chooses box A1, A2, etc. until the board is full.
- Everyday example: AI chooses "play again", "next video", "buy item" inside a game.

After the agent chooses an action, the environment responds with a new state and **reward**.

### E. Reward (R)

This is the **primary signal** in RL. Reward is a number (usually +1, 0, -1) given by the environment to the agent after it takes an action. Reward tells the agent: *"This action was good!"* (positive), *"This action was bad!"* (negative), or *"No change."* (zero).

- **Positive (+1):** "Cleared obstacle", "won", "got points".
- **Negative (-1):** "Injured", "lost", "penalty".
- **Zero (0):** "Halfway", "nothing happened".

> **Important:** Reward **is not** just "right/wrong" like in supervised learning. It is an **evaluation value** showing how close the agent is to its goal. Example: In Atari games, "destroying a box" might be +5, "getting hit by opponent" might be -10, "just playing" might be 0. The goal is to **maximize total reward** (return), not just guess the correct answer.

### F. Policy

Policy is the **rule or strategy** the agent uses to choose an action in each state. Policy can be **deterministic** (always choose the same action in the same state) or **stochastic** (has a probability of choosing each action).

- General notation: ![\\pi(a|s)](https://spinningup.openai.com/en/latest/_images/math/89757355805c4084ac93610e9581c060f2e61610.svg) means "probability of taking action `a` in state `s`".
- Example: AlphaGo's initial policy might "randomly choose a box", then after thousands of games, the policy changes to "choose the center box first, then expand to the sides".

Every time the agent receives a reward, its policy is **updated** (usually via learning algorithms like Q-Learning, Policy Gradient, PPO, etc.) so that the same or similar action is more likely to produce a positive reward next time.

### G. Return

Return is the **cumulative total of rewards** the agent receives from the start of an episode until it ends. Mathematical notation:

$$G_t = R_{t+1} + \gamma R_{t+2} + \gamma^2 R_{t+3} + \dots$$

Where **\gamma (gamma)** is the **discount factor** (0 < \gamma ≤ 1) that makes future rewards "less valuable" than present rewards—just like money now is more valuable than money tomorrow.

**RL goal:** Find a policy that produces the **highest return** (or at least as high as ever achieved). That's why we often hear: *"AI that learns to maximize cumulative reward"*.

> **Why have \gamma?** If there were no discount factor, and the episode runs forever, total reward could rise to infinity (not convergent). The \gamma factor makes total reward convergent to a finite value, and more aligns with human intuition: "points now are more valuable than points after 100 more steps".

> **Practical note:** In deep RL implementation, \gamma is usually set to 0.99 or 0.999, meaning a reward 100 steps in the future is only worth about 37% of the current reward ($0.99^{100} \approx 0.37$).

## 3. Real-World Example: AlphaGo & The Birth of AI Creativity

AlphaGo is the **most famous Reinforcement Learning** example, and also why RL is so interesting. Its story combines several AI ideas at once.

### A. The Go Problem Before AlphaGo

The Chinese/Korean/Japanese game **Go** is **prodigiously complex**. Go possible board positions curve:

- **Chess:** about $10^{120}$ possible positions.
- **Go:** about $10^{170}$ positions—**a googol times more complex** than chess.

For decades, the best computer programs only achieved **human amateur level**. Standard AI methods (decision tree search) failed because there were too many combinations, and they **lacked human creativity**.

### B. How AlphaGo Worked

DeepMind built AlphaGo with a **combined approach**:

1. **Phase 1: Supervised Learning (Initial)**
   - AlphaGo learned from **thousands of professional matches** (professional Go games).
   - The AI learned human move patterns: "when to control the center", "when to attack the edges", etc.
   - After this phase, AlphaGo could already play against human beginners, and some intermediate players.

2. **Phase 2: Reinforcement Learning (Main Phase)**
   - AlphaGo **played against itself thousands of times** (**self-play**).
   - Every time AI won → **+1 reward**.
   - Every time AI lost → **-1 reward**.
   - Every time draw → **0 reward**.
   - With this reward, AlphaGo **refined its own strategy** without further human assistance.
   - This process continued until AlphaGo could **create new moves** never made by humans.

3. **Phase 3: Distillation (Optional)**
   - The best policy from RL was filtered and used to train a faster model, executable on less hardware.

### C. The Result: Move 37 & Move 78

When pitted against human champion **Lee Sedol** in 2016:

- **Game 2:** AlphaGo played **Move 37**—a move with **1 in 10,000 chance** of being used by human players. This pivotal and creative move later proved the **key to AlphaGo's win** and elicited the admission from pro: *"Up to now, I believe AlphaGo is creative."* — **Lee Sedol**.

- **Game 4:** Lee Sedol played **Move 78**—known as *"God's Touch"*. This move also has very small chance of being used, and actually helped Sedol win one game.

Both prove that **RL can make AI "think" in unexpected human ways**, because it is only trained via reward, not based on "human conventions".

> **Note:** AlphaGo combines **supervised learning** (initial phase from professional data) and **reinforcement learning** (main self-play phase). In the simple example in this article we focus on the *self-play* RL phase in Phase 2, where AI **learns from trial-and-error without human answer keys**.

## 4. Simple Analogy: "Training Runner"

Imagine a **runner** training for a race:

1. Every time the runner **clears an obstacle**, they get **+1 point** (positive reward). The runner will remember the path and **often clear that obstacle again**.
2. Every time the runner **gets injured** (trips, falls), they get **-1 point** (negative reward) and must **start that section over**.
3. **Every training day**, the runner **tries various routes**, remembers which gives points, then **trains routinely** until finding the best path (optimal policy).

Every day of training, the runner **maximizes total points** (return). That's exactly how RL works—just replace "runner" with "AI", "route" with "action", and "points" with "reward".

| RL Component | Runner Analogy |
|---|---|
| **Agent** | The runner |
| **Environment** | The race landscape (obstacles, ground, weather) |
| **State** | Current condition: "there's an obstacle 5 meters ahead, slight left dip" |
| **Action** | Choose: "jump", "jump left", "jump right", "run straight" |
| **Reward** | +1 = cleared obstacle, -1 = experienced fall, 0 = no obstacle |
| **Policy** | Runner's strategy: "always jump when there's an obstacle ahead", "roughly 3 jumps then go straight" |
| **Return** | Total points throughout the training session |
| **\gamma (gamma)** | The farther the obstacle, the "less valuable" the point for today's planning |

## 5. Class Activity: "Simple Game"

**Setup:** Teacher prepares small cards with 4 options (A, B, C, D). Each group (3–4 students) gets 1 card. Scores start at 0.

**Flow:**

1. **Round 1:** Group chooses an answer. Correct → **+5 points** (positive reward). Wrong → **0 points** (no strategy change).
2. **Round 2:** Group can **change strategy** (e.g., "how you answer"). If correct again → **+3 points** (reward increases). Wrong → **-1 point** (penalty—strategy not good).
3. **Round 3:** Group chooses final strategy. If correct → **+5 points**. Wrong → **-2 points** (penalty larger because already knew).

**Teacher's note:** Record each group's score on the board. After 3 rounds, ask:

1. **"Which strategy was most successful? Why?"** (Must refer to reward/penalty received each round.)
2. **"Did any group change how they chose answers between rounds? Why?"** (This is similar to how AI updates its policy every time reward is received.)
3. **"If you were the AI, what would your 'policy' be now?"** (Must explain the strategy giving highest return.)

**Ethics discussion brief:** *"If round 2 reward is just 'right/wrong' without 'why' explanation, maybe AI just 'guesses' like supervised learning. But if reward gives 'extra points' or 'deduction', AI will change strategy like RL. Important reward must be **carefully designed** to avoid unwanted behavior."*

## 6. Limits and Ethics: RL Can Produce "Creative" Steps (and Risks)

This is the most important part to bring into the classroom:

1. **Some reward = some behavior.** If reward is only "win/lose", AI might find a way to **win the game by exploiting features** or **exploiting game bugs**—not because "playing fair", but because "maximize reward". That's why **carefully designed reward** is very crucial.

2. **RL can produce unexpected creativity.** Similar to *Move 37* AlphaGo, AI can find strategies humans **never dreamed of**. That is RL's strength, but also risk: AI can make decisions that are **not ethical** or **not human-friendly** if reward does not include broad human context.

3. **Correlation is not causation.** AI might find a correlation that is actually not cause-effect. Example: AI learned in game *CoinRun* to avoid enemies, but because enemies always appear at the level's end, AI actually **just moves to the level's end** without avoiding enemies—because in training data, "going to finish" always gave high reward.

4. **No absolute "accuracy".** Since there's no absolute "correct" answer from nature, policy quality is judged by how high **return** is achieved. However, **high return does not guarantee** behavior that humans deem "good" or "appropriate".

5. **Ethics in real applications.** RL is already used for:
   - **Robotics:** robot learns to walk on uneven ground.
   - **Recommendation:** YouTube/Netflix recommendation system learns to show videos that keep users watching (might show extremist content if "watch time" reward is not constrained).
   - **Automotive:** autonomous cars learn to stop at red lights.
   Every application needs **safety boundaries** and **robustness against exploitation**.

> **In short:** Reinforcement learning is a **continuation** of supervised and unsupervised learning, but with a much more open mechanism: AI **learns from the results** of each action via a **reward signal**, not from existing labels or groups to find. The four main components—**agent, environment, state, action**—interact in a trial-and-error cycle until an **optimal policy** (taking actions that give the **highest return**) is found. The **AlphaGo** case proves that RL can produce **unexpected human creativity**, but also requires **careful reward design** to avoid unwanted behavior. Like a training runner who finds the fastest route: every training day, the runner (or AI) tries, gets points, and improves strategy—until reaching the goal.

## Learning videos

[Reinforcement Learning Basics (Udacity)](https://www.youtube.com/watch?v=2xATEwcRpy8)

*Popular RL introduction, good before discussing AlphaGo cases. YouTube, accessed 2026-12-24.*

[What is Reinforcement Learning in Machine Learning? | AI Explained in 60 Seconds (Webexa Academy)](https://www.youtube.com/watch?v=64KXsKcJoEw)

*Short 60-second video on why RL is important. YouTube, accessed 2026-12-24.*

[Match 1 15 min Summary - Google DeepMind Challenge Match (DeepMind)](https://www.youtube.com/watch?v=bIQxOsRAXCo)

*15-minute summary of the AlphaGo vs Lee Sedol showdown. YouTube, accessed 2026-12-24.*

[Understanding Reinforcement Learning Environment and Rewards (MATLAB)](https://www.youtube.com/watch?v=0ODB_DvMiDI)

*Visual explanation of state, action, and reward. YouTube, accessed 2026-12-24.*

## Downloads

| File | Contents |
|---|---|
| [RL Worksheet (ID, Markdown)](/files/reinforcement-learning/lembar-kerja-rl-id.md) | Manual practice, core concepts, AlphaGo case, class activities, and teacher's key |
| [Clustering Worksheet (EN, Markdown)](/files/reinforcement-learning/clustering-worksheet-en.md) | English version of the worksheet |

## Class exercises & discussion

1. **Matching exercise:** Match RL terms on the left with definitions on the right (teacher: print worksheet for students).
2. **AlphaGo discussion:** *"Does AlphaGo use supervised learning, unsupervised learning, or reinforcement learning? Explain your reason in 3 sentences."*
3. **Runner analogy:** *"Rewrite the runner training analogy above into your favorite video game scenario. What are the RL components?"*
4. **Ethics debate:** *"Do YouTube recommendation systems use RL? What rewards might be used? What risks if reward is only 'watch time' without constraints?"*
5. **Class activity review:** *"In the 3-round class activity, what strategy did you use in round 3 after knowing rounds 1 & 2 results? Is it similar to how AI updates its policy?"*

## Summary

Reinforcement learning is a **continuation** of supervised and unsupervised learning, but with a much more open mechanism: AI **learns from the results** of each action via a **reward signal**, not from labels that already exist or groups to find. The four main components—**agent, environment, state, action**—interact in a trial-and-error cycle until an **optimal policy** (taking actions that give the **highest return**) is found. The **AlphaGo** case proves that RL can produce **unexpected human creativity**, but also requires **careful reward design** to avoid unwanted behavior. Like a training runner who finds the fastest route: every training day, the runner (or AI) tries, gets points, and improves strategy—until reaching the goal.

## References

- DeepMind. *AlphaGo*. https://deepmind.google/research/alphago/ (accessed 2026-12-24).
- OpenAI Spinning Up. *Reinforcement Learning Intro*. https://spinningup.openai.com/en/latest/spinningup/rl_intro.html (accessed 2026-12-24).
- Google for Developers. *Machine Learning Crash Course*. https://developers.google.com/machine-learning/crash-course (accessed 2026-12-24).
- Chen, M., et al. *Top-K Off-Policy Correction for a REINFORCE Recommender System*. arXiv:1812.02353, 2018. https://arxiv.org/abs/1812.02353 (accessed 2026-12-24).
- Orange Data Mining. *Widget Catalog*. https://orangedatamining.com/widget-catalog/ (accessed 2026-12-24).

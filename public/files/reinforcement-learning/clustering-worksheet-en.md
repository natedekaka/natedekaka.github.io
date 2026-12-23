# Worksheet: Reinforcement Learning — AI That Learns from Reward

**Name:** ______________________  **Class:** __________  **Date:** __________

> All simulations in this worksheet are **fictional** for practice. Do not use for training AI on real student data.

## A. Analogy: AI vs Video Game

Imagine you're playing a video game. A few things might happen:

1. **Every time you jump over a wall**, you **win** → you try again, but **don't** do it the same way.
2. **Every time you find a treasure chest**, you **get points** → you do it again.
3. **Every time you choose a hard level**, the game becomes **more exciting** → you keep playing.

In the AI world, this is called **Reinforcement Learning (RL)**. Unlike simply "guessing a label" (like supervised) or "finding groups" (like unsupervised), AI tries **trial-and-error**, gets **reward** (points/reward) or **penalty** (punishment), then **improves** its strategy.

1. In the right column, write **3 real-game examples** where players get reward or penalty:
   - Game 1: ________________________________________ → Reward: __________ / Penalty: __________
   - Game 2: ________________________________________ → Reward: __________ / Penalty: __________
   - Game 3: ________________________________________ → Reward: __________ / Penalty: __________

2. **Question:** Does the player/game know the "correct" strategy from the start? ________________________________

## B. Key Concepts: Agent, Environment, Reward

![Trial-and-error loop: agent-interaction-reward](/images/artikel/reinforcement-learning/rl-loop.svg)

Fill in the table below with each term:

| Term | Simple Explanation | Real-world Example (AlphaGo / game) |
|---|---|---|
| **Agent** | AI player deciding what to do | AlphaGo (AI deciding Go moves) |
| **Environment** | The world around AI (board, game, conditions) | Go board, rules and opponent |
| **State (S)** | Current condition AI sees | Go board position, how many empty spaces |
| **Action (A)** | Action AI takes | Choosing which box to place a stone |
| **Reward (R)** | "Good" or "bad" signal from environment | +1 if win, -1 if loss, 0 if draw |
| **Policy** | AI's rule/strategy: "roughly what's best" | "Choose the box that controls the center" |
| **Return** | Total reward from start to finish | Total score during one game |

3. **Matching exercise:** Match the term on the left with the example on the right (write the number):
   - Agent → ___
   - Reward → ___
   - Policy → ___
   - Return → ___

## C. AlphaGo: A Real-World Example

**AlphaGo** is a DeepMind AI that defeated the world Go champion, **Lee Sedol**, in 2016. This is the **most famous example** of Reinforcement Learning.

1. **Before AlphaGo:** Computers could only play Go at a beginner level. Strategies were run based on human rules.
2. **AlphaGo Process:**
   - **Phase 1:** AI learned from **thousands of professional matches** (initial supervised learning).
   - **Phase 2:** AI played against **itself thousands of times** (**reinforcement learning**). Every time AI won → **+1 reward**. Lost → **-1 reward**.
   - **Phase 3:** AI refined its strategy so it could **create new moves** never made by humans (e.g., *Move 37* in AlphaGo vs Lee Sedol Game 2).
3. **Result:** AlphaGo won 4-1 and proved AI can **learn from trial-and-error** without final human answer keys.

> **Note:** AlphaGo combines **supervised learning** (learning from professionals) and **reinforcement learning** (self-training). In the simple example in this article we focus on the *self-play* RL phase.

## D. Simple Analogy: "Training Runner"

Imagine a **runner** training for a race:

1. Every time the runner **clears an obstacle**, they get **+1 point** (positive reward).
2. Every time the runner **gets injured** (trips), they get **-1 point** (negative reward) and must start that section over.
3. **Runner's strategy:** Try various routes, remember which gives points, then **train routinely** until finding the best path (optimal policy).

Every day of training, the runner **maximizes total points** (return). That's exactly how RL works—just replace "runner" with "AI", "route" with "action".

## E. Class Activity: "Simple Game"

**Setup:** Teacher prepares small cards with 4 options (A, B, C, D). Each group (3–4 students) gets 1 card.

**Flow:**
1. **Round 1:** Group chooses an answer. Correct → **+5 points** (reward). Wrong → **0 points**.
2. **Round 2:** Group can **change strategy** (e.g., "how you answer"). If correct again → **+3 points** (reward increases). Wrong → **-1 point** (penalty).
3. **Round 3:** Group chooses final strategy. If correct → **+5 points**. Wrong → **-2 points** (penalty larger because already knew).

**Teacher's note:** Record each group's score on the board. After 3 rounds, ask:
- "Which strategy was most successful? Why?"
- "Did any group change how they chose answers between rounds? Why?"
- "If you were the AI, what would your 'policy' be now?"

## F. Short Reflection

- One thing I now understand better about how AI learns: ______________________
- One difference between supervised learning and reinforcement learning: ______________________
- One question I still have: ______________________

## Teacher's Key (Brief, for discussion)

- **RL = trial-and-error with reward.** Not "guessing the answer" (supervised) and not "finding groups" (unsupervised).
- In AlphaGo, the initial phase still needs **supervised learning** from professional data; the main phase is **self-play** RL.
- **Reward** can be positive (reward/points), negative (punishment/penalty), or zero (no big deal). Important: reward **is not** just "right/wrong" but "good/bad" for the goal.
- **Policy** is the AI's strategy updated every time reward is received. Optimal policy = strategy giving highest return.
- **Ethics:** RL can make AI "solve problems" in unexpected ways (like *Move 37* AlphaGo), but also risks making AI "exploit bugs" or unwanted behavior if reward is not **carefully designed**. Always test with human context.

*Prepared for Catatan AI dan Informatika Nate · natedekaka.github.io · fictional data, 2026-12-24.*

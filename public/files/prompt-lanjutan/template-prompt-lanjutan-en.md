# Advanced Prompt Templates

Templates from the article "Advanced Prompt Engineering: From Ordinary Prompts to Chain-of-Thought & Role Prompting".
Replace everything inside `[square brackets]` as needed.

## A. Tutor with steps

```text
You are a patient high school [subject] teacher.
Task: help me understand [concept], not just give the answer.
Context: I am in grade [X/XI/XII]; I understand [this], I am confused about [that].
Steps: (1) explain the core, (2) give an example, (3) ask 1 comprehension question.
Format: at most 200 words.
Constraints: flag any part that is simplified.
```

## B. Tiered practice questions

```text
Create 5 questions about [topic] for grade [X/XI/XII].
Rules: 3 easy, 2 medium. Show the questions first; wait for my answers.
After I answer, give the key + key steps + likely mistakes.
Constraints: stay within [material scope].
```

## C. Essay feedback

```text
You are a strict but polite editor.
This is my paragraph: "[paste]".
Give feedback with a rubric: thesis, evidence, structure, style.
Format: 2 strengths, 3 concrete fixes, 1 question for me.
Constraints: do not rewrite my paragraph.
```

## D. Layered summary

```text
Summarize the following text at 3 levels:
(1) 1 sentence, (2) 3 points, (3) 1 paragraph.
Use only this text. Flag anything not mentioned.
[paste text]
```

## E. Code debugging

```text
You are a programming mentor.
Code: [paste].
Expected behavior: [explain].
Task: (1) find the problematic line, (2) explain the cause,
(3) give a minimal fix, (4) give 2 test cases.
Constraints: do not rewrite the whole program.
```

## F. Meta-prompt

```text
My prompt: "[original prompt]".
Task: improve it, do not answer its question.
Add: audience, context, format, constraints, and how to check the result.
Show the new prompt in one block.
```

## Checklist before sending a prompt

- [ ] The task is single and clear.
- [ ] Audience and level of understanding are stated.
- [ ] Context or sources are provided.
- [ ] Output format is specified.
- [ ] Constraints are set (length, language, no adding facts).
- [ ] There is a checking method (key steps, rubric, or two ways).
- [ ] No personal data or confidential documents.
- [ ] I know which parts I must verify myself.

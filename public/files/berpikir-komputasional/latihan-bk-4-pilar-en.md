# Computational Thinking Exercise: 4 Pillars

From the article "Computational Thinking: The 4 Pillars of Informatics".

## 1. Waste sorting

Break down "make a program that sorts waste" using the 4 pillars. Fill in the table:

| Pillar | Content |
|---|---|
| Decomposition | |
| Pattern | |
| Abstraction | |
| Algorithm | |

## 2. Find a pattern

Scores: `[70, 75, 80, 85, 90]`.

- What pattern do you see?
- What could you predict next?
- Is it safe to conclude? Explain.

## 3. Abstraction

Decide 3 important pieces of information and 3 unimportant details for an "exam reminder" app:

- exam name
- sleep time
- exam date
- shoe color
- exam room
- number of book pages

## 4. Algorithm

Write a step-by-step algorithm for one of these:

- deciding whether a number is even/odd,
- sorting three numbers from smallest.

## 5. Find the algorithm bug

```text
1. Start
2. Read number
3. If number > 0: print "positive"
4. Done
```

What is missing for 0 and negative numbers? Fix it.

## Brief answer key

1. Decomposition: image input, color/shape features, sorting rules, output. Pattern: plastic often shiny, organic often green/brown. Abstraction: focus on color, shape, texture; ignore the table background. Algorithm: take image → compute features → apply rules → print type.
2. Increases by 5; predict 95 **if** the pattern continues, but with only 5 data points it is not certain.
3. Important: exam name, date, room. Unimportant: sleep time, shoe color, page count.
5. Add cases for 0 and negative:

```text
1. Start
2. Read number
3. If number > 0: print "positive"
4. If number < 0: print "negative"
5. If number == 0: print "zero"
6. Done
```

## Mini project

Create a library book-search algorithm: ordinary steps, pseudocode, and 3 test cases (exists, missing, similar title).

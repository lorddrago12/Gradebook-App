# 📚 Gradebook App

A lightweight JavaScript utility for calculating class averages, assigning letter grades, and generating student performance summaries.

---

## 🚀 Features

- **Class Average** — Computes the average score across all students
- **Letter Grade Assignment** — Maps numeric scores to letter grades (A+, A, B, C, D, F)
- **Pass/Fail Detection** — Determines whether a student passed the course
- **Student Message Generator** — Returns a formatted summary string for any student

---

## 📁 Functions

### `getAverage(scores)`
Calculates the average of an array of scores.

| Parameter | Type | Description |
|-----------|------|-------------|
| `scores` | `number[]` | Array of numeric scores |

**Returns:** `number` — the average score

```js
getAverage([92, 88, 75, 100, 63]); // 83.6
```

---

### `getGrade(score)`
Returns the letter grade for a given score.

| Score Range | Grade |
|-------------|-------|
| 100         | A+    |
| 90 – 99     | A     |
| 80 – 89     | B     |
| 70 – 79     | C     |
| 60 – 69     | D     |
| Below 60    | F     |

```js
getGrade(95);  // "A"
getGrade(72);  // "C"
getGrade(45);  // "F"
```

---

### `hasPassingGrade(score)`
Returns `true` if the score is 60 or above, otherwise `false`.

```js
hasPassingGrade(80);  // true
hasPassingGrade(55);  // false
```

---

### `studentMsg(totalScores, studentScore)`
Generates a formatted message summarizing a student's performance.

| Parameter | Type | Description |
|-----------|------|-------------|
| `totalScores` | `number[]` | Array of all class scores |
| `studentScore` | `number` | The individual student's score |

**Returns:** `string` — a summary message

```js
studentMsg([92, 88, 75, 100, 63], 85);
// "Class average: 83.6. Your grade: B. You passed the course."

studentMsg([92, 88, 75, 100, 63], 45);
// "Class average: 83.6. Your grade: F. You failed the course."
```

---

## 🛠️ Usage

1. Copy the functions into your JavaScript project or open the file in a browser console.
2. Call `studentMsg()` with your class scores array and the student's score:

```js
const classScores = [85, 90, 78, 92, 60, 55, 88];
const myScore = 78;

console.log(studentMsg(classScores, myScore));
// "Class average: 78.29. Your grade: C. You passed the course."
```

---

## 📌 Notes

- All functions are **pure** — no side effects, no external dependencies.
- Scores are expected to be integers between `0` and `100`.
- The passing threshold is **60**.

---

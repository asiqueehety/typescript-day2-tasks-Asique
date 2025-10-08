# 🧠 TypeScript Day 2 Tasks – Node Fundamentals

This project covers **Day 2** of TypeScript learning — focusing on TypeScript + Node.js fundamentals.
Each task demonstrates practical use of typing, async handling, generics, and modular programming in TypeScript.

---

## 🚀 Overview

The tasks in this project include:

| # | Topic                                | Description                                                                                                                                      |
| - | ------------------------------------ | ------------------------------------------------------------------------------------------------------------------------------------------------ |
| 1 | **Object & Array Manipulation**      | Implemented `filterActiveUsers(users)` — filters and returns only users with `active: true`. Demonstrates array iteration and interface typing.  |
| 2 | **Function Overloading**             | Created `getArea()` function with multiple signatures to calculate area of a circle or square based on parameters.                               |
| 3 | **Async/Await Practice**             | Built a mock async function `fetchData(url)` that simulates fetching data using `setTimeout` and returns a resolved `Promise<string>`.           |
| 4 | **Error Handling**                   | Implemented `safeJSONParse(str)` which uses `try...catch` to parse JSON safely and returns `null` if parsing fails.                              |
| 5 | **Interface + Class Implementation** | Defined an `Animal` interface and a `Dog` class implementing it. Demonstrates OOP concepts like interface enforcement and method implementation. |
| 6 | **Generic Function**                 | Created a reusable `getLastItem<T>(arr: T[])` generic function that returns the last element or `null` if empty.                                 |
| 7 | **Module Export/Import**             | Separated logic into modules — defined `add` and `subtract` in `mathUtils.ts` and imported them into `index.ts` using ES module syntax.          |
| 8 | **Simple CLI Program**               | Implemented a CLI script `greet.ts` that reads a name from the command line using `process.argv` and prints a greeting message.                  |

---

## ⚙️ Setup & Run

### 1. Clone Repository

```bash
git clone https://github.com/asiqueehety/typescript-day2-tasks-Asique.git
cd typescript-day2-tasks-Asique
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Run Code

Run any task file directly with:

```bash
npx ts-node src/index.ts
```

Or for the CLI program:

```bash
npx ts-node src/greet.ts Asique
```

---

## 🧩 Project Structure

```
typescript-day2-tasks-Asique/
│
├── src/
│   ├── index.ts          # Main file combining all tasks
│   ├── mathUtils.ts      # Exported math functions (add, subtract)
│   └── greet.ts          # CLI greeting program
│
├── tsconfig.json         # TypeScript configuration
├── package.json          # Project metadata
└── README.md             # Documentation
```

---

## 🧰 Tech Stack

* **Language:** TypeScript
* **Runtime:** Node.js
* **Tools:** ts-node, npm

---

## 🧪 Concepts Practiced

* Type narrowing and generics
* Function overloading
* Async/Await handling
* JSON error safety
* Interface and class implementation
* Module structure in TypeScript
* CLI argument handling

---

## 🧑‍💻 Author

**Asique Ehetasamul Haque**
B.Sc. in Computer Science & Engineering (KUET)
GitHub: [asiqueehety](https://github.com/asiqueehety)

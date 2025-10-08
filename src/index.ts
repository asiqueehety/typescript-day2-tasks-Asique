// Day 2 – TypeScript + Node Fundamentals Tasks

// 1. *Object & Array Manipulation*
//    Goal: practice loops and typing.
//    Task: Write a function filterActiveUsers(users) → returns only users with active: true.

interface User {
  name: string;
  active: boolean;
}

function filterActiveUsers(users: User[]): User[] {
  return users.filter(u => u.active);
}

// 2. *Function Overloading*
//    Goal: learn multiple function signatures.
//    Task: getArea(shape: "circle", r: number) and getArea(shape: "square", a: number) return area.

function getArea(shape: "circle", r: number): number;
function getArea(shape: "square", a: number): number;
function getArea(shape: "circle" | "square", size: number): number {
  if (shape === "circle") {
    return Math.PI * size * size;
  } else {
    return size * size;
  }
}

// 3. *Async/Await Practice*
//    Goal: handle async code properly.
//    Task: fetchData(url: string): Promise<string> → simulate with setTimeout.

function fetchData(url: string): Promise<string> {
  return new Promise((resolve) => {
    setTimeout(() => {
      resolve(`Data from ${url}`);
    }, 1000);
  });
}

// 4. *Error Handling*
//    Goal: use try...catch in TypeScript.
//    Task: Create safeJSONParse(str: string) → return parsed object or null on error.

function safeJSONParse(str: string): object | null {
  try {
    return JSON.parse(str);
  } catch {
    return null;
  }
}

// 5. *Interface + Class Implementation*
//    Goal: understand OOP basics.
//    Task:

//    ts
//    interface Animal { name: string; sound(): string; }
//    class Dog implements Animal { ... }

interface Animal {
  name: string;
  sound(): string;
}

class Dog implements Animal {
  name: string;
  constructor(name: string) {
    this.name = name;
  }
  sound(): string {
    return "Woof!";
  }
}

// 6. *Generic Function*
//    Goal: reuse code safely.
//    Task: getLastItem<T>(arr: T[]): T | null

function getLastItem<T>(arr: T[]): T | null {
  return arr.length > 0 ? arr[arr.length - 1] : null;
}

// 7. *Module Export/Import*
//    Goal: practice modular structure.
//    Task: Create mathUtils.ts with add, subtract functions and import in index.ts.

import { add, subtract } from "./mathUtils";

console.log(add(5, 3));
console.log(subtract(5, 3));


// *Submission Rule:*
// Create public repo typescript-day2-tasks-yourname, commit all .ts files, and share repo link.
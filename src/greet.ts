// 8. *Simple CLI Program*
//    Goal: use process.argv to take input.
//    Task: Run:



//    bash
//    ts-node greet.ts Fahim
   

//    → Output: Hello, Fahim!

const name_ = process.argv[2];
console.log(`Hello, ${name_}!`);

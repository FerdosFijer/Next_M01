// Exapmle num 01

const set = new Set();

set.add("apple");
set.add("banana");
set.add("orange");
set.add("orange");

console.log(set);  //douplicate value add kore na orange akbare add hobe
console.log(set.size); 

// Exapmle num 02

// const mezba = {userName: "Mezba"};
// const mizan = {userName: "Mizan"};
// const tonmoy = {userName: "Tonmoy"};
// const rakib = {userName: "Rakib"};

// const set = new Set();

// set.add(mezba);
// set.add(mizan);
// set.add(tonmoy);
// set.add(rakib);

// console.log(set.size);

// Exapmle num 03

// const arr = ["apple", "banana", "orange", "orange"];
// const set = new Set(arr);

// set.add("tomato");

// // next line Array.from use kore new array banano jay
// // const test = Array.from(set);

// //instead of .add amra .push diye korte gele uporer line ta use korbo age 
// // test.push("tomato");

// // console.log(test);

// // console.log(set);
// console.log(set.has("apple"));
// console.log(set.delete("apple"));
// console.log(set);

// Exapmle num 04

// const arr = ["apple", "banana", "orange", "mango"];

// This is called Brute Force Approach
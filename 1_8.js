/* 01 num example */

// const startTime = performance.now();

// for(let i = 0; i < 500; i++) {
//   console.log(i);
// }

// const endTime = performance.now();

// console.log(`This code took ${endTime - startTime} ms`);


/* 02 num example */

// console.time("task");

// for(let i = 0; i < 500; i++) {
//   console.log(i);
// }
// console.timeEnd("task");

/* 03 num example */

const firstArray = [];
const secondArray = [];

for (let i = 0; i < 60000; i++) {
  if(i < 30000){
    firstArray.push(i);
  }
  secondArray.push(i);
}
console.log("first array", firstArray.length);
console.log("second array", secondArray.length);

console.time("task1orMap1");
const firstUserList = firstArray.map((number) => ({userId : number}));
console.timeEnd("task1orMap1");

console.time("task2orMap2");
const secondUserList = secondArray.map((number) => ({userId : number}));
console.timeEnd("task2orMap2");

console.time("find");
const user = secondUserList.find((user) => user.userId === 20000); // O(n) time complexity, because it needs to iterate through the array until it finds the user with userId 20000
console.timeEnd("find");

console.time("find2");
const user2 = secondUserList[200000]; // O(1) time complexity
console.timeEnd("find2");

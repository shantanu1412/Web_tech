// ================== Activity 1 ==================
// Difference: Normal vs Arrow Function

function addNormal(a, b) {
  return a + b;
}

const addArrow = (a, b) => a + b;

console.log("Normal:", addNormal(2, 3));
console.log("Arrow:", addArrow(2, 3));


// ================== Activity 2 ==================
// this keyword

const obj = {
  name: "Shantanu",
  show: function () {
    console.log("Normal this:", this.name);
  }
};
obj.show();

const obj1 = {
  name: "Shantanu",
  show: () => {
    console.log("Arrow this:", this.name);
  }
};
obj1.show(); // undefined


// ================== Activity 3 ==================
// Arrow function with 2 expressions

const calculate = (a, b) => {
  return {
    sum: a + b,
    multiply: a * b
  };
};

console.log("Calculate:", calculate(2, 3));


// ================== Activity 4 ==================
// Switch Case

let day = 3;

switch (day) {
  case 1:
    console.log("Monday");
    break;
  case 2:
    console.log("Tuesday");
    break;
  case 3:
    console.log("Wednesday");
    break;
  default:
    console.log("Invalid");
}


// ================== Activity 5 ==================
// Truthy & Falsy

let value = "";

if (value) {
  console.log("Truthy");
} else {
  console.log("Falsy"); // runs
}


// ================== Activity 6 ==================
// Ternary Operator

let age = 18;

let result = age >= 18 ? "Adult" : "Minor";
console.log("Ternary:", result);


// ================== Activity 7 ==================
// Loops in Array

let arr = [10, 20, 30];

// for loop
for (let i = 0; i < arr.length; i++) {
  console.log("For loop:", arr[i]);
}

// forEach
arr.forEach(item => console.log("forEach:", item));


// ================== Activity 8 ==================
// for...in vs for...of

let array = ["a", "b", "c"];

// for...in (index)
for (let i in array) {
  console.log("for...in index:", i);
}

// for...of (value)
for (let val of array) {
  console.log("for...of value:", val);
}


// ================== Activity 9 ==================
// map() and filter()

let nums = [1, 2, 3, 4];

// map
let doubled = nums.map(n => n * 2);
console.log("Map:", doubled);

// filter
let filtered = nums.filter(n => n > 2);
console.log("Filter:", filtered);


// ================== Activity 10 ==================
// reduce()

let sum = nums.reduce((acc, curr) => acc + curr, 0);
console.log("Reduce (Sum):", sum);
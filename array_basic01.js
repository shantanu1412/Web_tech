const { Activity } = require("react");

const superheros = ["Ironman","Spiderman","Thor","Hulk","Captain America"];
const npc = ["Loki","Thanos","Ultron"];

// superheros.push(npc);
// console.log(superheros);

// console.log(superheros[3]); //hulk

// console.log(superheros[5][2]); //Ultron

//concate two arrays
const arr2 = superheros.concat(npc);
console.log(arr2);

const anotherArr = [1,2,3,[4,5,6],7,8,[9,10,[11,12]]]; //nested array
console.log(anotherArr);
const anotherArr1 = anotherArr.flat(Infinity);//flatten the array 
console.log(anotherArr1);

const anotherArr2 = anotherArr.flat(1);//flatten the array by 1 level
console.log(anotherArr2); 

//flat is used how the nested arrayspecifies the depth level to which the array should be flattened.
//infinity is used to flatten all the levels of nested arrays.(no matter hoe deep the nesting is)
//flat does not change original array it returns a new array. useful when deal with nested arrays.
// datascripting using this metgod

// console.log(arr2. IsArray("shatanu"));

console.log(Array.from("shantanu")); //creates an array from a string or other iterable objects
//output: ['s','h','a','n','t','a','n','u']


console.log(Array.from({name : "shantanu"})); //creates an array from an object with key value pairs

Object.keys({name : "shantanu","age":20}); //gives array of keys

let score1= 100;
let score2 = 200;
let score3 = 300;
console.log(Array.of(score1,score2,score3)); //creates an array from a set of arguments

// Activity function, array , String
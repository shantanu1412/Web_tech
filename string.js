str = "shantanu";
str1 = "college";

console.log(str.length); //length of string
console.log(str[0]); //first character
console.log(str[1]); //second character
console.log(str[str.length -1]); //last character

//template literals -> used to embed expressions inside strings


let shope = {
    item : "pen",
    price : 10,
};

let output = `the cost of ${shope.item} is ${shope.price}`;
console.log(output);


//string methods
console.log(str.toUpperCase()); //convert to uppercase
console.log(str.toLowerCase()); //convert to lowercase
new_str1 = str.toUpperCase(); //it create new string becase this method can not change into original string
console.log(str);

//trim method - removes whitespace from both ends of a string
let str2 = "   hello world   how are you  ";
console.log(str2.trim());

//slice method - extracts a section of a string and returns it as a new string
console.log(str.slice(0,4)); //start index , end index (end index not included)

//concatenate two strings
let res =str1.concat(str2);
console.log(res);

//replace method - replaces a specified value with another value in a string
let new_str2 = str2.replace("world","universe"); //old_str2 -> hello world how are you
console.log(new_str2);

//charAt method - returns the character at a specified index in a string
console.log(str.charAt(2)); //a
console.log(str.charAt(7)); //u
console.log(str.charAt(0)); //s



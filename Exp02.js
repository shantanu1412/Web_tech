//declare 1 array, object and fuction ,string
//find largest no. in array 
//find reverse no. in string
//check palindrom in string
//WAP fibonacchi series
//count vowels in string
//remove duplicate in array
//function to find even or odd
//WAP some of array

console.log("Activity 1");

let arr = [10, 5, 8, 20, 3, 5, 10, 15, 24, 6, 9];

let myObj = {name:"shantanu",age : 20,location :"ichlkaranji",email :"shanta@.com",
    isTrue:true , week :["mon","tue","wend","thu"],"full name" :"Shantanu chothe" ,mysymbol :"My key 1"}

let str ="Teacher";

console.log(arr);
console.log(myObj);
console.log(str);


console.log("Activity 2");
let large =0;
for(let i=0;i<arr.length;i++){
    if(arr[i]>large){
        large = arr[i];

    }
}

console.log(large);


console.log("Activity 3");
let Str = "Hello Js user";
let reverseStr ="";
for(let i=Str.length-1;i>=0;i--){
    reverseStr += Str[i];
}
console.log(reverseStr);    

console.log("Activity 4");

let str1 = "madam";
let reStr1="";
let count =0
for(let i=str1.length-1;i>=0;i--){

    reStr1 +=str1[i];
}

    

for(let i=str1.length-1,j=0;i>=0,j<str1.length;i--,j++){
    
        if(str1[i]!=str1[j]){
            console.log("not palindrom");
            break;
        }
        else{
            count++;
        }


    
}

if(count == str1.length){
    console.log("palindrom");
}

console.log("Activity 5");
let num =7;
let a=0,b=1,c;
let i =0;
while(i<num){
    c= a+b;
    a=b;
    b=c;
    console.log(c);
    i++;
    

}

console.log("Activity 6");
let vowel =0;
for(let i=0;i<str.length;i++){
    if(str[i]=='a'||str[i]=='e'||str[i]=='i'||str[i]=='o'||str[i]=='u'){
        console.log(str[i]);
        vowel++;
    }
}
console.log("the vowels is ",vowel);


console.log("Activity 7");
let arr1 =[];
for(let i=0;i<arr.length;i++){
    
    if (!arr1.includes(arr[i])) {
        arr1.push(arr[i]);
    }
    
}


  console.log(arr);

console.log("after");


  console.log(arr1);

console.log("Activity 8");
function evenOdd(a) {
    if(a%2==0){
        console.log("even");
        
    }
    else{
        console.log("odd");
        
    }
   
}

evenOdd(5);
evenOdd(6);

console.log("Activity 9");
let sum =0;
for(let i=0;i<arr.length;i++){
    sum += arr[i];
}
console.log("Sum of array elements:", sum);

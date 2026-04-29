let  myObj = {
    name:"shantanu",age : "20",location : "ich",email : "abc@.com",isLogin : true ,lastLoginDay :["mon","tue","wend"],"full name" :"Shantanu" ,
    mysymbol :"My key 1"
}

console.log(myObj.name);

console.log(myObj["full name"]);

console.log(myObj.mysymbol);
console.log(typeof(myObj.mysymbol)); //string

//console.log(typeof(myObj));

//symbol eg
const mySymbol = Symbol("My symbol 1");
const myObj1 = {[mySymbol]:"shan"}
console.log(typeof(mySymbol));
//console.log(typeof mySymbol1[mySymbol]);
//console.log(typeof myObj1.mySymbol);

myObj.email = "sha@.com";
console.log(myObj.email);

//Object.freeze(myObj) //prevents the modefication of exsting attributes,values
myObj.age = 21;
console.log(myObj.age);

myObj.greeting = function () {
    

   console.log("hello Js user ");
   
}

console.log(myObj.greeting());











let myObj = {name:"shantanu",age : 20,location :"ichlkaranji",email :"shanta@.com",
    isTrue:true , week :["mon","tue","wend","thu"],"full name" :"Shantanu chothe" ,mysymbol :"My key 1"}

    console.log(myObj.name);
    console.log(myObj["full name"]);

    console.log(typeof(myObj.mysymbol));
    console.log(myObj.email);
    myObj.email = "sha@.com";//updating the value of email
    console.log(myObj.email); 
    
 function myFunction(){
    console.log("hello Js user ");

 } 

 
 //console.log(myFunction());  calling the function and printing the return value of the function which is undefined as there is no return statement in the function.
 //myFunction()   also caling the function but not printing the return value of the function.

 myObj.greeting = myFunction;  //adding a new key value pair to the object where the value is a function.

 console.log(myObj.greeting()); //calling the function which is the value of the key greeting and printing the return value of the function which is undefined as there is no return statement in the function.

 
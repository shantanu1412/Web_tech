/*const a = 10;
a = 20;
console.log(a);*/
//constat can not be change anywhere in program once the assign

/*var a = 10;
let b = 20;
console.log("Before the scope");
console.log(a);
console.log(b);


{
    var a = 30
    let b = 40
    console.log("Inside the scope values");

    console.log(a);
    console.log(b);
    
    
}
console.log("After the scope");
console.log(a);
console.log(b);*/

// 'var' can be change as the values change by programmer anywhere but 'let' is  only for the specific scope that is '{}'
/*
let name ='shantanu'; //string

let acc_Id = 1412; //number
let  isTrue = true; //boolean
let isnull = null ; //null
let d ;  //undefine

console.log(name);
console.log(acc_Id);
console.log(isTrue);
console.log(isnull);
console.log(d);
console.log();*/

console.log("Activity 1");
document.writeln("Activity 1"+"</br>");

let name = "shantanu";
let roll_num = 20;
let email = "abc@123.com";

console.log("student name",name);
document.writeln("student name : ",name+ "</br>");
console.log("roll num",roll_num);
document.writeln("roll num",roll_num +"</br>");
console.log("Email",email);
document.writeln("Email",email+"</br>");


console.log("Activity 2");
document.writeln("Activity 2"+"</br>");

let num = 20
//let a = 11
if(num%2==0){
    console.log("even number");
    document.writeln("even number"+"</br>");
    
}
else{
    console.log("odd");
    document.writeln("odd"+"</br>");
    
}


console.log("Activity 3");
document.writeln("Activity 3"+"</br>");
let i=0;

for(i =0;i<10;i++){
    console.log(i);
   document.writeln(i);
    
    }

console.log("Activity 4");
document.writeln("Activity 4"+"</br>");

let marks = 60;

if(marks>=35){
    console.log("pass");
    document.writeln("pass"+"</br>");
    
}
else{
    console.log("fail");
    document.writeln("fail"+"</br>");
    
}


/*let acc_Id = 1412; //number
let  isTrue = true; //boolean
let isnull = null ; //null
let d ;  //undefine
console.log(typeof acc_Id +" "+typeof isTrue+"  " + typeof isnull +"  "+typeof d);*/

/*console.log(typeof acc_Id);
console.log(typeof isTrue);
console.log(typeof isnull);
console.log(typeof d);*/

console.log("Activity 5");
document.writeln("Activity 5"+"</br>");
let a =10;
let b = a;
a= 20;
console.log("value of a :", a);
document.writeln("value of a :", a+"</br>");
console.log("value of b :",b);
document.writeln("value of b :",b+"</br>");


//console.log("");




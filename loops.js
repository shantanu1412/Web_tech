for(let i=0;i<5;i++){
    console.log("hello");
    
}

//for of loop - it helps to iterate over iterable objects like arrays , strings
let str = "shantanu";
for(let val of str){ //i - >character
    console.log("character = ",val);
}

// for in loop - it helps to iterate over enumerable properties of an object

let student = {
    name : "abcd",
    age : 20,
    cgpa : 7.9,
    isPasss : true
};

for(let i in student){
    console.log("key =",i ,"values ",student[i]);
    
    
}



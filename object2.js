// singleton object
const user = new Object()

console.log(user);

const user1 = {}; //non singlton object 

user1.id = 1234;
user1.name ="abc";
user1.isLogin = true;
console.log(user1);

//object inside the object

const user3 = {
    email : "xyz@.com",
    userName :{
        fName :"shantanu",
        sName :"chothe"
    }



}

console.log(user3);

console.log(user3.userName.fName); //o/p - shantanu

const employee = {
    calTax(){
        console.log("calculating tax 10%");
    }

};

const shantanu= {
    salary : 50000 
};

shantanu.__proto__ = employee; //inheritance

shantanu.calTax(); //o/p - calculating tax 10%
console.log(shantanu); //o/p - { salary: 50000 } but it can access the calTax method from employee object


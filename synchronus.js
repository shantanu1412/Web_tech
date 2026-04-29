
//1.asynchronus programming//
/*console.log("first");

console.log("second");

setTimeout(()=>{
    console.log("hello"); 

},4000); //timeout 4 second

console.log("third");
console.log("fourth");*/


//2. callback term 
function add(a,b){
    console.log(a+b);
}

function calculator(a,b,callback){
    callback(a,b);
    

}
const hello = ()=>{
    console.log("hello");
    
}

//calculator(1,2,add); //callback

//setTimeout(hello,4000); //this is also callback 

//callback hell = > that is nested function

/*function getdata(id,getNextdata){

    setTimeout(()=>{
        console.log("data",id);
        if(getNextdata){
             getNextdata();

        }
              
    },2000)
}*/

//getdata(1,()=>{
  //  getdata(2,()=>getdata(4));
//});//passing get data function as argument nd this call by getnext data function

//to solve call backhell problem use promises


function getdata(id,getNextdata){

    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
        console.log("data",id);
        if(getNextdata){
             getNextdata();

        }
              
    },2000)
    });
}

let result = getdata(123);
console.log(result);





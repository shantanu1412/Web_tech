// promises - it is an object that represent future result of an a synchronus operations
//promises means that we can do something when the result is ready, without blocking the main thread
//real life example  - zomato - you order food and wait for it to be delivered, you can do other things while waiting for the food to arrive
// it has tree states - pending, fulfilled, rejected
// 1.pending         -        initial state, neither fulfilled nor rejected (waiting )
// 2.fulfilled / resolved -   operation completed successfully
// 3. rejected         -      operation failed
// creating a promise


    // some asynchronous operation

// home activity - why promises better than call backs -
 //  1. better readability - promises provide a cleaner and more readable syntax compared to callbacks, especially when dealing with multiple asynchronous operations. Promises allow you to chain .then() and .catch() methods, which can make the code easier to understand and maintain.
// 2. error handling - promises have built-in error handling mechanisms. If an error occurs in any part of the promise chain, it will be caught by the nearest .catch() method. In contrast, with callbacks, you need to manually handle errors at each level of the callback hierarchy, which can lead to more complex and error-prone code.
// 3. avoiding callback hell - promises help to avoid "callback hell," which is a situation where you have multiple nested callbacks that can make the code difficult to read and maintain. Promises allow you to flatten the structure of asynchronous code, making it easier to follow the flow of execution.
// 4. better control flow - promises provide better control over the flow of asynchronous operations. You


//const p1 = new Promise((resolve, reject) => {
  //  setTimeout(() => {
    //    console.log("async task resolve ");
        
      //  resolve("Promise 1 resolved");
    //}, 1000);
//});

//p1.then((result) => {
 //   console.log(result);
//}).catch((error) => {
  //  console.error(error);
//});

//const p2 = new Promise((resolve, reject) => {
  //  setTimeout(() => {
        
    //    resolve({username: "JS",id : 1});
    //}, 1000);
//});

//p2.then((username) => {
  //  console.log(username);
//}).catch((error) => {
  //  console.error(error);
//});

// home activity  - create 4 promise e.g. 
//1. 
//2. ansinc key word using promises 
//3. two simple examples 

// Fethc method
//fetch is a javascript method used to make  htp req. its return promises

//fetch syntax - fetch(url, options)    

/*fetch("https://jsonplaceholder.typicode.com/users/2")
    .then((response) => {
        return response.json(); // parsing the response as JSON
    })
    .then((data) => {
        console.log(data); // this will log the array of user objects
    })
    .catch((error) => {
        console.error("Error fetching data:", error);
    });*/
// activty - examples with fetch method 
// fetch useer user display names in html list 
// fetch post show only 1 five 
//create fake promise manualy resolve after 3 sec and reject after 3 sec

//interview question - what is the difference between promises and async await
//ehat is promises in js and states of promises
//diference between promises and callbacks
//what is fetch method and how it works
//what does fetch return 
//why do we resposnse .json() in fetch method
//difference between .then() and .catch() and async await
// what is promise chainning

let promise = new Promise((resolve, reject)=> {
  console.log("i am promise");
  resolve("success");
  //reject("some error"); 
  
});
console.log("hello");

const getpromise = ()=>{
   return new Promise( (resolve ,reject)=>{
    console.log("promise");
  });

};

let promis = getpromise();
promis.then((res)=>{
  console.log("promise fullfill",res);
});

promis.catch((err)=>{
  console.log("rejected",err) ;
  
});

                   


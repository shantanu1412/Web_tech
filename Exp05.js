//nide - it is runtime environment that runs JavaScript code surver side.
//  It allows developers to build server-side applications using JavaScript. Node.js is built on the V8 JavaScript engine, which is the same engine that powers Google Chrome. It provides an event-driven, non-blocking I/O model that makes it efficient and scalable for building web applications, APIs, and other server-side applications. With Node.js, developers can use JavaScript for both client-side and server-side development, making it a popular choice for full-stack development.
//built on chrome s v8 engine
// use to create fast scalable web applications
// Express js =>  it is minimal and flexible node js web application framework that provides a robust set of features for web and mobile applications. It is built on top of Node.js and allows developer
// it helps to handle routes middel ware and http request and response easily 
//make backend development easier and faster
 //why  use express js -> simplyfies surver creations in node js 
 //offers poerfull features like routing middleware and template engine support and error handling
 //NPM => node package manager 
 // NPM is a tool to installl packages and libraries from th node js ecosystem 
 //every node project uses packages.json() to manage dependancy
 //1 . open new terminal 
 //2 . NPM initilization using  - > 'npm init' (to avoid qui write 'npm init -y' )
 //3.  'npm install express'
 

 // what is diff bet package.json and package,lock.json
 


const express = require('express')
const app = express()
const port = 4000

app.get('/', (req, res) => {
  res.send('Hello World!')
  
})
app.get('/about', (req, res) => {
    res.send('This is About Page');
});

app.listen(port, () => {
  console.log(`Example app listening on port ${port}`)
})



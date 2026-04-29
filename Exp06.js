// const express = require('express')
// const app = express()
// const port = 3000

// app.get('/', (req, res) => {
//   res.send('Hello World!')
// })
// app.get('/profile', (req, res) => {
//   res.send('profile page')
//   res.json(users);
// })
// app.get('/info', (req, res) => {
//   res.send('info page')
// })

// app.listen(port, () => {
//   console.log(`Example app listening on port ${port}`)
// })

// let users = {
//     1:{name : shantanu ,age :20 , dep :aiml},
//     2: {name : shreyash ,age :21 , dep : aiml},
//     3: {name : ashwajeet ,age :21 , dep : aids},
//     4: {name : yash ,age :21 , dep : mech},
//     5: {name : shreya ,age :20, dep : cse}
    
// }
const express = require('express');
const app = express();
const port = 3001;

// Sample Data (Array of Users)
const users = [
  { id: 1, name: "prathmesh", age: 20, department: "IT" },
  { id: 2, name: "sj", age: 22, department: "CS" },
  { id: 3, name: "Sneha", age: 21, department: "MECH" }
];

// Home Route
app.get('/', (req, res) => {
  res.send("This is Experiment 6th Home page!");
});

// Get All Users
app.get('/user', (req, res) => {
  res.json(users);
});

// Get Users by Department (Dynamic Route)
app.get('/user/:dept', (req, res) => {
  const dept = req.params.dept.toUpperCase();

  const result = users.filter(user => user.department === dept);

  res.json(result);
});

// Profile Route
app.get('/profile', (req, res) => {
  res.send('Profile Page');
});

// Info Route
app.get('/info', (req, res) => {
  res.send('Info Page');
});

// Start Server
app.listen(port, () => {
  console.log(`Server running on http://localhost:${port}`);
});
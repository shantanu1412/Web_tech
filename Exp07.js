const express = require('express');
const app = express();
const port =4000;
const cors = require('cors');

app.use(cors());

let users = [
    {id : 1,name :'shantanu ',age :20},
    {id :2, name : 'shraddha' , age : 27},
    {id : 3, name : 'nikita', age :24}
]

app.get('/users',(req,res)=>{
    
    res.json(users);
})


app.get('/users/:id',(req,res)=>{
    const userId = parseInt(req.params.id);
    const user = users.find(u => u.id === userId);

    if (!user) {
        return res.status(404).send('User not found');
    }
    res.send(
        `<h1>${user.name}</h1>
        <p>Age: ${user.age}</p>`
    );
});

app.listen(port ,()=>{
    console.log(`Server is running on port ${port}`);
    
})
const express = require('express');
const users1 = require('./MOCK_DATA.json');   
const PORT = 3000;
const app = express();
// server   

app.get('/', (req, res) => {
    res.send("Hello From Express");
});
//  http get /:id === variable logic 
//   /users/110
app.get('/users', (req, res) => {
    // setContent-Type  html 
    res.json(users1);
});
//req param    string 
app.get('/users/:id/:email', (req, res) => {
    const id = Number(req.params.id);  // 15
    // console.log(id);
    const user = users1.find(
        user => user.id === id
    )
    // console.log(user)
    return res.json(user);
});

app.delete("/users/:id", (req, res) => {
    const id = Number(req.params.id);

    const userIndex = users1.findIndex(
        user => user.id == id
    )
    if(userIndex === -1){
        return res.status(404).send("Data not found?!");
    }

    const deletedItem = users1.splice(userIndex, 1);
    return res.json("Dae ");

})

app.listen(PORT, 'localhost', ()=> {
    console.log("server running");
})




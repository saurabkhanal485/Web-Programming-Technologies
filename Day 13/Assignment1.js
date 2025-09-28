const express = require('express');
const users1 = require('./MOCK_DATA.json');   
const f =require('fs');
const path = require('path');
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

app.use(express.urlencoded({ extended: false }))
app.post("/users", (req, res) => {
    const data = req.body;
    users1.push({
        ...data, 
        id:users1.length + 1 
    })

    f.writeFile("./MOCK_DATA.json", JSON.stringify(users1), (err) =>{
        console.log(err);
    });
    return res.status(201).json("post Data Added!");
    
})


app.put("/users", (req, res) => {
    const data=req.body;
    users1.push({
        ...data,
        id:users1.length+1,
    })
    f.writeFile("./MOCK_DATA.json", JSON.stringify (users1), (err)  => {
        if(err){
            console.log(err);
        }
    })
    return res.status(201).json("Put completed successfully");
})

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
app.get("/users/aboutus", (req, res) => {
    res.sendFile(path.join(__dirname, "./aboutUs.html"));
})





app.listen(PORT, 'localhost', ()=> {
    console.log("server running");
})




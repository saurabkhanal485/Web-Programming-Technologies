const express = require('express');
const hbs = require('hbs')
const path = require('path')


const app = express()
const port=3000

app.set('views', path.join(__dirname, 'views'));
app.set('view engine', 'hbs');

app.use(express.urlencoded({ extended: true }));


app.get("/", (req,res) => {
    res.render("calc")
})

app.post("/calculate", (req, res) => {
    const num1 = Number(req.body.num1);

    const num2= Number(req.body.num2);
    const result = num1 + num2;

    res.render('calc' , {
        num1 : num1,
        num2 : num2,
        result : result
    })
})



app.listen(port, "localhost" , ()=> {
    console.log("SERVER RUNNING!!!");
})
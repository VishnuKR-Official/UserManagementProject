
// const express = require("express");
// const app = express();

// // The ":isbn" acts as a placeholder for whatever string comes next
// app.get("/sum/:num1/:num2",(req,res)=>{
    
// const input1 = req.params.num1;
// const input2 = req.params.num2;

// const number1 = Number(input1);
// const number2 = Number(input2);

// if(isNaN(number1) || isNaN(number2)){
//     return res.status(400).send("send valid numbers...you sented a non number value!");
// }
// const result = number1 + number2;
// res.send(`The sum of ${number1} and ${number2} is ${result} `);
// }).listen(3000, console.log("server running on : http://localhost:3000"));


// const express = require("express");
// const app = express();

// app.get("/home", (req,res)=>{
//     const firstString = req.query.num1;
//     const secondString = req.query.num2;

//     const number1 = Number(firstString);
//     const number2 = Number(secondString);

//     if(!firstString||!secondString||isNaN(number1),isNaN(number2)){
//         return res.status(400).send("please provide a valid num1 and num2 variables , for Example:/home?num1=4&num2=8");
//     }
//     const result = number1 + number2;
//     res.send(`the sum of ${number1} and ${number2}  is ${result}`);
// }).listen(3400,console.log("server is running at http://localhost:3400"));


function counter(){
    let start = 0;

  setInterval(function increment(){
    console.log(start+=1);
        
    },1000);
}

counter();


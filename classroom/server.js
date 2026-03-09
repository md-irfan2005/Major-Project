const express = require("express");
const app = express();
const users = require("./router/users.js");
const post = require("./router/posts.js");
// const session = require("express-session");
// const sessionOptions = {
//   secret: 'keyboard cat',
//   resave: false,
//   saveUninitialized: true,
//   cookie: { secure: true }
// }

// app.use(session(sessionOptions));

// app.get("/register", (req, res) =>{
//     let{ name = "anybody" } = req.query;
//     req.session.name = name;
//     console.log(req.session.name)
//     res.send(name);
// });

// app.get("/hello",(req, res) => {
//     res.send(`hello`)
// })


// app.get("/reqcount", (req,res) =>{
//     if (req.session.count) {
//         req.session.count++;
//     } else {
//         req.session.count = 1;
//     }
    
//     res.send(`you sent a request ${req.session.count} times`)
// })

app.get("/", (req, res) => {
    res.send("hi, I am root");
});
 
app.use("/users", users);
app.use("/posts", posts);


app.listen(3000,() =>{
    console.log("serveris leistening to 3000")
})
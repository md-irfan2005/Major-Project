const express = require("express");
const router = express.Router();

// POST
// Index
router.get("/", (req,res) =>{
    res.send("GET for posts")
});

// show-users
router.get("/:id", (req,res) =>{
    res.send("GET for  posts id")
});

// POST-users
router.get("/", (req,res) =>{
    res.send("POST for posts")
}); 

// DELETE-users
router.get("/:id", (req,res) =>{
    res.send("DELETE for posts id")
});

module.exports = router;
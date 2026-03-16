const express = require("express");
const router = express.Router();
const db = require("../db");

router.get("/", (req,res)=>{

db.all("SELECT id,name FROM users",[],(err,rows)=>{

res.json(rows);

});

});

module.exports = router;
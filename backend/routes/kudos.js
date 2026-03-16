const express = require("express");
const router = express.Router();
const db = require("../db");
const {isAdmin} = require("../middleware/auth");

router.post("/",(req,res)=>{

const {sender_id,receiver_id,message} = req.body;

if(sender_id === receiver_id){
return res.status(400).json({error:"Cannot give kudos to yourself"});
}

db.run(
`INSERT INTO kudos(sender_id,receiver_id,message)
VALUES(?,?,?)`,
[sender_id,receiver_id,message],
function(err){

res.json({kudos_id:this.lastID});

});

});

router.get("/recent",(req,res)=>{

db.all(`
SELECT k.id,
s.name as sender,
r.name as receiver,
k.message,
k.created_at
FROM kudos k
JOIN users s ON s.id = k.sender_id
JOIN users r ON r.id = k.receiver_id
WHERE is_visible = 1
ORDER BY created_at DESC
LIMIT 20
`,[],(err,rows)=>{

res.json(rows);

});

});

router.patch("/:id/hide",isAdmin,(req,res)=>{

const id = req.params.id;

db.run(
`UPDATE kudos
SET is_visible=0,
moderated_at=CURRENT_TIMESTAMP
WHERE id=?`,
[id],
()=>{

res.json({status:"hidden"});

});

});

router.delete("/:id",isAdmin,(req,res)=>{

db.run(`DELETE FROM kudos WHERE id=?`,[req.params.id],()=>{

res.json({status:"deleted"});

});

});

module.exports = router;
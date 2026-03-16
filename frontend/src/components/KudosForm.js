import React,{useEffect,useState} from "react";
import {getUsers,createKudos} from "../services/api";

function KudosForm(){

const [users,setUsers] = useState([]);
const [receiver,setReceiver] = useState("");
const [message,setMessage] = useState("");

useEffect(()=>{

getUsers().then(res=>setUsers(res.data));

},[]);

const submit = async()=>{

await createKudos({
sender_id:1,
receiver_id:receiver,
message
});

alert("Kudos Sent!");

};

return(

<div>

<h2>Give Kudos</h2>

<select onChange={e=>setReceiver(e.target.value)}>

<option>Select User</option>

{users.map(u=>(
<option key={u.id} value={u.id}>
{u.name}
</option>
))}

</select>

<br/>

<textarea
placeholder="Write appreciation..."
onChange={e=>setMessage(e.target.value)}
/>

<br/>

<button onClick={submit}>Send Kudos</button>

</div>

);

}

export default KudosForm;
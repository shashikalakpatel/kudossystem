import React,{useEffect,useState} from "react";
import {getRecentKudos} from "../services/api";

function KudosFeed(){

const [kudos,setKudos] = useState([]);

useEffect(()=>{

getRecentKudos().then(res=>setKudos(res.data));

},[]);

return(

<div>

<h2>Recent Kudos</h2>

{kudos.map(k=>(
<div key={k.id}>

<strong>{k.sender}</strong> → {k.receiver}

<p>{k.message}</p>

<hr/>

</div>
))}

</div>

);

}

export default KudosFeed;
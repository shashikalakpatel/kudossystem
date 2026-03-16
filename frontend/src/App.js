import React from "react";
import KudosFeed from "./components/KudosFeed";
import KudosForm from "./components/KudosForm";

function App(){

return(
<div>

<h1>Employee Kudos Board</h1>

<KudosForm/>

<KudosFeed/>

</div>
);

}

export default App;
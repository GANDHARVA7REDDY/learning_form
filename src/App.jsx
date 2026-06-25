import { useState } from "react";

function App(){
  const[name,setName] = useState("");
  const[password,setPassword]= useState("");

  

  const handleSubmit = async (e) => {

    e.preventDefault();

    const userData = {
        name,
        password
    };

    const response = await fetch(
        "http://localhost:5001/register",
        {
            method: "POST",
            headers: {
                "Content-Type": "application/json"
            },
            body: JSON.stringify(userData)
        }
    );

    const data = await response.json();

    console.log(data);

};
  
  return(
  <form onSubmit={handleSubmit}>
    <label >name</label>
    <input type="text" value ={name} onChange={(e) =>{
     setName(e.target.value);
    }}/>

    <br />

    <label >password</label>
    <input type="password" value = {password} onChange = {(e)=>{
      setPassword(e.target.value);
    }} />
   <br />
   <br />
   <button type="submit">
  Submit
     </button>
    </form>
  );

  

}
export default App;
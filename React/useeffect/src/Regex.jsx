import React, { useState } from 'react'

const Regex = () => {
    let [name,setName] = useState("")
    let [email,setEmail] = useState("")
    let [password,setPassword] = useState("") 
    function handleName(e){
        setName(e.target.value)
    }
    function handleEmail(e){
        setEmail(e.target.value)
    }
    function handlePassword(e){
        setPassword(e.target.value)
    }
    function handleSubmit(e){
        e.preventDefault()
        console.log({name,email,password})
        let nameRegex = /^[A-Z]+\.$/
        let emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/
        let passwordRegex = /^[A-Za-z0-9!@#$%^&*()_+]{6,}$/
        if(nameRegex.test(name)){
            console.log("Name is valid");
        }else{
            console.log("Name is invalid");
        }
        if(emailRegex.test(email)){
            console.log("Email is valid");
        }else{
            console.log("Email is invalid");
        }
        if(passwordRegex.test(password)){
            console.log("Password is valid");
        }else{
            console.log("Password is invalid");
        }
    }
  return (
    <div>
        <form onSubmit={handleSubmit}>
      <input type="text" placeholder='enter your name' value={name} onChange={handleName}/>
      <br /><br />
      <input type="text" placeholder='enter your email' value={email} onChange={handleEmail}/>
        <br /><br />
      <input type="text" placeholder='enter your password' value={password} onChange={handlePassword}/>
        <br /><br />
        <button>Submit</button>
        </form>
    </div>
  )
}

export default Regex






// import React, { useEffect, useState } from "react";
// import axios from "axios";

// const App = () => {
//   const [data, setData] = useState([]);

//   useEffect(() => {
//     axios.get("https://api.escuelajs.co/api/v1/products")
//       .then((response) => {
//         setData(response.data);
//       })
//       .catch((error) => {
//         console.log(error);
//       });
//   }, []);

//   return (
//     <div>
//       <h1>Axios Example</h1>
//       {data.slice(0, 5).map((item) => (
//         <p key={item.id}>{item.title}</p>
//       ))}
//     </div>
//   );
// };

// export default App;


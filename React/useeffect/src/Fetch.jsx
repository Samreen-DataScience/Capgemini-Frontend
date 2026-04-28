import React from 'react'
import { useEffect } from 'react'
import { useState } from 'react'

const Fetch = () => {
    let [data,setData] = useState([])
    useEffect(()=>{
        async function Data(){
        try{
            let response = await fetch("https://fakestoreapi.com/users")
            let result = await response.json()
            console.log(result);
            
            setData(result)
        } catch (error) {
            console.log(error)
        }

        }
        Data()
    },[])
    
  return (

    <div style={{display:"flex",flexWrap:"wrap",gap:"20px"}}>
       {data.map((user,index) => (
         <div key={index} style={{border:"1px solid black", padding:"10px", borderRadius:"5px", width:"200px", backgroundColor:"lightgray"}}>
           <p>Username: <b>{user.username}</b></p>
           <p>Zipcode: <b>{user.address.zipcode}</b></p>
           <p>City: <b>{user.address.city}</b></p>
         </div>
       ))}
    </div>
  )
}

export default Fetch


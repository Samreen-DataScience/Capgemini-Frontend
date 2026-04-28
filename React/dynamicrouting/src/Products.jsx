// import React from 'react'
// import items from './Data'
// import { Link } from "react-router-dom"

// const Products = () => {
//   return (
//     <div style={{display:"flex",justifyContent:"space-between",margin:"25px auto",width:"80%"}}>
//       {items.map((ele)=>{
//         return (
//             <div key={ele.id} style={{backgroundColor:"lightblue",textAlign:"center",border:"2px solid blue",padding:"15px",backgroundColor:"#eee"}}>
//                 <h1>Name: <b>{ele.name}</b></h1>
//                 <h2>Brand: <b>{ele.brand}</b></h2>
//                 <h3>Price: <b>{ele.price}</b></h3>
//                 <Link to={`/product/${ele.id}`}>View Details</Link>
//             </div>
//         )
//       })}
//     </div>
//   )
// }

// export default Products





import React, { useEffect, useState } from 'react'
import {Link} from 'react-router-dom'
const Products = () => {
    let[data,setData] = useState([])
    useEffect(()=>{
        async function fetching(){
            try{
                let response = await fetch("https://fakestoreapi.com/products")
                let actualData = await response.json()
                setData(actualData)
            } catch (error){
                console.log(error)
            }
        }
        fetching()
    },[])
  return (
    <div>
      {data.map((ele)=>{
        //console.log(ele)
        return(
            <div key={ele.id}>
                <h1>Category: <b>{ele.category}</b></h1>
                <p>Title: <b>{ele.title}</b></p>
                <Link to={`/product/${ele.id}`}>View Details</Link>
                <hr />
            </div>
        )
      })}
    </div>
  )
}

export default Products


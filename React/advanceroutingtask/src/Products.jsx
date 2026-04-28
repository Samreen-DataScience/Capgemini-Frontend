import React from 'react'
import items from "./Data"
import {Link} from "react-router-dom"

const Products = () => {
  return (
    <div>
      {items.map((ele)=>{
       return(
        <div key={ele.id}>
            <h1>Name: <b>{ele.name}</b></h1>
            <h1>Price: <b>{ele.price}</b></h1>
            <Link to={`/products/${ele.id}`}>View Details</Link>
        </div>
       )
      })}
    </div>
  )
}

export default Products

import React from 'react'
import { useParams } from 'react-router-dom'
import items from './Data';

const ProductDetails = () => {
    let obj = useParams()
    console.log(obj);
    let {id} = obj
    let actualProduct = items.find((item)=>{
        return item.id === Number(id)
    })
    
  return (
    <div>
      <h1>Name: <b>{actualProduct.name}</b></h1>
      <h1>Price: <b>{actualProduct.price}</b></h1>
      
    </div>
  )
}

export default ProductDetails


// import React from 'react'
// import { useParams } from "react-router-dom"
// import items from './Data'

// const ProductDetails = () => {
//     let obj = useParams()
//       let {id} = obj 
//       console.log(obj);

      
//       let actualProducts = items.find((item)=>{
//         return item.id === Number(id)
//       })

//       function handleClick(){
//         alert("Item added to cart successfully")
//       }
//   return (
//     <div style={{border:"2px solid grey ",width:"400px",textAlign:"center",margin:"40px auto",padding:"10px"}}>
//       <h1>Product Details Page</h1>
//       <hr />
//       <h1>Name: {actualProducts.name}</h1>
//       <h2>Brand: {actualProducts.brand}</h2>
//       <h3>Price: {actualProducts.price}</h3>
//       <button onClick={handleClick} style={{backgroundColor:"green",padding:"6px 15px",color:"white"}}>Add to cart</button>

     
//     </div>
//   )
// }

// export default ProductDetails



import React from 'react'
import { useParams } from "react-router-dom"
import { useEffect, useState } from 'react'

const ProductDetails = () => {
  let { id } = useParams()
  let [product, setProduct] = useState(null)

  useEffect(() => {
    async function fetchProduct() {
      try {
        let res = await fetch(`https://fakestoreapi.com/products/${id}`)
        let data = await res.json()
        setProduct(data)
      } catch (error) {
        console.log(error)
      }
    }
    fetchProduct()
  }, [id])

  if (!product) {
    return <div>Loading...</div>
  }

  return (
    <div style={{border:"2px solid black",backgroundColor:"#eee",width:"600px",borderRadius:"10px",textAlign:"center",margin:"60px auto",padding:"15px",height:"500px"}}>
      <div style={{display:"flex",justifyContent:"center",border:"1px solid grey",width:"200px",height:"200px",margin:"5px auto",padding:"10px",borderRadius:"8px",backgroundColor:"white"}}>
        <img style={{height:"200px"}} src={product.image} alt={product.title} />
        </div>
      <h3><i>Title:</i> <b>{product.title}</b></h3>
      <h4><i>Price:</i> <b>${product.price}</b></h4>
      <h4><i>Description:</i> {product.description}</h4>
    </div>
  )
}

export default ProductDetails


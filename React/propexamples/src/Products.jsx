import React from 'react'

const Products = (prop) => {
    console.log(prop);
    let {productsData} = prop
    console.log(productsData);
    
  return (
    <div>
      {productsData.map((product, index) => (
        <div key={index}>
          <img src={product.image} alt={product.name} />
          <h2>{product.name}</h2>
          <p>Price: ${product.price}</p>
        </div>
      ))}
    </div>
  )
}

export default Products

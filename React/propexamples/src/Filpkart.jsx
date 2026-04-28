import React from 'react'
import Headsets from "../src/Headsets.png"
import Mobile from "../src/Mobile.png"
import TV from "../src/TV.png"
import Watch from "../src/Watch.png"
import Products from './Products'

const Filpkart = () => {
    let products = [
        {
           image : "Headsets",
           name: "Headsets",
           price: 1200
        },
        {
            image : "Mobile",
            name: "Mobile",
            price: 12000    
        },
        {
            image: "TV",
            name: "Television",
            price: 15000
        },
        {
            image: "Watch",
            name: "Watch",
            price: 18000
        }
     ]

  return (
    <div>
      <Products productsData={products}/>
    </div>
  )
}

export default Filpkart

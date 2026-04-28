import { useMemo, useState } from 'react'
import './App.css'

import laptopImg from './laptop.png'
import mobileImg from './mobile.png'
import mouseImg from './mouse.png'
import fridgeImg from './fridge.png'
import acImg from './AC.png'
import washingMachineImg from './wahingmachine.png'
import headphonesImg from './headphones.png'
import watchImg from './watch.png'

const products = [
  { id: 1, name: 'Laptop', price: 65000, image: laptopImg },
  { id: 2, name: 'Mobile', price: 28000, image: mobileImg },
  { id: 3, name: 'Mouse', price: 900, image: mouseImg },
  { id: 4, name: 'Fridge', price: 32000, image: fridgeImg },
  { id: 5, name: 'AC', price: 41000, image: acImg },
  { id: 6, name: 'Washing Machine', price: 26000, image: washingMachineImg },
  { id: 7, name: 'Headphones', price: 3500, image: headphonesImg },
  { id: 8, name: 'Watch', price: 2200, image: watchImg },
]

const App = () => {
  const [cart, setCart] = useState({})

  const addToCart = (productId) => {
    setCart((prevCart) => ({
      ...prevCart,
      [productId]: (prevCart[productId] || 0) + 1,
    }))
  }

  const decreaseQuantity = (productId) => {
    setCart((prevCart) => {
      const quantity = prevCart[productId] || 0

      if (quantity <= 1) {
        const updatedCart = { ...prevCart }
        delete updatedCart[productId]
        return updatedCart
      }

      return {
        ...prevCart,
        [productId]: quantity - 1,
      }
    })
  }

  const removeFromCart = (productId) => {
    setCart((prevCart) => {
      const updatedCart = { ...prevCart }
      delete updatedCart[productId]
      return updatedCart
    })
  }

  const cartItems = useMemo(
    () => products.filter((product) => cart[product.id]),
    [cart]
  )

  const totalProductCount = useMemo(
    () => Object.values(cart).reduce((total, quantity) => total + quantity, 0),
    [cart]
  )

  return (
    <div className="cart-page">
      <h1 className="page-title">Product Cart</h1>

      <div className="layout-grid">
        <section className="panel">
          <h2>All Products</h2>
          <div className="product-list">
            {products.map((product) => (
              <article className="product-card" key={product.id}>
                <img src={product.image} alt={product.name} />
                <h3>{product.name}</h3>
                <p>Price: Rs {product.price.toLocaleString()}</p>
                <button onClick={() => addToCart(product.id)}>Add To Cart</button>
              </article>
            ))}
          </div>
        </section>

        <section className="panel cart-panel">
          <div className="cart-header-row">
            <h2>Cart Items</h2>
            <span className="count-badge">Total Items: {totalProductCount}</span>
          </div>

          {cartItems.length === 0 ? (
            <p className="empty-text">No products added yet.</p>
          ) : (
            <div className="cart-list">
              {cartItems.map((item) => (
                <article className="cart-item" key={item.id}>
                  <img src={item.image} alt={item.name} />

                  <div className="cart-item-info">
                    <h3>{item.name}</h3>
                    <p>Rs {item.price.toLocaleString()}</p>
                    <p>Quantity: {cart[item.id]}</p>
                  </div>

                  <div className="cart-actions">
                    <button
                      className="qty-btn"
                      onClick={() => decreaseQuantity(item.id)}
                    >
                      -
                    </button>
                    <button className="qty-btn" onClick={() => addToCart(item.id)}>
                      +
                    </button>
                    <button
                      className="remove-btn"
                      onClick={() => removeFromCart(item.id)}
                    >
                      Remove
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </section>
      </div>
    </div>
  )
}

export default App

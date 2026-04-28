import React, { useMemo, useState } from 'react'
import './forms.css'
import Laptop from './laptop.png'
import Phone from './phone.png'
import Headphones from './headsets.png'
import Watch from './watch.png'
import Tab from './tab.png'
import Bluetooth from './bluetooth.png'
import Ac from './Ac.png'
import Keyboard from './keyboard.png'

const productsData = [
	{ id: 1, name: 'Laptop', price: 50000, image: Laptop },
	{ id: 2, name: 'Phone', price: 20000, image: Phone },
	{ id: 3, name: 'Headphones', price: 2000, image: Headphones },
	{ id: 4, name: 'Watch', price: 3000, image: Watch },
	{ id: 5, name: 'Tablet', price: 28000, image: Tab },
	{ id: 6, name: 'Bluetooth Speaker', price: 4500, image: Bluetooth },
	{ id: 7, name: 'Air Conditioner', price: 38000, image: Ac },
	{ id: 8, name: 'Wireless Keyboard', price: 2200, image: Keyboard },
]

const Task = () => {
	const [cart, setCart] = useState([])

	const addToCart = (product) => {
		setCart((prevCart) => [...prevCart, product])
	}

	const removeFromCart = (productId) => {
		setCart((prevCart) => {
			const index = prevCart.findIndex((item) => item.id === productId)
			if (index === -1) {
				return prevCart
			}

			return prevCart.filter((_, itemIndex) => itemIndex !== index)
		})
	}

	const cartItems = useMemo(() => {
		const grouped = new Map()

		cart.forEach((item) => {
			const existing = grouped.get(item.id)
			if (existing) {
				existing.quantity += 1
			} else {
				grouped.set(item.id, { ...item, quantity: 1 })
			}
		})

		return Array.from(grouped.values())
	}, [cart])

	const totalPrice = cart.reduce((acc, item) => acc + item.price, 0)

	return (
		<div className='shop-page'>
			<div className='shop-wrapper'>
				<h1 className='shop-title'>Shopping Store</h1>

				<div className='shop-layout'>
					<section className='products-panel'>
						<h2 className='panel-title'>Products</h2>
						<div className='product-grid'>
							{productsData.map((product) => (
								<div key={product.id} className='product-card'>
									<div className='product-image-wrap'>
										<img
											src={product.image}
											alt={product.name}
											className='product-image'
										/>
									</div>

									<div className='product-body'>
										<h3 className='product-name'>{product.name}</h3>
										<p className='product-price'>Rs. {product.price}</p>
									</div>

									<button
										onClick={() => addToCart(product)}
										className='add-cart-btn'
									>
										Add To Cart
									</button>
								</div>
							))}
						</div>
					</section>

					<aside className='cart-panel'>
						<h2 className='cart-title'>Cart ({cart.length})</h2>

						{cartItems.length === 0 ? (
							<p className='cart-empty'>No items in cart.</p>
						) : (
							<>
								<ul className='cart-list'>
									{cartItems.map((item) => (
										<li key={item.id} className='cart-item'>
											<div className='cart-item-left'>
												<img
													src={item.image}
													alt={item.name}
													className='cart-item-image'
												/>
												<div className='cart-item-info'>
													<p className='cart-item-name'>{item.name}</p>
													<p className='cart-item-meta'>
														Qty: {item.quantity} x Rs. {item.price}
													</p>
												</div>
											</div>

											<div className='cart-item-right'>
												<p className='cart-item-total'>
													Rs. {item.price * item.quantity}
												</p>
												<button
													onClick={() => removeFromCart(item.id)}
													className='remove-btn'
												>
													Remove
												</button>
											</div>
										</li>
									))}
								</ul>

								<h3 className='cart-grand-total'>Total: Rs. {totalPrice}</h3>
							</>
						)}
					</aside>
				</div>
			</div>
		</div>
	)
}

export default Task

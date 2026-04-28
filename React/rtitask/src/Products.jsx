import React, { useEffect } from 'react'
import { useDispatch, useSelector } from 'react-redux'
import { fetchProducts } from './productSlice'
import './products.css'

const Products = () => {
  const dispatch = useDispatch()
  const { products, isLoading, isError, error } = useSelector((state) => state.products)

  useEffect(() => {
    dispatch(fetchProducts())
  }, [dispatch])

  if (isLoading) {
    return <div className="loading">Loading products...</div>
  }

  if (isError) {
    return <div className="error">Error: {error || 'Failed to load products'}</div>
  }

  return (
    <div className="products-container">
      <h1 className="page-title">Our Products</h1>
      <div className="products-grid">
        {products?.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-wrapper">
              <img
                src={product.images?.[0] || 'https://via.placeholder.com/250x250?text=No+Image'}
                alt={product.title}
                className="product-image"
              />
            </div>
            <div className="product-details">
              <h2 className="product-name">{product.title}</h2>
              <p className="product-desc">
                {product.description?.substring(0, 80)}...
              </p>
              <div className="product-footer">
                <span className="product-price">${product.price}</span>
                <span className="product-category">{product.category?.name}</span>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products

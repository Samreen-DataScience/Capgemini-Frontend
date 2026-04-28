import React from 'react'
import { useGetProductsQuery } from './productApi'
import './products.css'

const Products = () => {
  const { data: products, isLoading, isError, error } = useGetProductsQuery()

  if (isLoading) {
    return <div className="loading">Loading products...</div>
  }

  if (isError) {
    return <div className="error">Error: {error?.message || 'Failed to load products'}</div>
  }

  return (
    <div className="products-container">
      <h1 className="products-title">Products</h1>
      <div className="products-grid">
        {products?.map((product) => (
          <div key={product.id} className="product-card">
            <div className="product-image-container">
              <img
                src={product.images?.[0] || 'https://via.placeholder.com/300'}
                alt={product.title}
                className="product-image"
              />
            </div>
            <div className="product-info">
              <h2 className="product-title">{product.title}</h2>
              <p className="product-description">
                {product.description?.substring(0, 100)}...
              </p>
              <p className="product-price">${product.price}</p>
              <p className="product-category">
                <strong>Category:</strong> {product.category?.name || 'N/A'}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Products

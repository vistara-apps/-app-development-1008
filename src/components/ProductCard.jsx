import React from 'react'
import { Link } from 'react-router-dom'
import { ShoppingCart, Eye, MapPin } from 'lucide-react'
import { useApp } from '../context/AppContext'

const ProductCard = ({ product, variant = 'default' }) => {
  const { addToCart, getArtisanById } = useApp()
  const artisan = getArtisanById(product.artisanId)

  const handleAddToCart = (e) => {
    e.preventDefault()
    addToCart(product)
  }

  return (
    <div className="card group hover:shadow-lg transition-all duration-300 overflow-hidden p-0">
      <Link to={`/product/${product.id}`}>
        <div className="relative overflow-hidden">
          <img
            src={product.images[0]}
            alt={product.name}
            className="w-full h-48 sm:h-56 object-cover group-hover:scale-105 transition-transform duration-300"
          />
          {product.arEnabled && (
            <div className="absolute top-2 right-2 bg-accent text-white px-2 py-1 rounded-md text-xs font-medium">
              AR Preview
            </div>
          )}
          <div className="absolute inset-0 bg-black bg-opacity-0 group-hover:bg-opacity-20 transition-all duration-300 flex items-center justify-center">
            <Eye className="w-8 h-8 text-white opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
          </div>
        </div>
      </Link>
      
      <div className="p-4 sm:p-6">
        <div className="mb-2">
          <Link to={`/artisan/${artisan.id}`} className="text-sm text-primary hover:underline">
            {artisan.name}
          </Link>
        </div>
        
        <Link to={`/product/${product.id}`}>
          <h3 className="font-semibold text-text-primary mb-2 group-hover:text-primary transition-colors line-clamp-2">
            {product.name}
          </h3>
        </Link>
        
        <p className="text-sm text-text-secondary mb-3 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center text-xs text-text-secondary mb-4">
          <MapPin className="w-3 h-3 mr-1" />
          {product.location}
        </div>
        
        <div className="flex items-center justify-between">
          <span className="text-xl font-bold text-primary">${product.price}</span>
          <button
            onClick={handleAddToCart}
            className="btn-primary text-sm px-4 py-2"
          >
            <ShoppingCart className="w-4 h-4" />
            Add to Cart
          </button>
        </div>
      </div>
    </div>
  )
}

export default ProductCard
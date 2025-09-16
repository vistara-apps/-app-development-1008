import React, { useState } from 'react'
import { useParams, Link } from 'react-router-dom'
import { 
  ShoppingCart, 
  Heart, 
  Share2, 
  MapPin, 
  Star, 
  ArrowLeft,
  Camera,
  Package,
  Truck,
  Shield
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import ImageGallery from '../components/ImageGallery'

const ProductDetail = () => {
  const { id } = useParams()
  const { getProductById, getArtisanById, addToCart } = useApp()
  const [showARView, setShowARView] = useState(false)
  
  const product = getProductById(id)
  const artisan = product ? getArtisanById(product.artisanId) : null

  if (!product || !artisan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="heading2 mb-4">Product not found</h2>
          <Link to="/marketplace" className="btn-primary">
            <ArrowLeft className="w-4 h-4" />
            Back to Marketplace
          </Link>
        </div>
      </div>
    )
  }

  const handleAddToCart = () => {
    addToCart(product)
  }

  const features = [
    {
      icon: Package,
      title: 'Handcrafted Quality',
      description: 'Made with care by skilled artisans'
    },
    {
      icon: Truck,
      title: 'Fast Shipping',
      description: 'Free shipping on orders over $50'
    },
    {
      icon: Shield,
      title: 'Satisfaction Guarantee',
      description: '30-day return policy'
    }
  ]

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Breadcrumb */}
        <nav className="flex items-center space-x-2 text-sm text-text-secondary mb-8">
          <Link to="/" className="hover:text-primary">Home</Link>
          <span>/</span>
          <Link to="/marketplace" className="hover:text-primary">Marketplace</Link>
          <span>/</span>
          <span className="text-text-primary">{product.name}</span>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Product Images */}
          <div>
            <ImageGallery images={product.images} alt={product.name} />
            
            {product.arEnabled && (
              <div className="mt-6">
                <button
                  onClick={() => setShowARView(!showARView)}
                  className="btn-secondary w-full"
                >
                  <Camera className="w-5 h-5" />
                  {showARView ? 'Exit AR View' : 'Try AR Preview'}
                </button>
                
                {showARView && (
                  <div className="mt-4 p-6 bg-gradient-to-br from-accent/10 to-primary/10 rounded-lg text-center">
                    <Camera className="w-12 h-12 text-accent mx-auto mb-4" />
                    <h3 className="heading2 mb-2">AR Preview Mode</h3>
                    <p className="text-text-secondary">
                      Point your camera at a flat surface to see how this product 
                      would look in your space.
                    </p>
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Product Info */}
          <div>
            {/* Artisan Info */}
            <div className="mb-6">
              <Link 
                to={`/artisan/${artisan.id}`}
                className="flex items-center space-x-3 hover:bg-gray-50 p-3 rounded-lg transition-colors"
              >
                <img
                  src={artisan.profileImage}
                  alt={artisan.name}
                  className="w-12 h-12 object-cover rounded-full"
                />
                <div>
                  <p className="font-medium text-primary">{artisan.name}</p>
                  <p className="text-sm text-text-secondary">{artisan.craftType}</p>
                </div>
              </Link>
            </div>

            <h1 className="heading1 mb-4">{product.name}</h1>
            
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-3xl font-bold text-primary">${product.price}</span>
              <div className="flex items-center">
                <Star className="w-5 h-5 text-yellow-400 fill-current" />
                <span className="ml-1 text-text-secondary">4.8 (23 reviews)</span>
              </div>
            </div>

            <div className="flex items-center text-text-secondary mb-6">
              <MapPin className="w-4 h-4 mr-1" />
              {product.location}
            </div>

            <p className="body text-text-secondary mb-8 leading-relaxed">
              {product.description}
            </p>

            {/* Actions */}
            <div className="flex flex-col sm:flex-row gap-4 mb-8">
              <button
                onClick={handleAddToCart}
                className="btn-primary flex-1"
              >
                <ShoppingCart className="w-5 h-5" />
                Add to Cart
              </button>
              <button className="btn-secondary">
                <Heart className="w-5 h-5" />
                Wishlist
              </button>
              <button className="btn-ghost">
                <Share2 className="w-5 h-5" />
                Share
              </button>
            </div>

            {/* Features */}
            <div className="space-y-4 mb-8">
              {features.map((feature, index) => (
                <div key={index} className="flex items-start space-x-3">
                  <div className="w-8 h-8 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0 mt-1">
                    <feature.icon className="w-4 h-4 text-primary" />
                  </div>
                  <div>
                    <h4 className="font-medium text-text-primary">{feature.title}</h4>
                    <p className="text-sm text-text-secondary">{feature.description}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Product Details */}
            <div className="border-t border-gray-200 pt-8">
              <h3 className="heading2 mb-4">Product Details</h3>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-text-secondary">Category:</span>
                  <span className="text-text-primary capitalize">{product.category}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Availability:</span>
                  <span className="text-green-600">In Stock</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Shipping:</span>
                  <span className="text-text-primary">2-3 business days</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-text-secondary">Care Instructions:</span>
                  <span className="text-text-primary">Hand wash recommended</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        <section className="mt-20">
          <h2 className="heading1 mb-8">More from {artisan.name}</h2>
          <div className="text-center py-16 bg-gray-50 rounded-lg">
            <p className="text-text-secondary">Related products would be displayed here</p>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ProductDetail
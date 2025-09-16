import React from 'react'
import { useParams } from 'react-router-dom'
import { 
  MapPin, 
  Star, 
  ExternalLink, 
  Instagram, 
  Globe,
  Mail,
  Phone
} from 'lucide-react'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'

const ArtisanProfile = () => {
  const { id } = useParams()
  const { getArtisanById, getProductsByArtisan } = useApp()
  
  const artisan = getArtisanById(id)
  const products = artisan ? getProductsByArtisan(artisan.id) : []

  if (!artisan) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h2 className="heading2 mb-4">Artisan not found</h2>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Hero Section */}
        <div className="bg-gradient-to-br from-primary/10 via-accent/5 to-background rounded-xl p-8 lg:p-12 mb-12">
          <div className="flex flex-col lg:flex-row items-center lg:items-start space-y-6 lg:space-y-0 lg:space-x-8">
            {/* Profile Image */}
            <img
              src={artisan.profileImage}
              alt={artisan.name}
              className="w-32 h-32 lg:w-40 lg:h-40 object-cover rounded-full"
            />
            
            {/* Info */}
            <div className="flex-1 text-center lg:text-left">
              <h1 className="heading1 mb-2">{artisan.name}</h1>
              <p className="text-xl text-accent font-medium mb-4">{artisan.craftType}</p>
              
              <div className="flex items-center justify-center lg:justify-start space-x-6 mb-4">
                <div className="flex items-center">
                  <Star className="w-5 h-5 text-yellow-400 fill-current" />
                  <span className="ml-1 font-medium">{artisan.rating}</span>
                  <span className="ml-1 text-text-secondary">({artisan.reviewCount} reviews)</span>
                </div>
                <div className="flex items-center text-text-secondary">
                  <MapPin className="w-4 h-4 mr-1" />
                  {artisan.location}
                </div>
              </div>
              
              <p className="body text-text-secondary mb-6 max-w-2xl">
                {artisan.bio}
              </p>
              
              {/* Contact/Social Links */}
              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4">
                {artisan.websiteUrl && (
                  <a
                    href={artisan.websiteUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary"
                  >
                    <Globe className="w-4 h-4" />
                    Visit Website
                  </a>
                )}
                <button className="btn-ghost">
                  <Mail className="w-4 h-4" />
                  Contact
                </button>
                {artisan.socialLinks?.map((social, index) => (
                  <button key={index} className="btn-ghost">
                    <Instagram className="w-4 h-4" />
                    {social}
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary mb-1">{products.length}</div>
            <div className="text-sm text-text-secondary">Products</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary mb-1">{artisan.reviewCount}</div>
            <div className="text-sm text-text-secondary">Reviews</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary mb-1">{artisan.rating}</div>
            <div className="text-sm text-text-secondary">Rating</div>
          </div>
          <div className="card text-center">
            <div className="text-2xl font-bold text-primary mb-1">3+</div>
            <div className="text-sm text-text-secondary">Years</div>
          </div>
        </div>

        {/* About Section */}
        <section className="mb-12">
          <div className="card">
            <h2 className="heading2 mb-6">About {artisan.name}</h2>
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
              <div>
                <h3 className="font-semibold text-text-primary mb-3">Craft & Passion</h3>
                <p className="text-text-secondary mb-4">
                  Specializing in {artisan.craftType.toLowerCase()}, {artisan.name} brings years of 
                  experience and passion to every piece created. Each item is carefully crafted 
                  with attention to detail and quality that reflects true artisanship.
                </p>
                <h3 className="font-semibold text-text-primary mb-3">Materials & Process</h3>
                <p className="text-text-secondary">
                  Using sustainable and high-quality materials, every product is made with 
                  traditional techniques combined with modern innovation to ensure durability 
                  and beauty.
                </p>
              </div>
              <div>
                <h3 className="font-semibold text-text-primary mb-3">Location & Community</h3>
                <p className="text-text-secondary mb-4">
                  Based in {artisan.location}, {artisan.name} is proud to be part of the 
                  local artisan community, contributing to sustainable and ethical craft practices.
                </p>
                <h3 className="font-semibold text-text-primary mb-3">Custom Orders</h3>
                <p className="text-text-secondary">
                  Interested in a custom piece? {artisan.name} welcomes custom orders and 
                  collaborations. Get in touch to discuss your vision.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Products Section */}
        <section>
          <div className="flex items-center justify-between mb-8">
            <h2 className="heading1">Products by {artisan.name}</h2>
            <span className="text-text-secondary">{products.length} items</span>
          </div>
          
          {products.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {products.map((product) => (
                <ProductCard key={product.id} product={product} />
              ))}
            </div>
          ) : (
            <div className="card text-center py-12">
              <p className="text-text-secondary">No products available yet.</p>
            </div>
          )}
        </section>

        {/* Reviews Section */}
        <section className="mt-12">
          <h2 className="heading1 mb-8">Customer Reviews</h2>
          <div className="card">
            <div className="text-center py-12">
              <Star className="w-12 h-12 text-gray-400 mx-auto mb-4" />
              <p className="text-text-secondary">Customer reviews would be displayed here</p>
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

export default ArtisanProfile
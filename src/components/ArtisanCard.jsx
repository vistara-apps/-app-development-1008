import React from 'react'
import { Link } from 'react-router-dom'
import { MapPin, Star, ExternalLink } from 'lucide-react'

const ArtisanCard = ({ artisan, variant = 'vertical' }) => {
  if (variant === 'horizontal') {
    return (
      <div className="card flex flex-col sm:flex-row items-start space-y-4 sm:space-y-0 sm:space-x-6">
        <img
          src={artisan.profileImage}
          alt={artisan.name}
          className="w-full sm:w-24 h-24 object-cover rounded-lg"
        />
        <div className="flex-1 min-w-0">
          <Link to={`/artisan/${artisan.id}`}>
            <h3 className="heading2 text-lg hover:text-primary transition-colors">
              {artisan.name}
            </h3>
          </Link>
          <p className="text-accent font-medium mb-2">{artisan.craftType}</p>
          <p className="text-text-secondary mb-3 line-clamp-2">{artisan.bio}</p>
          <div className="flex items-center justify-between">
            <div className="flex items-center text-sm text-text-secondary">
              <MapPin className="w-4 h-4 mr-1" />
              {artisan.location}
            </div>
            <div className="flex items-center">
              <Star className="w-4 h-4 text-yellow-400 fill-current" />
              <span className="ml-1 text-sm text-text-secondary">
                {artisan.rating} ({artisan.reviewCount})
              </span>
            </div>
          </div>
        </div>
      </div>
    )
  }

  return (
    <div className="card text-center group hover:shadow-lg transition-all duration-300">
      <img
        src={artisan.profileImage}
        alt={artisan.name}
        className="w-20 h-20 object-cover rounded-full mx-auto mb-4 group-hover:scale-105 transition-transform duration-300"
      />
      <Link to={`/artisan/${artisan.id}`}>
        <h3 className="heading2 text-lg mb-2 hover:text-primary transition-colors">
          {artisan.name}
        </h3>
      </Link>
      <p className="text-accent font-medium mb-2">{artisan.craftType}</p>
      <p className="text-text-secondary text-sm mb-4 line-clamp-3">{artisan.bio}</p>
      
      <div className="flex items-center justify-center mb-3">
        <Star className="w-4 h-4 text-yellow-400 fill-current" />
        <span className="ml-1 text-sm text-text-secondary">
          {artisan.rating} ({artisan.reviewCount} reviews)
        </span>
      </div>
      
      <div className="flex items-center justify-center text-sm text-text-secondary mb-4">
        <MapPin className="w-4 h-4 mr-1" />
        {artisan.location}
      </div>
      
      <Link to={`/artisan/${artisan.id}`} className="btn-secondary w-full">
        View Profile
        <ExternalLink className="w-4 h-4" />
      </Link>
    </div>
  )
}

export default ArtisanCard
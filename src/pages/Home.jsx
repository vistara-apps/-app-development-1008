import React from 'react'
import { Link } from 'react-router-dom'
import { ArrowRight, Users, Award, Globe, Sparkles } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'
import ArtisanCard from '../components/ArtisanCard'

const Home = () => {
  const { products, artisans } = useApp()
  const featuredProducts = products.slice(0, 4)
  const featuredArtisans = artisans.slice(0, 3)

  const features = [
    {
      icon: Users,
      title: 'Connect with Local Artisans',
      description: 'Discover talented creators in your community and support local craftsmanship.'
    },
    {
      icon: Award,
      title: 'Curated Quality',
      description: 'Every product is handpicked for exceptional quality and unique artistry.'
    },
    {
      icon: Globe,
      title: 'AR Product Previews',
      description: 'Visualize products in your space with cutting-edge augmented reality.'
    },
    {
      icon: Sparkles,
      title: 'Unique Handmade Goods',
      description: 'Find one-of-a-kind pieces that tell a story and support sustainable craft.'
    }
  ]

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary/10 via-accent/5 to-background py-20 lg:py-32">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="display text-4xl lg:text-6xl mb-6 animate-slide-up">
              Connect with Local Artisans,
              <span className="text-primary block">Discover Unique Handmade Goods</span>
            </h1>
            <p className="body text-lg lg:text-xl text-text-secondary mb-8 animate-fade-in">
              A curated marketplace celebrating local craftsmanship and connecting you with 
              talented artisans in your community.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-slide-up">
              <Link to="/marketplace" className="btn-primary text-lg px-8 py-4">
                Explore Marketplace
                <ArrowRight className="w-5 h-5" />
              </Link>
              <Link to="/dashboard" className="btn-secondary text-lg px-8 py-4">
                Join as Artisan
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="heading1 mb-4">Why Choose ArtisanHub?</h2>
            <p className="body text-text-secondary max-w-2xl mx-auto">
              We're more than just a marketplace - we're a community dedicated to 
              celebrating and supporting local artisans.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center group">
                <div className="w-16 h-16 bg-primary/10 rounded-full flex items-center justify-center mx-auto mb-4 group-hover:bg-primary/20 transition-colors">
                  <feature.icon className="w-8 h-8 text-primary" />
                </div>
                <h3 className="heading2 text-lg mb-3">{feature.title}</h3>
                <p className="caption text-text-secondary">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Products */}
      <section className="py-20">
        <div className="max-w-6xl mx-auto px-4">
          <div className="flex items-center justify-between mb-12">
            <div>
              <h2 className="heading1 mb-2">Featured Products</h2>
              <p className="body text-text-secondary">
                Handpicked selections from our talented artisan community
              </p>
            </div>
            <Link to="/marketplace" className="btn-ghost">
              View All
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {featuredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </div>
      </section>

      {/* Featured Artisans */}
      <section className="py-20 bg-surface">
        <div className="max-w-6xl mx-auto px-4">
          <div className="text-center mb-12">
            <h2 className="heading1 mb-4">Meet Our Artisans</h2>
            <p className="body text-text-secondary max-w-2xl mx-auto">
              Get to know the talented creators behind the beautiful handmade products 
              in our marketplace.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {featuredArtisans.map((artisan) => (
              <ArtisanCard key={artisan.id} artisan={artisan} />
            ))}
          </div>
          
          <div className="text-center mt-12">
            <Link to="/marketplace" className="btn-primary">
              Discover More Artisans
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-r from-primary to-primary/80">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="heading1 text-white mb-4">
            Ready to Start Your Artisan Journey?
          </h2>
          <p className="body text-white/90 mb-8 text-lg">
            Join our community of creators and bring your handmade goods to 
            customers who appreciate true craftsmanship.
          </p>
          <Link to="/dashboard" className="btn-secondary text-lg px-8 py-4 bg-white text-primary hover:bg-gray-100">
            Get Started Today
            <ArrowRight className="w-5 h-5" />
          </Link>
        </div>
      </section>
    </div>
  )
}

export default Home
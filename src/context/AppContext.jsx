import React, { createContext, useContext, useState } from 'react'

const AppContext = createContext()

export const useApp = () => {
  const context = useContext(AppContext)
  if (!context) {
    throw new Error('useApp must be used within an AppProvider')
  }
  return context
}

export const AppProvider = ({ children }) => {
  const [user, setUser] = useState(null)
  const [cart, setCart] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('all')
  const [selectedLocation, setSelectedLocation] = useState('all')

  // Mock data
  const [artisans] = useState([
    {
      id: 1,
      name: 'Sarah Chen',
      craftType: 'Ceramics',
      bio: 'Creating beautiful handmade pottery inspired by nature.',
      location: 'San Francisco, CA',
      profileImage: 'https://images.unsplash.com/photo-1494790108755-2616b612b47c?w=400',
      websiteUrl: 'https://sarahceramics.com',
      socialLinks: ['@sarahceramics'],
      rating: 4.9,
      reviewCount: 127
    },
    {
      id: 2,
      name: 'Marcus Wood',
      craftType: 'Woodworking',
      bio: 'Crafting sustainable furniture and home decor from reclaimed wood.',
      location: 'Portland, OR',
      profileImage: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
      websiteUrl: 'https://marcuswood.co',
      socialLinks: ['@marcuswood'],
      rating: 4.8,
      reviewCount: 89
    },
    {
      id: 3,
      name: 'Elena Rodriguez',
      craftType: 'Textiles',
      bio: 'Hand-woven scarves and blankets using traditional techniques.',
      location: 'Austin, TX',
      profileImage: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
      websiteUrl: 'https://elenaweaves.com',
      socialLinks: ['@elenaweaves'],
      rating: 4.9,
      reviewCount: 156
    }
  ])

  const [products] = useState([
    {
      id: 1,
      artisanId: 1,
      name: 'Ocean Wave Ceramic Bowl',
      description: 'Hand-thrown ceramic bowl with ocean-inspired glaze patterns.',
      price: 45,
      images: [
        'https://images.unsplash.com/photo-1578662996442-48f60103fc96?w=600',
        'https://images.unsplash.com/photo-1610701596061-2ecf227e85b2?w=600'
      ],
      category: 'ceramics',
      location: 'San Francisco, CA',
      arEnabled: true,
      inStock: true
    },
    {
      id: 2,
      artisanId: 2,
      name: 'Reclaimed Wood Coffee Table',
      description: 'Beautiful coffee table made from 100-year-old reclaimed barn wood.',
      price: 350,
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
        'https://images.unsplash.com/photo-1555041469-a586c61ea9bc?w=600'
      ],
      category: 'furniture',
      location: 'Portland, OR',
      arEnabled: true,
      inStock: true
    },
    {
      id: 3,
      artisanId: 3,
      name: 'Alpaca Wool Scarf',
      description: 'Luxuriously soft hand-woven scarf made from pure alpaca wool.',
      price: 85,
      images: [
        'https://images.unsplash.com/photo-1544966503-7cc5ac882d5a?w=600',
        'https://images.unsplash.com/photo-1591047139829-d91aecb6caea?w=600'
      ],
      category: 'textiles',
      location: 'Austin, TX',
      arEnabled: false,
      inStock: true
    },
    {
      id: 4,
      artisanId: 1,
      name: 'Ceramic Mug Set',
      description: 'Set of 4 handmade ceramic mugs perfect for morning coffee.',
      price: 68,
      images: [
        'https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=600',
        'https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=600'
      ],
      category: 'ceramics',
      location: 'San Francisco, CA',
      arEnabled: false,
      inStock: true
    },
    {
      id: 5,
      artisanId: 2,
      name: 'Wooden Cutting Board',
      description: 'Premium end-grain cutting board made from sustainable hardwood.',
      price: 75,
      images: [
        'https://images.unsplash.com/photo-1556909114-f6e7ad7d3136?w=600',
        'https://images.unsplash.com/photo-1565299624946-b28f40a0ca4b?w=600'
      ],
      category: 'kitchenware',
      location: 'Portland, OR',
      arEnabled: false,
      inStock: true
    },
    {
      id: 6,
      artisanId: 3,
      name: 'Hand-woven Throw Blanket',
      description: 'Cozy throw blanket woven with organic cotton and wool blend.',
      price: 120,
      images: [
        'https://images.unsplash.com/photo-1586023492125-27b2c045efd7?w=600',
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=600'
      ],
      category: 'textiles',
      location: 'Austin, TX',
      arEnabled: true,
      inStock: true
    }
  ])

  const addToCart = (product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id)
      if (existing) {
        return prev.map(item => 
          item.id === product.id 
            ? { ...item, quantity: item.quantity + 1 }
            : item
        )
      }
      return [...prev, { ...product, quantity: 1 }]
    })
  }

  const removeFromCart = (productId) => {
    setCart(prev => prev.filter(item => item.id !== productId))
  }

  const updateCartQuantity = (productId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(productId)
      return
    }
    setCart(prev => 
      prev.map(item => 
        item.id === productId 
          ? { ...item, quantity }
          : item
      )
    )
  }

  const getCartTotal = () => {
    return cart.reduce((total, item) => total + (item.price * item.quantity), 0)
  }

  const getCartItemCount = () => {
    return cart.reduce((total, item) => total + item.quantity, 0)
  }

  const getFilteredProducts = () => {
    return products.filter(product => {
      const matchesSearch = searchQuery === '' || 
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      
      const matchesCategory = selectedCategory === 'all' || product.category === selectedCategory
      
      const matchesLocation = selectedLocation === 'all' || 
        product.location.toLowerCase().includes(selectedLocation.toLowerCase())
      
      return matchesSearch && matchesCategory && matchesLocation
    })
  }

  const getArtisanById = (id) => {
    return artisans.find(artisan => artisan.id === parseInt(id))
  }

  const getProductById = (id) => {
    return products.find(product => product.id === parseInt(id))
  }

  const getProductsByArtisan = (artisanId) => {
    return products.filter(product => product.artisanId === artisanId)
  }

  const value = {
    user,
    setUser,
    cart,
    addToCart,
    removeFromCart,
    updateCartQuantity,
    getCartTotal,
    getCartItemCount,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedLocation,
    setSelectedLocation,
    artisans,
    products,
    getFilteredProducts,
    getArtisanById,
    getProductById,
    getProductsByArtisan
  }

  return <AppContext.Provider value={value}>{children}</AppContext.Provider>
}
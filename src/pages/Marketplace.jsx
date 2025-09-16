import React from 'react'
import { Filter, Grid, List } from 'lucide-react'
import { useApp } from '../context/AppContext'
import ProductCard from '../components/ProductCard'
import CategoryFilter from '../components/CategoryFilter'
import SearchBar from '../components/SearchBar'

const Marketplace = () => {
  const {
    getFilteredProducts,
    searchQuery,
    setSearchQuery,
    selectedCategory,
    setSelectedCategory,
    selectedLocation,
    setSelectedLocation
  } = useApp()

  const filteredProducts = getFilteredProducts()

  const categories = [
    { value: 'all', label: 'All Categories' },
    { value: 'ceramics', label: 'Ceramics' },
    { value: 'textiles', label: 'Textiles' },
    { value: 'furniture', label: 'Furniture' },
    { value: 'kitchenware', label: 'Kitchenware' },
    { value: 'jewelry', label: 'Jewelry' },
    { value: 'art', label: 'Art' }
  ]

  const locations = [
    { value: 'all', label: 'All Locations' },
    { value: 'san francisco', label: 'San Francisco, CA' },
    { value: 'portland', label: 'Portland, OR' },
    { value: 'austin', label: 'Austin, TX' },
    { value: 'seattle', label: 'Seattle, WA' },
    { value: 'denver', label: 'Denver, CO' }
  ]

  return (
    <div className="min-h-screen py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="heading1 mb-2">Marketplace</h1>
          <p className="body text-text-secondary">
            Discover unique handmade goods from talented local artisans
          </p>
        </div>

        {/* Search and Filters */}
        <div className="bg-surface p-6 rounded-lg shadow-card mb-8">
          <div className="flex flex-col lg:flex-row gap-4 items-start lg:items-center">
            {/* Search */}
            <div className="flex-1 w-full lg:max-w-md">
              <SearchBar
                value={searchQuery}
                onChange={setSearchQuery}
                placeholder="Search products..."
              />
            </div>

            {/* Category Filter */}
            <div className="w-full lg:w-auto">
              <CategoryFilter
                categories={categories}
                selectedCategory={selectedCategory}
                onCategoryChange={setSelectedCategory}
                variant="dropdown"
              />
            </div>

            {/* Location Filter */}
            <div className="w-full lg:w-auto">
              <select
                value={selectedLocation}
                onChange={(e) => setSelectedLocation(e.target.value)}
                className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent bg-surface w-full lg:w-auto"
              >
                {locations.map((location) => (
                  <option key={location.value} value={location.value}>
                    {location.label}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Mobile Category Tabs */}
          <div className="mt-6 lg:hidden">
            <CategoryFilter
              categories={categories}
              selectedCategory={selectedCategory}
              onCategoryChange={setSelectedCategory}
              variant="tabs"
            />
          </div>
        </div>

        {/* Desktop Category Tabs */}
        <div className="hidden lg:block mb-8">
          <CategoryFilter
            categories={categories}
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            variant="tabs"
          />
        </div>

        {/* Results Header */}
        <div className="flex items-center justify-between mb-6">
          <p className="text-text-secondary">
            {filteredProducts.length} product{filteredProducts.length !== 1 ? 's' : ''} found
          </p>
          <div className="flex items-center space-x-2">
            <span className="text-sm text-text-secondary">Sort by:</span>
            <select className="text-sm border border-gray-300 rounded px-2 py-1 focus:ring-2 focus:ring-primary focus:border-transparent">
              <option>Featured</option>
              <option>Price: Low to High</option>
              <option>Price: High to Low</option>
              <option>Newest</option>
              <option>Most Popular</option>
            </select>
          </div>
        </div>

        {/* Products Grid */}
        {filteredProducts.length > 0 ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
            {filteredProducts.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        ) : (
          <div className="text-center py-16">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Filter className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="heading2 text-lg mb-2">No products found</h3>
            <p className="text-text-secondary mb-4">
              Try adjusting your search criteria or filters
            </p>
            <button
              onClick={() => {
                setSearchQuery('')
                setSelectedCategory('all')
                setSelectedLocation('all')
              }}
              className="btn-secondary"
            >
              Clear all filters
            </button>
          </div>
        )}

        {/* Load More */}
        {filteredProducts.length > 0 && (
          <div className="text-center mt-12">
            <button className="btn-secondary">
              Load More Products
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Marketplace
import React, { useState } from 'react'
import { 
  Plus, 
  BarChart3, 
  Package, 
  Users, 
  DollarSign,
  TrendingUp,
  Eye,
  ShoppingCart,
  Calendar,
  Settings
} from 'lucide-react'

const Dashboard = () => {
  const [activeTab, setActiveTab] = useState('overview')

  // Mock data for analytics
  const analytics = {
    totalSales: 2340,
    totalViews: 15678,
    totalProducts: 12,
    totalOrders: 89,
    monthlyData: [
      { month: 'Jan', sales: 400, views: 2400 },
      { month: 'Feb', sales: 300, views: 1800 },
      { month: 'Mar', sales: 600, views: 3200 },
      { month: 'Apr', sales: 800, views: 4100 },
      { month: 'May', sales: 700, views: 3800 },
      { month: 'Jun', sales: 900, views: 4500 }
    ]
  }

  const recentOrders = [
    { id: 1, customer: 'Sarah Johnson', product: 'Ocean Wave Bowl', amount: 45, status: 'Completed' },
    { id: 2, customer: 'Mike Chen', product: 'Ceramic Mug Set', amount: 68, status: 'Processing' },
    { id: 3, customer: 'Lisa Park', product: 'Ocean Wave Bowl', amount: 45, status: 'Shipped' }
  ]

  const tabs = [
    { id: 'overview', label: 'Overview', icon: BarChart3 },
    { id: 'products', label: 'Products', icon: Package },
    { id: 'orders', label: 'Orders', icon: ShoppingCart },
    { id: 'analytics', label: 'Analytics', icon: TrendingUp },
    { id: 'events', label: 'Events', icon: Calendar },
    { id: 'settings', label: 'Settings', icon: Settings }
  ]

  const StatCard = ({ title, value, icon: Icon, trend, color = "primary" }) => (
    <div className="card">
      <div className="flex items-center justify-between">
        <div>
          <p className="caption text-text-secondary mb-1">{title}</p>
          <p className={`text-2xl font-bold text-${color}`}>{value}</p>
          {trend && (
            <p className="text-sm text-green-600 flex items-center mt-1">
              <TrendingUp className="w-3 h-3 mr-1" />
              {trend}
            </p>
          )}
        </div>
        <div className={`w-12 h-12 bg-${color}/10 rounded-lg flex items-center justify-center`}>
          <Icon className={`w-6 h-6 text-${color}`} />
        </div>
      </div>
    </div>
  )

  const OverviewTab = () => (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard
          title="Total Sales"
          value={`$${analytics.totalSales.toLocaleString()}`}
          icon={DollarSign}
          trend="+12% this month"
          color="primary"
        />
        <StatCard
          title="Product Views"
          value={analytics.totalViews.toLocaleString()}
          icon={Eye}
          trend="+8% this month"
          color="accent"
        />
        <StatCard
          title="Total Products"
          value={analytics.totalProducts}
          icon={Package}
          color="green-500"
        />
        <StatCard
          title="Total Orders"
          value={analytics.totalOrders}
          icon={ShoppingCart}
          trend="+15% this month"
          color="blue-500"
        />
      </div>

      {/* Charts and Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Sales Chart */}
        <div className="card">
          <h3 className="heading2 mb-6">Sales Overview</h3>
          <div className="h-64 flex items-end justify-between space-x-2">
            {analytics.monthlyData.map((data, index) => (
              <div key={index} className="flex-1 flex flex-col items-center">
                <div
                  className="w-full bg-primary rounded-t"
                  style={{ height: `${(data.sales / 1000) * 100}%` }}
                />
                <span className="text-xs text-text-secondary mt-2">{data.month}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Recent Orders */}
        <div className="card">
          <h3 className="heading2 mb-6">Recent Orders</h3>
          <div className="space-y-4">
            {recentOrders.map((order) => (
              <div key={order.id} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div>
                  <p className="font-medium text-text-primary">{order.customer}</p>
                  <p className="text-sm text-text-secondary">{order.product}</p>
                </div>
                <div className="text-right">
                  <p className="font-medium text-primary">${order.amount}</p>
                  <span className={`text-xs px-2 py-1 rounded-full ${
                    order.status === 'Completed' ? 'bg-green-100 text-green-800' :
                    order.status === 'Processing' ? 'bg-yellow-100 text-yellow-800' :
                    'bg-blue-100 text-blue-800'
                  }`}>
                    {order.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  )

  const ProductsTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="heading1">Your Products</h2>
        <button className="btn-primary">
          <Plus className="w-5 h-5" />
          Add New Product
        </button>
      </div>
      
      <div className="card">
        <div className="text-center py-12">
          <Package className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="heading2 mb-2">Manage Your Products</h3>
          <p className="text-text-secondary mb-6">
            Add new products, update existing listings, and manage your inventory
          </p>
          <button className="btn-primary">
            <Plus className="w-5 h-5" />
            Create Your First Product
          </button>
        </div>
      </div>
    </div>
  )

  const OrdersTab = () => (
    <div className="space-y-6">
      <h2 className="heading1">Order Management</h2>
      
      <div className="card">
        <div className="text-center py-12">
          <ShoppingCart className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="heading2 mb-2">Order Management</h3>
          <p className="text-text-secondary">
            Track and manage your customer orders here
          </p>
        </div>
      </div>
    </div>
  )

  const AnalyticsTab = () => (
    <div className="space-y-6">
      <h2 className="heading1">Analytics & Insights</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h3 className="heading2 mb-6">Performance Metrics</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Conversion Rate</span>
              <span className="font-semibold">3.2%</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Average Order Value</span>
              <span className="font-semibold">$67</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Return Customer Rate</span>
              <span className="font-semibold">24%</span>
            </div>
          </div>
        </div>
        
        <div className="card">
          <h3 className="heading2 mb-6">Top Products</h3>
          <div className="space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-text-primary">Ocean Wave Bowl</span>
              <span className="text-text-secondary">23 sales</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-primary">Ceramic Mug Set</span>
              <span className="text-text-secondary">18 sales</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-primary">Wooden Cutting Board</span>
              <span className="text-text-secondary">15 sales</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  )

  const EventsTab = () => (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="heading1">Events & Workshops</h2>
        <button className="btn-primary">
          <Plus className="w-5 h-5" />
          Create Event
        </button>
      </div>
      
      <div className="card">
        <div className="text-center py-12">
          <Calendar className="w-12 h-12 text-gray-400 mx-auto mb-4" />
          <h3 className="heading2 mb-2">Host Virtual Events</h3>
          <p className="text-text-secondary mb-6">
            Connect with your community through workshops, Q&As, and craft demonstrations
          </p>
          <button className="btn-primary">
            <Plus className="w-5 h-5" />
            Schedule Your First Event
          </button>
        </div>
      </div>
    </div>
  )

  const SettingsTab = () => (
    <div className="space-y-6">
      <h2 className="heading1">Account Settings</h2>
      
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        <div className="card">
          <h3 className="heading2 mb-6">Profile Information</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Business Name
              </label>
              <input
                type="text"
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Your business name"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-text-primary mb-2">
                Bio
              </label>
              <textarea
                rows={3}
                className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
                placeholder="Tell customers about your craft..."
              />
            </div>
          </div>
        </div>
        
        <div className="card">
          <h3 className="heading2 mb-6">Subscription Plan</h3>
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Current Plan</span>
              <span className="font-semibold text-primary">Basic ($15/month)</span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-text-secondary">Next Billing</span>
              <span className="text-text-primary">Jan 15, 2024</span>
            </div>
            <button className="btn-primary w-full">
              Upgrade to Premium
            </button>
          </div>
        </div>
      </div>
    </div>
  )

  const renderTabContent = () => {
    switch (activeTab) {
      case 'overview': return <OverviewTab />
      case 'products': return <ProductsTab />
      case 'orders': return <OrdersTab />
      case 'analytics': return <AnalyticsTab />
      case 'events': return <EventsTab />
      case 'settings': return <SettingsTab />
      default: return <OverviewTab />
    }
  }

  return (
    <div className="min-h-screen bg-background py-8">
      <div className="max-w-6xl mx-auto px-4">
        {/* Header */}
        <div className="mb-8">
          <h1 className="heading1 mb-2">Artisan Dashboard</h1>
          <p className="body text-text-secondary">
            Manage your products, track performance, and grow your artisan business
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Navigation */}
          <div className="lg:w-64">
            <nav className="bg-surface rounded-lg shadow-card p-4">
              <div className="space-y-2">
                {tabs.map((tab) => {
                  const Icon = tab.icon
                  return (
                    <button
                      key={tab.id}
                      onClick={() => setActiveTab(tab.id)}
                      className={`w-full flex items-center space-x-3 px-3 py-2 rounded-lg transition-colors ${
                        activeTab === tab.id
                          ? 'bg-primary text-white'
                          : 'text-text-secondary hover:bg-gray-100'
                      }`}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{tab.label}</span>
                    </button>
                  )
                })}
              </div>
            </nav>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {renderTabContent()}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Dashboard
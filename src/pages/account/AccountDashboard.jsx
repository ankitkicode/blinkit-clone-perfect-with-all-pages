import React from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  User, 
  ShoppingBag, 
  Heart, 
  MapPin, 
  CreditCard,
  Settings,
  LogOut,
  ChevronRight,
  Bell,
  Gift,
  HelpCircle,
  Star,
  Wallet,
  Crown
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useAuthStore, useOrderStore } from '../../store';
import { getNotificationsByUser } from '../../data/users';
import { formatPrice, getRelativeTime } from '../../utils/helpers';

const AccountDashboard = () => {
  const navigate = useNavigate();
  const { user, logout } = useAuthStore();
  const { getOrdersByUser } = useOrderStore();

  const recentOrders = getOrdersByUser(user?.id) || [];
  const notifications = getNotificationsByUser(user?.id) || [];
  const unreadNotifications = notifications.filter(n => !n.isRead);

  const menuItems = [
    { id: 'orders', icon: ShoppingBag, label: 'My Orders', count: recentOrders.length },
    { id: 'profile', icon: User, label: 'Profile Settings' },
    { id: 'addresses', icon: MapPin, label: 'Saved Addresses' },
    { id: 'wishlist', icon: Heart, label: 'Wishlist' },
    { id: 'wallet', icon: Wallet, label: 'Wallet & Credits' },
    { id: 'notifications', icon: Bell, label: 'Notifications', count: unreadNotifications.length },
    { id: 'settings', icon: Settings, label: 'Settings' },
    { id: 'help', icon: HelpCircle, label: 'Help & Support' }
  ];

  const quickActions = [
    { id: 'plus', icon: Crown, label: 'BasketNow Plus', color: 'text-purple-600', bg: 'bg-purple-50', path: '/plus' },
    { id: 'refer', icon: Gift, label: 'Refer & Earn', color: 'text-emerald-600', bg: 'bg-emerald-50', path: '/refer' },
    { id: 'rewards', icon: Gift, label: 'Rewards', color: 'text-green-600', bg: 'bg-green-50', path: '/offers' },
    { id: 'rate', icon: Star, label: 'Rate App', color: 'text-yellow-600', bg: 'bg-yellow-50', path: '/account/help' }
  ];

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const handleMenuClick = (itemId) => {
    switch (itemId) {
      case 'orders':
        navigate('/account/orders');
        break;
      case 'profile':
        navigate('/account/profile');
        break;
      case 'addresses':
        navigate('/account/addresses');
        break;
      case 'wishlist':
        navigate('/account/wishlist');
        break;
      case 'wallet':
        navigate('/account/wallet');
        break;
      case 'notifications':
        navigate('/account/notifications');
        break;
      case 'settings':
        navigate('/account/settings');
        break;
      case 'help':
        navigate('/account/help');
        break;
      default:
        break;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-3">
            <button
              onClick={() => navigate('/')}
              className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              <span className="hidden sm:inline">← Back to Home</span>
              <span className="sm:hidden">← Back</span>
            </button>
            <h1 className="text-base sm:text-lg font-semibold text-gray-900 truncate">My Account</h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          {/* Sidebar */}
          <div className="lg:col-span-1">
            {/* User Profile Card */}
            <Card className="mb-6">
              <CardContent className="p-5 sm:p-6 text-center">
                <div className="w-20 h-20 bg-gray-200 rounded-full mx-auto mb-4 overflow-hidden">
                  {user?.avatar ? (
                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                  ) : (
                    <User className="w-full h-full p-6 text-gray-400" />
                  )}
                </div>
                <h2 className="text-lg font-semibold text-gray-900">{user?.name}</h2>
                <p className="text-sm text-gray-600">{user?.email}</p>
                <p className="text-sm text-gray-600">📱 {user?.phone}</p>
                
                {user?.isPlusMember && (
                  <div className="mt-4 inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-purple-100 text-purple-800">
                    <Crown className="w-3 h-3 mr-1" />
                    BasketNow Plus Member
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Mobile Account Tabs */}
            <div className="sm:hidden mb-4">
              <div className="overflow-x-auto no-scrollbar -mx-1 px-1">
                <div className="flex gap-2 min-w-max pb-1">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleMenuClick(item.id)}
                      className="inline-flex items-center gap-2 rounded-lg border border-gray-200 bg-white px-3 py-2 text-xs font-medium text-gray-700 whitespace-nowrap"
                    >
                      <item.icon className="w-3.5 h-3.5 text-gray-600" />
                      <span>{item.label}</span>
                      {item.count > 0 && (
                        <span className="bg-primary-100 text-primary-800 text-[10px] leading-none font-semibold px-1.5 py-1 rounded-md">
                          {item.count}
                        </span>
                      )}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            {/* Menu Items */}
            <Card className="hidden sm:block">
              <CardContent className="p-0">
                <nav className="space-y-1">
                  {menuItems.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => handleMenuClick(item.id)}
                      className="w-full flex items-center justify-between p-3 sm:p-4 text-left hover:bg-gray-50 transition-colors"
                    >
                      <div className="flex items-center gap-3">
                        <item.icon className="w-4 h-4 sm:w-5 sm:h-5 text-gray-600" />
                        <span className="text-sm sm:text-base text-gray-900">{item.label}</span>
                      </div>
                      <div className="flex items-center gap-2">
                        {item.count > 0 && (
                          <span className="bg-primary-100 text-primary-800 text-xs font-medium px-2 py-1 rounded-full">
                            {item.count}
                          </span>
                        )}
                        <ChevronRight className="w-4 h-4 text-gray-400" />
                      </div>
                    </button>
                  ))}
                </nav>
              </CardContent>
            </Card>

            {/* Logout Button */}
            <Button
              variant="outline"
              className="w-full mt-4 text-red-600 hover:text-red-700 hover:border-red-300"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>

          {/* Main Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Welcome Banner */}
            <Card className="bg-gradient-to-r from-primary-600 to-primary-700 text-white">
              <CardContent className="p-5 sm:p-6">
                <h2 className="text-xl sm:text-2xl font-bold mb-2 break-words">
                  Welcome back, {user?.name}! 👋
                </h2>
                <p className="text-primary-100 mb-4">
                  Here's what's happening with your account today.
                </p>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                  <div className="bg-white/20 rounded-lg p-3">
                    <p className="text-2xl font-bold">{recentOrders.length}</p>
                    <p className="text-sm text-primary-100">Total Orders</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <p className="text-2xl font-bold">{formatPrice(user?.walletBalance || 0)}</p>
                    <p className="text-sm text-primary-100">Wallet Balance</p>
                  </div>
                  <div className="bg-white/20 rounded-lg p-3">
                    <p className="text-2xl font-bold">{user?.credits || 0}</p>
                    <p className="text-sm text-primary-100">Available Credits</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Quick Actions */}
            <div>
              <h3 className="text-lg font-semibold text-gray-900 mb-4">Quick Actions</h3>
              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 sm:gap-4">
                {quickActions.map((action) => (
                  <Card key={action.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate(action.path)}>
                    <CardContent className="p-4 sm:p-6 text-center">
                      <div className={`w-10 h-10 sm:w-12 sm:h-12 ${action.bg} rounded-full flex items-center justify-center mx-auto mb-2 sm:mb-3`}>
                        <action.icon className={`w-5 h-5 sm:w-6 sm:h-6 ${action.color}`} />
                      </div>
                      <p className="text-sm sm:text-base font-medium text-gray-900">{action.label}</p>
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>

            {/* Recent Orders */}
            <div>
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Recent Orders</h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => navigate('/account/orders')}
                >
                  View All
                  <ChevronRight className="w-4 h-4 ml-1" />
                </Button>
              </div>
              
              {recentOrders.length === 0 ? (
                <Card>
                  <CardContent className="p-8 text-center">
                    <ShoppingBag className="w-12 h-12 text-gray-300 mx-auto mb-4" />
                    <p className="text-gray-600">No orders yet</p>
                    <Button
                      variant="outline"
                      className="mt-4"
                      onClick={() => navigate('/')}
                    >
                      Start Shopping
                    </Button>
                  </CardContent>
                </Card>
              ) : (
                <div className="space-y-4">
                  {recentOrders.slice(0, 3).map((order) => (
                    <Card key={order.id} className="cursor-pointer hover:shadow-md transition-shadow" onClick={() => navigate(`/account/orders/${order.id}`)}>
                      <CardContent className="p-4 sm:p-6">
                        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
                          <div className="min-w-0">
                            <div className="flex items-center gap-2 mb-2">
                              <p className="font-medium text-gray-900 truncate">{order.id}</p>
                              <span className={`text-xs px-2 py-1 rounded-full ${
                                order.status === 'delivered' 
                                  ? 'bg-green-100 text-green-800'
                                  : 'bg-blue-100 text-blue-800'
                              }`}>
                                {order.status === 'delivered' ? 'Delivered' : 'In Progress'}
                              </span>
                            </div>
                            <p className="text-sm text-gray-600">
                              {order.items.length} items • {formatPrice(order.total)}
                            </p>
                            <p className="text-xs text-gray-500">
                              {getRelativeTime(order.orderDate)}
                            </p>
                          </div>
                          <ChevronRight className="w-5 h-5 text-gray-400 self-end sm:self-auto" />
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              )}
            </div>

            {/* Recent Notifications */}
            {unreadNotifications.length > 0 && (
              <div>
                <div className="flex items-center justify-between mb-4">
                  <h3 className="text-lg font-semibold text-gray-900">Recent Notifications</h3>
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => navigate('/account/notifications')}
                  >
                    View All
                    <ChevronRight className="w-4 h-4 ml-1" />
                  </Button>
                </div>
                
                <div className="space-y-3">
                  {unreadNotifications.slice(0, 3).map((notification) => (
                    <Card key={notification.id} className="border-l-4 border-l-primary-500">
                      <CardContent className="p-4">
                        <div className="flex items-start justify-between">
                          <div>
                            <p className="font-medium text-gray-900">{notification.title}</p>
                            <p className="text-sm text-gray-600 mt-1">{notification.message}</p>
                            <p className="text-xs text-gray-500 mt-2">
                              {getRelativeTime(notification.timestamp)}
                            </p>
                          </div>
                          <div className="w-2 h-2 bg-primary-600 rounded-full mt-2"></div>
                        </div>
                      </CardContent>
                    </Card>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default AccountDashboard;
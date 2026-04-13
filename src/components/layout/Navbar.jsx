import React from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { 
  ShoppingCart, 
  MapPin, 
  Search, 
  User, 
  Home, 
  Grid3X3, 
  Tag,
  Gift,
  Menu,
  X
} from 'lucide-react';
import { Button } from '../ui/Button';
import { useAuthStore } from '../../store';
import { useCartStore } from '../../store';
import { useLocationStore } from '../../store';

const Navbar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, isAuthenticated, logout } = useAuthStore();
  const { getCartItemCount, toggleCart } = useCartStore();
  const { selectedAddress } = useLocationStore();
  
  const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);

  const cartItemCount = getCartItemCount();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const isHomePage = location.pathname === '/';
  const isAuthPage = location.pathname.startsWith('/auth');

  React.useEffect(() => {
    setIsMobileMenuOpen(false);
  }, [location.pathname]);

  React.useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? 'hidden' : '';

    return () => {
      document.body.style.overflow = '';
    };
  }, [isMobileMenuOpen]);

  // Don't show navbar on auth pages
  if (isAuthPage) {
    return null;
  }

  return (
    <>
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo and Mobile Menu */}
            <div className="flex items-center">
              <button
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                className="md:hidden p-2 text-gray-600 hover:text-gray-900"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
              
              <Link to="/" className="flex items-center">
                <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                  <span className="text-white font-bold text-[11px] tracking-tight">BN</span>
                </div>
                <span className="ml-2 text-lg sm:text-xl font-bold text-gray-900">BasketNow</span>
              </Link>
            </div>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8">
              <Link
                to="/"
                className={`text-sm font-medium ${isHomePage ? 'text-primary-600' : 'text-gray-700 hover:text-gray-900'}`}
              >
                Home
              </Link>
              <Link
                to="/products"
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                All Products
              </Link>
              <Link
                to="/categories"
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Categories
              </Link>
              <Link
                to="/offers"
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Offers
              </Link>
              <Link
                to="/refer"
                className="text-sm font-medium text-gray-700 hover:text-gray-900"
              >
                Refer & Earn
              </Link>
            </nav>

            {/* Right Actions */}
            <div className="flex items-center gap-1 sm:gap-4 shrink-0">
              {/* Location */}
              <div className="hidden lg:flex items-center text-sm">
                <MapPin className="w-4 h-4 text-primary-600 mr-1" />
                <span className="text-gray-600">
                  {selectedAddress ? selectedAddress.area : 'Select Location'}
                </span>
              </div>

              {/* Search */}
              <button
                onClick={() => navigate('/search')}
                className="inline-flex items-center gap-2 p-1.5 sm:p-2 text-gray-600 hover:text-gray-900"
              >
                <Search className="w-5 h-5" />
                <span className="hidden lg:inline text-sm">Search</span>
              </button>

              {/* User Account */}
              {isAuthenticated ? (
                <>
                  <button
                    onClick={() => navigate('/account')}
                    className="md:hidden p-1.5 text-gray-600 hover:text-gray-900 transition-colors"
                    aria-label="My Account"
                  >
                    <User className="w-5 h-5" />
                  </button>

                  <div className="hidden md:block relative group">
                    <button className="flex items-center gap-2 p-2 text-gray-600 hover:text-gray-900 transition-colors">
                      <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden">
                        {user?.avatar ? (
                          <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                        ) : (
                          <User className="w-full h-full p-1.5" />
                        )}
                      </div>
                    </button>
                    
                    {/* Dropdown Menu */}
                    <div className="absolute right-0 mt-2 w-48 bg-white rounded-lg shadow-lg border border-gray-200 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                      <div className="p-3 border-b border-gray-200">
                        <p className="font-medium text-gray-900">{user?.name}</p>
                        <p className="text-sm text-gray-500">{user?.email}</p>
                      </div>
                      <div className="py-2">
                        <Link
                          to="/account"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          My Account
                        </Link>
                        <Link
                          to="/account/orders"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          My Orders
                        </Link>
                        <Link
                          to="/account/wishlist"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Wishlist
                        </Link>
                        <Link
                          to="/refer"
                          className="block px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Refer & Earn
                        </Link>
                        <button
                          onClick={handleLogout}
                          className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                        >
                          Logout
                        </button>
                      </div>
                    </div>
                  </div>
                </>
              ) : (
                <>
                  <button
                    onClick={() => navigate('/auth/login')}
                    className="md:hidden p-1.5 text-gray-600 hover:text-gray-900 transition-colors"
                    aria-label="Login"
                  >
                    <div className="w-8 h-8 bg-gray-200 rounded-full overflow-hidden">
                      <User className="w-full h-full p-1.5" />
                    </div>
                  </button>
                  <Button
                    size="sm"
                    className="hidden sm:inline-flex"
                    onClick={() => navigate('/auth/login')}
                  >
                    Login
                  </Button>
                </>
              )}
              
              {/* Cart */}
              <button
                onClick={toggleCart}
                className="relative p-1.5 sm:p-2 text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ShoppingCart className="w-5 h-5" />
                {cartItemCount > 0 && (
                  <span className="absolute -top-1 -right-1 bg-primary-600 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartItemCount}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

      </header>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-black bg-opacity-50">
          <div className="bg-white w-72 max-w-[82vw] h-full shadow-lg flex flex-col">
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center">
                    <span className="text-white font-bold text-[11px] tracking-tight">BN</span>
                  </div>
                  <span className="ml-2 text-lg font-bold text-gray-900">BasketNow</span>
                </div>
                <button
                  onClick={() => setIsMobileMenuOpen(false)}
                  className="p-2 text-gray-600 hover:text-gray-900"
                >
                  <X className="w-6 h-6" />
                </button>
              </div>
            </div>

            <nav className="flex-1 overflow-y-auto p-4 space-y-1">
              <p className="px-3 pb-2 text-[11px] font-semibold tracking-wide text-gray-500 uppercase">Browse</p>
              <Link
                to="/"
                className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Home className="w-5 h-5" />
                Home
              </Link>
              <Link
                to="/products"
                className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Grid3X3 className="w-5 h-5" />
                All Products
              </Link>
              <Link
                to="/categories"
                className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Tag className="w-5 h-5" />
                Categories
              </Link>
              <Link
                to="/offers"
                className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Tag className="w-5 h-5" />
                Offers
              </Link>
              <Link
                to="/refer"
                className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <Gift className="w-5 h-5" />
                Refer & Earn
              </Link>

              {isAuthenticated && (
                <>
                  <div className="border-t border-gray-200 my-3"></div>
                  <p className="px-3 pb-2 text-[11px] font-semibold tracking-wide text-gray-500 uppercase">Account</p>
                  <Link
                    to="/account"
                    className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    <User className="w-5 h-5" />
                    My Account
                  </Link>
                  <Link
                    to="/account/orders"
                    className="flex items-center gap-3 px-3 py-2.5 text-gray-700 hover:bg-gray-100 rounded-lg"
                    onClick={() => setIsMobileMenuOpen(false)}
                  >
                    Orders
                  </Link>
                </>
              )}
            </nav>

            <div className="p-4 border-t border-gray-200 bg-gray-50">
              {isAuthenticated ? (
                <button
                  onClick={handleLogout}
                  className="w-full rounded-lg border border-gray-300 bg-white text-gray-700 hover:bg-gray-100 px-4 py-2.5 text-sm font-medium"
                >
                  Logout
                </button>
              ) : (
                <Button
                  className="w-full bg-primary-600 hover:bg-primary-700 text-white"
                  onClick={() => {
                    setIsMobileMenuOpen(false);
                    navigate('/auth/login');
                  }}
                >
                  Login to Your Account
                </Button>
              )}
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default Navbar;
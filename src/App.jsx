import React, { Suspense, lazy, useEffect } from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate, useLocation } from 'react-router-dom';
import { Toaster } from 'react-hot-toast';
import { useAuthStore } from './store';
import { useCartStore } from './store';
import { CartDrawer } from './components/CartDrawer';

// Page Components
const Home = lazy(() => import('./pages/shop/Home'));
const Login = lazy(() => import('./pages/auth/Login'));
const OTPVerification = lazy(() => import('./pages/auth/OTPVerification'));
const Signup = lazy(() => import('./pages/auth/Signup'));
const ForgotPassword = lazy(() => import('./pages/auth/ForgotPassword'));
const ProductDetail = lazy(() => import('./pages/shop/ProductDetail'));
const ProductListing = lazy(() => import('./pages/shop/ProductListing'));
const Categories = lazy(() => import('./pages/shop/Categories'));
const Offers = lazy(() => import('./pages/shop/Offers'));
const Cart = lazy(() => import('./pages/cart/Cart'));
const Checkout = lazy(() => import('./pages/cart/Checkout'));
const AccountDashboard = lazy(() => import('./pages/account/AccountDashboard'));
const MyOrders = lazy(() => import('./pages/account/MyOrders'));
const OrderDetail = lazy(() => import('./pages/account/OrderDetail'));
const Wishlist = lazy(() => import('./pages/account/Wishlist'));
const AccountSection = lazy(() => import('./pages/account/AccountSection'));
const BasketNowPlus = lazy(() => import('./pages/extra/BasketNowPlus'));
const ReferEarn = lazy(() => import('./pages/extra/ReferEarn'));

// Layout Components
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';

// Protected Route Component
const ProtectedRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return isAuthenticated ? children : <Navigate to="/auth/login" replace />;
};

// Public Route Component (redirects to home if authenticated)
const PublicRoute = ({ children }) => {
  const { isAuthenticated } = useAuthStore();
  return !isAuthenticated ? children : <Navigate to="/" replace />;
};

const ScrollToTop = () => {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo({ top: 0, left: 0, behavior: 'auto' });
  }, [pathname]);

  return null;
};

function App() {
  const { isOpen: isCartOpen, closeCart } = useCartStore();

  return (
    <Router>
      <ScrollToTop />
      <div className="min-h-screen bg-gray-50 flex flex-col">
        <Navbar />
        
        <main className="flex-1">
          <Suspense
            fallback={
              <div className="min-h-[50vh] flex items-center justify-center px-4">
                <div className="w-full max-w-2xl space-y-3">
                  <div className="h-4 w-1/2 bg-gray-200 rounded animate-pulse" />
                  <div className="h-4 w-3/4 bg-gray-200 rounded animate-pulse" />
                  <div className="h-40 w-full bg-gray-200 rounded-lg animate-pulse" />
                </div>
              </div>
            }
          >
            <Routes>
            {/* Public Routes */}
            <Route path="/" element={<Home />} />
            <Route path="/product/:slug" element={<ProductDetail />} />
            <Route path="/products" element={<ProductListing />} />
            <Route path="/category/:slug" element={<ProductListing />} />
            <Route path="/search" element={<ProductListing />} />
            <Route path="/categories" element={<Categories />} />
            <Route path="/offers" element={<Offers />} />
            
            {/* Auth Routes */}
            <Route path="/auth/login" element={
              <PublicRoute>
                <Login />
              </PublicRoute>
            } />
            <Route path="/auth/otp" element={
              <PublicRoute>
                <OTPVerification />
              </PublicRoute>
            } />
            <Route path="/auth/signup" element={
              <PublicRoute>
                <Signup />
              </PublicRoute>
            } />
            <Route path="/auth/forgot-password" element={
              <PublicRoute>
                <ForgotPassword />
              </PublicRoute>
            } />
            
            {/* Protected Routes */}
            <Route path="/account" element={
              <ProtectedRoute>
                <AccountDashboard />
              </ProtectedRoute>
            } />
            <Route path="/account/profile" element={<ProtectedRoute><AccountSection title="Profile Settings" description="Manage your name, phone number, and other profile details here." /></ProtectedRoute>} />
            <Route path="/account/addresses" element={<ProtectedRoute><AccountSection title="Saved Addresses" description="Address management is available from this section." /></ProtectedRoute>} />
            <Route path="/account/wishlist" element={<ProtectedRoute><Wishlist /></ProtectedRoute>} />
            <Route path="/account/wallet" element={<ProtectedRoute><AccountSection title="Wallet & Credits" description="Wallet balance and credits will be shown here." /></ProtectedRoute>} />
            <Route path="/account/notifications" element={<ProtectedRoute><AccountSection title="Notifications" description="Notifications and updates will appear here." /></ProtectedRoute>} />
            <Route path="/account/settings" element={<ProtectedRoute><AccountSection title="Settings" description="App preferences and account settings live here." /></ProtectedRoute>} />
            <Route path="/account/help" element={<ProtectedRoute><AccountSection title="Help & Support" description="Support options and FAQs will appear here." /></ProtectedRoute>} />
            <Route path="/account/orders" element={
              <ProtectedRoute>
                <MyOrders />
              </ProtectedRoute>
            } />
            <Route path="/account/orders/:id" element={<ProtectedRoute><OrderDetail /></ProtectedRoute>} />
            <Route path="/cart" element={
              <ProtectedRoute>
                <Cart />
              </ProtectedRoute>
            } />
            <Route path="/checkout" element={
              <ProtectedRoute>
                <Checkout />
              </ProtectedRoute>
            } />
            
            {/* Extra Pages */}
            <Route path="/plus" element={<BasketNowPlus />} />
            <Route path="/refer" element={<ReferEarn />} />
            
            {/* Catch all route */}
            <Route path="*" element={<Navigate to="/" replace />} />
            </Routes>
          </Suspense>
        </main>

        <Footer />

        {/* Cart Drawer */}
        <CartDrawer
          isOpen={isCartOpen}
          onClose={closeCart}
          onCheckout={() => window.location.href = '/checkout'}
        />

        {/* Toast Notifications */}
        <Toaster
          position="top-right"
          toastOptions={{
            duration: 4000,
            style: {
              background: '#363636',
              color: '#fff',
            },
            success: {
              duration: 3000,
              iconTheme: {
                primary: '#4ade80',
                secondary: '#fff',
              },
            },
            error: {
              duration: 5000,
              iconTheme: {
                primary: '#ef4444',
                secondary: '#fff',
              },
            },
          }}
        />
      </div>
    </Router>
  );
}

export default App;
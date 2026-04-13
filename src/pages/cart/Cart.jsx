import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  Trash2, 
  ShoppingBag,
  Tag,
  ChevronRight
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { Input } from '../../components/ui/Input';
import { Modal } from '../../components/ui/Modal';
import { useCartStore } from '../../store';
import { useAuthStore } from '../../store';
import { getActiveOffers } from '../../data/offers';
import { formatPrice } from '../../utils/helpers';

const Cart = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    items,
    getCartTotal,
    getDiscountAmount,
    getDeliveryFee,
    getPlatformFee,
    getFinalTotal,
    updateQuantity,
    removeItem,
    clearCart,
    appliedCoupon,
    applyCoupon,
    removeCoupon
  } = useCartStore();

  const [couponCode, setCouponCode] = useState('');
  const [showCouponModal, setShowCouponModal] = useState(false);
  const [couponError, setCouponError] = useState('');
  const [isApplyingCoupon, setIsApplyingCoupon] = useState(false);

  const availableOffers = getActiveOffers();
  const subtotal = getCartTotal();
  const discount = getDiscountAmount();
  const deliveryFee = getDeliveryFee();
  const platformFee = getPlatformFee();
  const total = getFinalTotal();

  const handleQuantityChange = (productId, newQuantity) => {
    if (newQuantity <= 0) {
      removeItem(productId);
    } else {
      updateQuantity(productId, newQuantity);
    }
  };

  const handleRemoveItem = (productId) => {
    removeItem(productId);
  };

  const handleApplyCoupon = async () => {
    if (!couponCode.trim()) {
      setCouponError('Please enter a coupon code');
      return;
    }

    setIsApplyingCoupon(true);
    setCouponError('');

    // Simulate API call
    setTimeout(() => {
      const coupon = availableOffers.find(offer => 
        offer.code.toLowerCase() === couponCode.toLowerCase()
      );

      if (coupon) {
        if (subtotal < coupon.minOrder) {
          setCouponError(`Minimum order amount is ${formatPrice(coupon.minOrder)}`);
        } else {
          applyCoupon(coupon);
          setShowCouponModal(false);
          setCouponCode('');
        }
      } else {
        setCouponError('Invalid coupon code');
      }
      setIsApplyingCoupon(false);
    }, 1000);
  };

  const handleCheckout = () => {
    navigate('/checkout');
  };

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50">
        <header className="bg-white shadow-sm">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center h-16">
              <button
                onClick={() => navigate(-1)}
                className="flex items-center text-gray-600 hover:text-gray-900 transition-colors"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Back
              </button>
              <h1 className="ml-4 text-lg font-semibold text-gray-900">Shopping Cart</h1>
            </div>
          </div>
        </header>

        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
          <div className="text-center">
            <ShoppingBag className="w-24 h-24 text-gray-300 mx-auto mb-6" />
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Your cart is empty</h2>
            <p className="text-gray-600 mb-8">
              Looks like you haven't added any products to your cart yet.
            </p>
            <Button onClick={() => navigate('/')} size="lg">
              Start Shopping
              <ChevronRight className="w-4 h-4 ml-2" />
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 gap-2">
            <div className="flex items-center min-w-0">
              <button
                onClick={() => navigate(-1)}
                className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                <span className="hidden sm:inline">Back</span>
              </button>
              <h1 className="ml-3 sm:ml-4 text-base sm:text-lg font-semibold text-gray-900 truncate">
                Shopping Cart ({items.length} items)
              </h1>
            </div>
            <Button
              variant="ghost"
              onClick={clearCart}
              className="text-red-600 hover:text-red-700 whitespace-nowrap"
            >
              <span className="hidden sm:inline">Clear Cart</span>
              <span className="sm:hidden">Clear</span>
            </Button>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Cart Items */}
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence>
              {items.map((item) => (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, x: 50 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -50 }}
                  transition={{ duration: 0.3 }}
                >
                  <Card>
                    <CardContent className="p-6">
                      <div className="flex flex-col sm:flex-row gap-4">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="w-full sm:w-24 h-44 sm:h-24 object-cover rounded-lg"
                        />
                        
                        <div className="flex-1">
                          <div className="flex justify-between mb-2">
                            <div>
                              <h3 className="font-semibold text-gray-900">{item.name}</h3>
                              <p className="text-sm text-gray-500">{item.brand} • {item.unit}</p>
                            </div>
                            <button
                              onClick={() => handleRemoveItem(item.id)}
                              className="p-2 text-red-500 hover:bg-red-50 rounded-lg transition-colors"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                          
                          <div className="flex items-center justify-between">
                            <div className="flex items-center gap-2">
                              <span className="font-semibold text-gray-900">
                                {formatPrice(item.price)}
                              </span>
                              {item.originalPrice > item.price && (
                                <span className="text-sm text-gray-500 line-through">
                                  {formatPrice(item.originalPrice)}
                                </span>
                              )}
                            </div>
                            
                            <div className="flex items-center gap-1 bg-gray-100 rounded-lg">
                              <button
                                onClick={() => handleQuantityChange(item.id, item.quantity - 1)}
                                className="p-2 hover:bg-gray-200 transition-colors rounded-l-lg"
                              >
                                <Minus className="w-4 h-4" />
                              </button>
                              <span className="px-3 py-2 font-medium min-w-[3rem] text-center">
                                {item.quantity}
                              </span>
                              <button
                                onClick={() => handleQuantityChange(item.id, item.quantity + 1)}
                                className="p-2 hover:bg-gray-200 transition-colors rounded-r-lg"
                              >
                                <Plus className="w-4 h-4" />
                              </button>
                            </div>
                          </div>
                          
                          <div className="mt-2 text-right">
                            <span className="font-semibold text-gray-900">
                              {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          {/* Order Summary */}
          <div className="hidden lg:block lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Coupon */}
                <div className="space-y-3">
                  {appliedCoupon ? (
                    <div className="bg-green-50 border border-green-200 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm font-medium text-green-800">
                            {appliedCoupon.code} Applied
                          </p>
                          <p className="text-xs text-green-600">{appliedCoupon.title}</p>
                        </div>
                        <button
                          onClick={removeCoupon}
                          className="text-green-600 hover:text-green-700"
                        >
                          ×
                        </button>
                      </div>
                    </div>
                  ) : (
                    <Button
                      variant="outline"
                      className="w-full"
                      onClick={() => setShowCouponModal(true)}
                    >
                      <Tag className="w-4 h-4 mr-2" />
                      Apply Coupon
                    </Button>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Subtotal</span>
                    <span className="font-medium">{formatPrice(subtotal)}</span>
                  </div>
                  
                  {discount > 0 && (
                    <div className="flex justify-between text-sm">
                      <span className="text-gray-600">Discount</span>
                      <span className="font-medium text-green-600">
                        -{formatPrice(discount)}
                      </span>
                    </div>
                  )}
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Delivery Fee</span>
                    <span className="font-medium">
                      {deliveryFee === 0 ? 'FREE' : formatPrice(deliveryFee)}
                    </span>
                  </div>
                  
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Platform Fee</span>
                    <span className="font-medium">{formatPrice(platformFee)}</span>
                  </div>
                  
                  <div className="border-t pt-2">
                    <div className="flex justify-between">
                      <span className="font-semibold text-gray-900">Total</span>
                      <span className="font-bold text-lg text-gray-900">
                        {formatPrice(total)}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Free Delivery Message */}
                {subtotal < 399 && deliveryFee > 0 && (
                  <div className="bg-amber-50 border border-amber-200 rounded-lg p-3">
                    <p className="text-xs text-amber-800">
                      Add {formatPrice(399 - subtotal)} more for FREE delivery
                    </p>
                  </div>
                )}

                {/* Checkout Button */}
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handleCheckout}
                >
                  Proceed to Checkout
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>

                {/* Security Note */}
                <div className="text-center">
                  <p className="text-xs text-gray-500">
                    🔒 Secure checkout powered by BasketNow
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>

      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-gray-200 bg-white px-4 py-3 shadow-[0_-8px_20px_rgba(0,0,0,0.06)]">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-gray-500">Payable Amount</p>
            <p className="text-lg font-bold text-gray-900 truncate">{formatPrice(total)}</p>
          </div>
          <Button className="shrink-0" onClick={handleCheckout}>
            Checkout
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </div>

      {/* Coupon Modal */}
      <Modal
        isOpen={showCouponModal}
        onClose={() => {
          setShowCouponModal(false);
          setCouponError('');
          setCouponCode('');
        }}
        title="Apply Coupon"
        size="md"
      >
        <div className="space-y-4">
          <div>
            <Input
              placeholder="Enter coupon code"
              value={couponCode}
              onChange={(e) => setCouponCode(e.target.value.toUpperCase())}
              error={couponError}
            />
          </div>

          {/* Available Coupons */}
          <div className="space-y-3">
            <h4 className="font-medium text-gray-900">Available Coupons</h4>
            {availableOffers.map((offer) => (
              <div
                key={offer.id}
                className="border border-gray-200 rounded-lg p-3 hover:border-primary-300 cursor-pointer transition-colors"
                onClick={() => setCouponCode(offer.code)}
              >
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-medium text-gray-900">{offer.title}</p>
                    <p className="text-sm text-gray-600">{offer.subtitle}</p>
                    <p className="text-xs text-gray-500 mt-1">
                      Min order: {formatPrice(offer.minOrder)}
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="font-semibold text-primary-600">
                      {offer.discountType === 'percentage' ? `${offer.discount}%` : formatPrice(offer.discount)}
                    </p>
                    <p className="text-xs text-gray-500">{offer.code}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="flex gap-4 pt-4 border-t">
            <Button
              variant="outline"
              className="flex-1"
              onClick={() => {
                setShowCouponModal(false);
                setCouponError('');
                setCouponCode('');
              }}
            >
              Cancel
            </Button>
            <Button
              className="flex-1"
              onClick={handleApplyCoupon}
              loading={isApplyingCoupon}
            >
              Apply Coupon
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Cart;
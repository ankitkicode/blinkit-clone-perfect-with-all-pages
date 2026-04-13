import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  MapPin, 
  CreditCard, 
  Clock,
  Check,
  ChevronRight,
  Plus,
  LocateFixed
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useAuthStore } from '../../store';
import { useCartStore } from '../../store';
import { useLocationStore } from '../../store';
import { useOrderStore } from '../../store';
import { formatPrice, formatDateTime } from '../../utils/helpers';

const Checkout = () => {
  const navigate = useNavigate();
  const { user } = useAuthStore();
  const {
    items,
    getCartTotal,
    getDiscountAmount,
    getDeliveryFee,
    getPlatformFee,
    getFinalTotal,
    clearCart
  } = useCartStore();
  const {
    selectedAddress,
    setSelectedAddress,
    detectLocation,
    isDetectingLocation,
    getUserAddresses,
    initializeSavedAddresses,
  } = useLocationStore();
  const { addOrder } = useOrderStore();

  const [selectedAddressId, setSelectedAddressId] = useState(selectedAddress?.id || '');
  const [deliverySlot, setDeliverySlot] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('cod');
  const [orderNotes, setOrderNotes] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderData, setOrderData] = useState(null);

  const userAddresses = getUserAddresses(user?.id);
  const subtotal = getCartTotal();
  const discount = getDiscountAmount();
  const deliveryFee = getDeliveryFee();
  const platformFee = getPlatformFee();
  const total = getFinalTotal();

  const deliverySlots = [
    { id: 'immediate', time: 'Immediate (10 mins)', fee: 0 },
    { id: '30min', time: 'Within 30 minutes', fee: 0 },
    { id: '1hour', time: 'Within 1 hour', fee: 0 },
    { id: '2hour', time: 'Within 2 hours', fee: 0 },
    { id: 'scheduled', time: 'Schedule for later', fee: 10 }
  ];

  const paymentMethods = [
    { id: 'cod', name: 'Cash on Delivery', icon: '💵', description: 'Pay when you receive' },
    { id: 'upi', name: 'UPI Payment', icon: '📱', description: 'Pay via UPI apps' },
    { id: 'card', name: 'Credit/Debit Card', icon: '💳', description: 'Save and pay via card' },
    { id: 'wallet', name: 'Wallet', icon: '👛', description: 'Use wallet balance' }
  ];

  useEffect(() => {
    initializeSavedAddresses(user?.id);
  }, [initializeSavedAddresses, user?.id]);

  useEffect(() => {
    if (selectedAddress?.id) {
      setSelectedAddressId(selectedAddress.id);
      return;
    }

    const defaultAddress = userAddresses.find((address) => address.isDefault);
    if (defaultAddress) {
      setSelectedAddressId(defaultAddress.id);
      setSelectedAddress(defaultAddress);
    }
  }, [selectedAddress?.id, setSelectedAddress, userAddresses]);

  useEffect(() => {
    if (items.length === 0) {
      navigate('/cart');
    }
  }, [items, navigate]);

  const handleAddressSelect = (addressId) => {
    setSelectedAddressId(addressId);
    const address = userAddresses.find(addr => addr.id === addressId);
    if (address) {
      setSelectedAddress(address);
    }
  };

  const handlePlaceOrder = async () => {
    if (!selectedAddressId || !deliverySlot || !paymentMethod) {
      alert('Please fill all required fields');
      return;
    }

    const resolvedAddress =
      userAddresses.find(addr => addr.id === selectedAddressId) ||
      (selectedAddress && selectedAddress.id === selectedAddressId ? selectedAddress : null);

    if (!resolvedAddress) {
      alert('Please choose a delivery address');
      return;
    }

    setIsProcessing(true);

    // Simulate order processing
    setTimeout(() => {
      const newOrder = {
        id: `ORD${Date.now()}`,
        userId: user?.id || 'guest',
        orderDate: new Date().toISOString(),
        deliveryDate: new Date(Date.now() + 10 * 60 * 1000).toISOString(), // 10 mins from now
        status: 'order_confirmed',
        paymentStatus: paymentMethod === 'cod' ? 'pending' : 'paid',
        paymentMethod: paymentMethod,
        subtotal: subtotal,
        deliveryFee: deliveryFee,
        platformFee: platformFee,
        discount: discount,
        total: total,
        items: items.map(item => ({
          productId: item.id,
          name: item.name,
          quantity: item.quantity,
          unit: item.unit,
          price: item.price,
          totalPrice: item.price * item.quantity,
          image: item.image
        })),
        deliveryAddress: resolvedAddress,
        coupon: discount > 0 ? { code: 'APPLIED', discount: discount } : null,
        tracking: [
          {
            status: 'order_placed',
            timestamp: new Date().toISOString(),
            title: 'Order Placed',
            description: 'Your order has been placed successfully'
          },
          {
            status: 'order_confirmed',
            timestamp: new Date().toISOString(),
            title: 'Order Confirmed',
            description: 'Your order has been confirmed'
          }
        ],
        rating: null,
        review: null,
        notes: orderNotes
      };

      setOrderData(newOrder);
      addOrder(newOrder);
      setOrderPlaced(true);
      clearCart();
      setIsProcessing(false);
    }, 2000);
  };

  const handleContinueShopping = () => {
    navigate('/');
  };

  if (orderPlaced && orderData) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="max-w-md w-full"
        >
          <Card className="text-center">
            <CardContent className="p-8">
              <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                <Check className="w-8 h-8 text-green-600" />
              </div>
              
              <h1 className="text-2xl font-bold text-gray-900 mb-2">
                Order Placed Successfully!
              </h1>
              
              <p className="text-gray-600 mb-6">
                Your order #{orderData.id} has been placed and will be delivered soon.
              </p>

              <div className="bg-gray-50 rounded-lg p-4 mb-6 text-left">
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Order ID</span>
                  <span className="text-sm font-medium">{orderData.id}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Total Amount</span>
                  <span className="text-sm font-medium">{formatPrice(orderData.total)}</span>
                </div>
                <div className="flex justify-between mb-2">
                  <span className="text-sm text-gray-600">Delivery Time</span>
                  <span className="text-sm font-medium">Within 10 minutes</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-sm text-gray-600">Payment Method</span>
                  <span className="text-sm font-medium">
                    {paymentMethods.find(m => m.id === paymentMethod)?.name}
                  </span>
                </div>
              </div>

              <div className="space-y-3">
                <Button
                  className="w-full"
                  onClick={() => navigate(`/account/orders/${orderData.id}`)}
                >
                  Track Order
                  <ChevronRight className="w-4 h-4 ml-2" />
                </Button>
                
                <Button
                  variant="outline"
                  className="w-full"
                  onClick={handleContinueShopping}
                >
                  Continue Shopping
                </Button>
              </div>
            </CardContent>
          </Card>
        </motion.div>
      </div>
    );
  }

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Cart is Empty</h1>
          <Button onClick={() => navigate('/cart')}>Back to Cart</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-3">
            <button
              onClick={() => navigate('/cart')}
              className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Back to Cart</span>
              <span className="sm:hidden">Back</span>
            </button>
            <h1 className="text-lg font-semibold text-gray-900">Checkout</h1>
          </div>
        </div>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 pb-28 lg:pb-8">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Content */}
          <div className="lg:col-span-2 space-y-6">
            {/* Delivery Address */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <MapPin className="w-5 h-5" />
                  Delivery Address
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {userAddresses.length === 0 ? (
                  <div className="text-center py-8">
                    <p className="text-gray-600 mb-4">No saved addresses</p>
                    <div className="flex flex-col sm:flex-row gap-3 justify-center">
                      <Button variant="outline" onClick={detectLocation} loading={isDetectingLocation}>
                        <LocateFixed className="w-4 h-4 mr-2" />
                        {isDetectingLocation ? 'Detecting...' : 'Use Current Location'}
                      </Button>
                      <Button variant="outline" disabled>
                        <Plus className="w-4 h-4 mr-2" />
                        Add New Address
                      </Button>
                    </div>
                    {selectedAddress && (
                      <div className="mt-4 rounded-lg border border-primary-200 bg-primary-50 p-3 text-left">
                        <p className="text-sm font-medium text-primary-800">Selected: {selectedAddress.name}</p>
                        <p className="text-sm text-primary-700">{selectedAddress.area}, {selectedAddress.city}</p>
                        {selectedAddressId !== selectedAddress.id && (
                          <Button className="mt-3" onClick={() => setSelectedAddressId(selectedAddress.id)}>
                            Use This Address
                          </Button>
                        )}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="space-y-3">
                    {userAddresses.map((address) => (
                      <label
                        key={address.id}
                        className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                          selectedAddressId === address.id
                            ? 'border-primary-500 bg-primary-50'
                            : 'border-gray-200 hover:border-gray-300'
                        }`}
                      >
                        <div className="flex items-start">
                          <input
                            type="radio"
                            name="address"
                            checked={selectedAddressId === address.id}
                            onChange={() => handleAddressSelect(address.id)}
                            className="mt-1 mr-3"
                          />
                          <div className="flex-1 min-w-0">
                            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between mb-2 gap-1">
                              <p className="font-medium text-gray-900 break-words">
                                {address.name} • {address.type}
                              </p>
                              {address.isDefault && (
                                <span className="text-xs bg-primary-100 text-primary-800 px-2 py-1 rounded">
                                  Default
                                </span>
                              )}
                            </div>
                            <p className="text-sm text-gray-600 break-words">
                              {address.addressLine1}, {address.addressLine2}
                            </p>
                            <p className="text-sm text-gray-600 break-words">
                              {address.area}, {address.city} - {address.pincode}
                            </p>
                            <p className="text-sm text-gray-600">
                              📱 {address.phone}
                            </p>
                          </div>
                        </div>
                      </label>
                    ))}
                  </div>
                )}
              </CardContent>
            </Card>

            {/* Delivery Slot */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  Delivery Time
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {deliverySlots.map((slot) => (
                    <label
                      key={slot.id}
                      className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                        deliverySlot === slot.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center">
                        <input
                          type="radio"
                          name="deliverySlot"
                          checked={deliverySlot === slot.id}
                          onChange={() => setDeliverySlot(slot.id)}
                          className="mr-3"
                        />
                        <div>
                          <p className="font-medium text-gray-900">{slot.time}</p>
                          {slot.fee > 0 && (
                            <p className="text-sm text-gray-600">
                              Additional fee: {formatPrice(slot.fee)}
                            </p>
                          )}
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Payment Method */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <CreditCard className="w-5 h-5" />
                  Payment Method
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  {paymentMethods.map((method) => (
                    <label
                      key={method.id}
                      className={`block p-4 border rounded-lg cursor-pointer transition-colors ${
                        paymentMethod === method.id
                          ? 'border-primary-500 bg-primary-50'
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center">
                        <input
                          type="radio"
                          name="paymentMethod"
                          checked={paymentMethod === method.id}
                          onChange={() => setPaymentMethod(method.id)}
                          className="mr-3"
                        />
                        <div className="flex items-center gap-3 min-w-0">
                          <span className="text-2xl shrink-0">{method.icon}</span>
                          <div className="min-w-0">
                            <p className="font-medium text-gray-900">{method.name}</p>
                            <p className="text-sm text-gray-600 break-words">{method.description}</p>
                          </div>
                        </div>
                      </div>
                    </label>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Order Notes */}
            <Card>
              <CardHeader>
                <CardTitle>Order Notes (Optional)</CardTitle>
              </CardHeader>
              <CardContent>
                <textarea
                  value={orderNotes}
                  onChange={(e) => setOrderNotes(e.target.value)}
                  placeholder="Any special instructions for delivery..."
                  className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  rows={3}
                />
              </CardContent>
            </Card>
          </div>

          {/* Order Summary */}
          <div className="hidden lg:block lg:col-span-1">
            <Card className="sticky top-4">
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {/* Items Summary */}
                <div className="space-y-2">
                  <p className="text-sm font-medium text-gray-900">Order Items</p>
                  {items.slice(0, 3).map((item) => (
                    <div key={item.id} className="flex justify-between text-sm">
                      <span className="text-gray-600 pr-3 break-words">
                        {item.quantity}× {item.name}
                      </span>
                      <span className="font-medium">
                        {formatPrice(item.price * item.quantity)}
                      </span>
                    </div>
                  ))}
                  {items.length > 3 && (
                    <p className="text-sm text-gray-500">
                      +{items.length - 3} more items
                    </p>
                  )}
                </div>

                {/* Price Breakdown */}
                <div className="border-t pt-4 space-y-2">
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

                {/* Place Order Button */}
                <Button
                  className="w-full"
                  size="lg"
                  onClick={handlePlaceOrder}
                  loading={isProcessing}
                  disabled={!selectedAddressId || !deliverySlot || !paymentMethod}
                >
                  {isProcessing ? 'Placing Order...' : 'Place Order'}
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
            <p className="text-xs text-gray-500">Total</p>
            <p className="text-lg font-bold text-gray-900 truncate">{formatPrice(total)}</p>
          </div>
          <Button
            className="shrink-0"
            onClick={handlePlaceOrder}
            loading={isProcessing}
            disabled={!selectedAddressId || !deliverySlot || !paymentMethod}
          >
            {isProcessing ? 'Placing...' : 'Place Order'}
            {!isProcessing && <ChevronRight className="w-4 h-4 ml-2" />}
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Checkout;
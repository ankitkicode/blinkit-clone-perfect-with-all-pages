import React from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { ArrowLeft, CheckCircle, Clock, Package, Truck } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useAuthStore, useOrderStore } from '../../store';
import { formatDateTime, formatPrice } from '../../utils/helpers';

const OrderDetail = () => {
  const navigate = useNavigate();
  const { id: orderId } = useParams();
  const { user } = useAuthStore();
  const { getOrderById } = useOrderStore();

  const order = getOrderById(orderId);

  if (!order || order.userId !== user?.id) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-xl w-full">
          <CardContent className="p-8 text-center space-y-4">
            <h1 className="text-2xl font-bold text-gray-900">Order not found</h1>
            <p className="text-gray-600">We couldn't find that order for your account.</p>
            <Button onClick={() => navigate('/account/orders')}>Back to Orders</Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center min-h-16 py-2 gap-3">
            <button
              onClick={() => navigate('/account/orders')}
              className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Back to Orders</span>
              <span className="sm:hidden">Back</span>
            </button>
            <h1 className="text-base sm:text-lg font-semibold text-gray-900 truncate">Order {order.id}</h1>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
        <Card>
          <CardContent className="p-4 sm:p-6">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div>
                <p className="text-sm text-gray-500">Status</p>
                <p className="font-semibold text-gray-900 capitalize">{order.status.replace(/_/g, ' ')}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Placed</p>
                <p className="font-semibold text-gray-900 text-sm sm:text-base break-words">{formatDateTime(order.orderDate)}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Payment</p>
                <p className="font-semibold text-gray-900 capitalize">{order.paymentStatus}</p>
              </div>
              <div>
                <p className="text-sm text-gray-500">Total</p>
                <p className="font-semibold text-gray-900">{formatPrice(order.total)}</p>
              </div>
            </div>
          </CardContent>
        </Card>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-6">
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Package className="w-5 h-5" />
                  Items
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {order.items.map((item) => (
                  <div key={item.productId} className="flex items-start gap-3 sm:gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0">
                    <img src={item.image} alt={item.name} className="w-14 h-14 sm:w-16 sm:h-16 rounded-lg object-cover shrink-0" />
                    <div className="flex-1">
                      <p className="font-medium text-gray-900 break-words">{item.name}</p>
                      <p className="text-sm text-gray-500">{item.quantity} x {formatPrice(item.price)}</p>
                      <p className="font-semibold text-gray-900 text-sm sm:hidden mt-1">{formatPrice(item.totalPrice)}</p>
                    </div>
                    <p className="hidden sm:block font-semibold text-gray-900 text-sm sm:text-base">{formatPrice(item.totalPrice)}</p>
                  </div>
                ))}
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Truck className="w-5 h-5" />
                  Tracking
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {order.tracking.map((step) => (
                  <div key={step.status} className="flex items-start gap-3">
                    <div className="mt-1">
                      {step.status === 'delivered' ? <CheckCircle className="w-5 h-5 text-green-600" /> : <Clock className="w-5 h-5 text-blue-600" />}
                    </div>
                    <div className="min-w-0">
                      <p className="font-medium text-gray-900 break-words">{step.title}</p>
                      <p className="text-sm text-gray-600">{step.description}</p>
                      <p className="text-xs text-gray-500 break-words">{formatDateTime(step.timestamp)}</p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card>
              <CardHeader>
                <CardTitle>Order Summary</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2 text-sm">
                <div className="flex justify-between"><span className="text-gray-600">Subtotal</span><span>{formatPrice(order.subtotal)}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Discount</span><span>-{formatPrice(order.discount)}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Delivery</span><span>{formatPrice(order.deliveryFee)}</span></div>
                <div className="flex justify-between"><span className="text-gray-600">Platform</span><span>{formatPrice(order.platformFee)}</span></div>
                <div className="border-t border-gray-200 pt-2 flex justify-between font-semibold text-base"><span>Total</span><span>{formatPrice(order.total)}</span></div>
              </CardContent>
            </Card>

            <Card>
              <CardHeader>
                <CardTitle>Delivery Address</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1 text-sm text-gray-600">
                <p className="font-medium text-gray-900 break-words">{order.deliveryAddress?.name}</p>
                <p className="break-words">{order.deliveryAddress?.addressLine1}</p>
                <p className="break-words">{order.deliveryAddress?.addressLine2}</p>
                <p className="break-words">{order.deliveryAddress?.area}, {order.deliveryAddress?.city}</p>
                <p className="break-words">{order.deliveryAddress?.state} - {order.deliveryAddress?.pincode}</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
};

export default OrderDetail;
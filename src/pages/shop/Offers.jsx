import React from 'react';
import { useNavigate } from 'react-router-dom';
import { BadgePercent, Ticket, Truck } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { getActiveOffers } from '../../data/offers';
import { formatPrice } from '../../utils/helpers';

const Offers = () => {
  const navigate = useNavigate();
  const offers = getActiveOffers();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center">
              <Ticket className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Offers</h1>
              <p className="text-sm text-gray-600">Current promotions and coupon codes</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {offers.map((offer) => (
            <Card key={offer.id} className="overflow-hidden">
              <CardContent className="p-0">
                <div className="aspect-[2/1] bg-gray-100">
                  <img src={offer.image} alt={offer.title} className="h-full w-full object-cover" />
                </div>
                <div className="p-6 space-y-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h2 className="text-xl font-semibold text-gray-900">{offer.title}</h2>
                      <p className="text-sm text-gray-600">{offer.subtitle}</p>
                    </div>
                    <div className="flex items-center gap-2 rounded-full bg-green-50 px-3 py-1 text-green-700">
                      <BadgePercent className="w-4 h-4" />
                      <span className="text-sm font-medium">{offer.code}</span>
                    </div>
                  </div>

                  <p className="text-gray-600">{offer.description}</p>

                  <div className="flex flex-wrap gap-3 text-sm text-gray-600">
                    <span className="rounded-full bg-gray-100 px-3 py-1">Min order {formatPrice(offer.minOrder)}</span>
                    <span className="rounded-full bg-gray-100 px-3 py-1">
                      {offer.discountType === 'percentage' ? `${offer.discount}% off` : offer.discountType === 'fixed' ? `${formatPrice(offer.discount)} off` : 'Free delivery'}
                    </span>
                  </div>

                  <div className="flex gap-3">
                    <Button onClick={() => navigate('/products')}>
                      Shop Now
                    </Button>
                    <Button variant="outline" onClick={() => navigate('/products?sort=bestseller')}>
                      See Best Sellers
                    </Button>
                  </div>

                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Truck className="w-4 h-4" />
                    <span>{offer.terms}</span>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
};

export default Offers;
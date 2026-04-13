import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Heart, Trash2 } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { ProductCard } from '../../components/ProductCard';
import { useWishlistStore } from '../../store';

const Wishlist = () => {
  const navigate = useNavigate();
  const { items, removeItem } = useWishlistStore();

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-6">
          <div className="flex items-center gap-3">
            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center shrink-0">
              <Heart className="w-5 h-5" />
            </div>
            <div className="min-w-0">
              <h1 className="text-xl sm:text-2xl font-bold text-gray-900">Wishlist</h1>
              <p className="text-xs sm:text-sm text-gray-600">Saved items you want to buy later</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8">
        {items.length === 0 ? (
          <div className="bg-white rounded-2xl p-6 sm:p-10 text-center shadow-sm">
            <Heart className="w-14 h-14 sm:w-16 sm:h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2">Your wishlist is empty</h2>
            <p className="text-sm sm:text-base text-gray-600 mb-6">Save products here to revisit them later.</p>
            <Button onClick={() => navigate('/products')}>Browse Products</Button>
          </div>
        ) : (
          <div className="grid grid-cols-1 min-[420px]:grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {items.map((product) => (
              <div key={product.id} className="space-y-2">
                <ProductCard product={product} showQuickAdd={false} />
                <Button
                  variant="outline"
                  className="w-full text-red-600 hover:text-red-700 text-sm"
                  onClick={() => removeItem(product.id)}
                >
                  <Trash2 className="w-4 h-4 mr-2" />
                  Remove
                </Button>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
};

export default Wishlist;
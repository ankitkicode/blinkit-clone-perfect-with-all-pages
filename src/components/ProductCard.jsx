import React from 'react';
import { motion } from 'framer-motion';
import { Plus, Minus, Heart, Star } from 'lucide-react';
import { Card, CardContent } from './ui/Card';
import { Button } from './ui/Button';
import { formatPrice, calculateDiscount } from '../utils/helpers';
import { useCartStore } from '../store';
import { useWishlistStore } from '../store';

export const ProductCard = ({ 
  product, 
  variant = 'grid', 
  showQuickAdd = true,
  className = '',
  onClick,
  ...props 
}) => {
  const { addItem, isInCart, getItemQuantity } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();

  const handleAddToCart = (event) => {
    event?.stopPropagation();
    addItem(product, 1);
  };

  const handleToggleWishlist = (event) => {
    event?.stopPropagation();
    toggleItem(product);
  };

  const imageSrc = product.image || product.images?.[0] || '/robots.txt';

  const quantity = getItemQuantity(product.id);
  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);
  const effectiveQuantity = Math.max(0, quantity || 0);
  const showCartControls = inCart && effectiveQuantity > 0;
  const discount = calculateDiscount(product.originalPrice, product.price);
  const primaryBadge = discount > 0
    ? { label: `${discount}% OFF`, className: 'bg-emerald-600 text-white' }
    : product.isOrganic
      ? { label: 'Organic', className: 'bg-green-600 text-white' }
      : product.isBestseller
        ? { label: 'Bestseller', className: 'bg-orange-500 text-white' }
        : null;

  if (variant === 'list') {
    return (
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className={`bg-white rounded-lg border border-gray-200 p-4 hover:shadow-md transition-shadow ${className}`}
        onClick={onClick}
        {...props}
      >
        <div className="flex gap-4">
          <div className="flex-shrink-0">
            <img
              src={imageSrc}
              alt={product.name}
              className="w-20 h-20 object-contain bg-gray-50 rounded-lg p-1"
            />
          </div>
          
          <div className="flex-1 min-w-0">
            <div className="flex items-start justify-between">
              <div className="flex-1 min-w-0">
                <h3 className="font-medium text-gray-900 truncate">
                  {product.name}
                </h3>
                <p className="text-sm text-gray-500 mb-2">
                  {product.brand} • {product.unit}
                </p>
                
                <div className="flex items-center gap-2 mb-2">
                  <div className="flex items-center">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="text-sm text-gray-600 ml-1">
                      {product.rating}
                    </span>
                  </div>
                  {product.reviews > 0 && (
                    <span className="text-sm text-gray-500">
                      ({product.reviews})
                    </span>
                  )}
                </div>

                <div className="flex items-center gap-2">
                  <span className="text-lg font-semibold text-gray-900">
                    {formatPrice(product.price)}
                  </span>
                  {product.originalPrice > product.price && (
                    <>
                      <span className="text-sm text-gray-500 line-through">
                        {formatPrice(product.originalPrice)}
                      </span>
                      <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">
                        {discount}% OFF
                      </span>
                    </>
                  )}
                </div>
              </div>

              <div className="flex flex-col items-end gap-2">
                <button
                  onClick={handleToggleWishlist}
                  className={`p-2 rounded-full transition-colors ${
                    inWishlist
                      ? 'text-red-500 bg-red-50'
                      : 'text-gray-400 hover:text-red-500 hover:bg-red-50'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                </button>

                {showQuickAdd && (
                  <div className="flex items-center gap-1">
                    {inCart ? (
                      <div className="flex items-center gap-1 bg-primary-600 text-white rounded-lg">
                        <button
                          onClick={(event) => {
                            event.stopPropagation();
                            useCartStore.getState().updateQuantity(product.id, quantity - 1);
                          }}
                          className="p-1 hover:bg-primary-700 transition-colors rounded-l-lg"
                        >
                          <Minus className="w-4 h-4" />
                        </button>
                        <span className="px-2 py-1 text-sm font-medium">
                          {quantity}
                        </span>
                        <button
                          onClick={(event) => {
                            event.stopPropagation();
                            useCartStore.getState().updateQuantity(product.id, quantity + 1);
                          }}
                          className="p-1 hover:bg-primary-700 transition-colors rounded-r-lg"
                        >
                          <Plus className="w-4 h-4" />
                        </button>
                      </div>
                    ) : (
                      <Button
                        size="sm"
                        onClick={handleAddToCart}
                        disabled={!product.inStock}
                      >
                        {product.inStock ? 'Add' : 'Out of Stock'}
                      </Button>
                    )}
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </motion.div>
    );
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`bg-white rounded-lg border border-gray-200 overflow-hidden hover:shadow-lg transition-all duration-300 group ${onClick ? 'cursor-pointer' : ''} ${className}`}
      onClick={onClick}
      {...props}
    >
      <Card className="border-0 shadow-none">
        <div className="relative">
          <img
            src={imageSrc}
            alt={product.name}
            className="w-full h-36 sm:h-44 object-contain bg-gray-50 p-2 group-hover:scale-105 transition-transform duration-300"
          />

          {!product.inStock && (
            <div className="absolute inset-0 bg-black/40 flex items-center justify-center">
              <span className="bg-white/90 text-gray-900 text-xs font-medium px-2.5 py-1 rounded">
                Out of Stock
              </span>
            </div>
          )}
          
          {primaryBadge && (
            <div className="absolute top-2 left-2">
              <span className={`text-[10px] px-2 py-1 rounded ${primaryBadge.className}`}>
                {primaryBadge.label}
              </span>
            </div>
          )}

          {/* Wishlist Button */}
          <button
            onClick={handleToggleWishlist}
            className={`absolute top-2 right-2 p-2 rounded-full bg-white/80 backdrop-blur-sm transition-colors ${
              inWishlist
                ? 'text-red-500'
                : 'text-gray-400 hover:text-red-500'
            }`}
          >
            <Heart className={`w-4 h-4 ${inWishlist ? 'fill-current' : ''}`} />
          </button>
        </div>

        <CardContent className="p-2.5 sm:p-4">
          <div className="mb-1.5 sm:mb-2 min-h-[2.25rem] sm:min-h-[3rem]">
            <h3 className="font-medium text-gray-900 text-xs sm:text-sm mb-0.5 sm:mb-1 line-clamp-2 leading-tight">
              {product.name}
            </h3>
            <p className="text-[10px] sm:text-xs text-gray-500 truncate">
              {product.brand} • {product.unit}
            </p>
          </div>

          <div className="flex items-center gap-1 mb-2 sm:mb-3">
            <Star className="w-2.5 h-2.5 sm:w-3 sm:h-3 fill-yellow-400 text-yellow-400" />
            <span className="text-[10px] sm:text-xs text-gray-600">{product.rating}</span>
            {product.reviews > 0 && (
              <span className="text-[10px] sm:text-xs text-gray-500">({product.reviews})</span>
            )}
          </div>

          <div className="flex items-center justify-between mb-2 sm:mb-3">
            <div className="flex items-center gap-1 sm:gap-2 min-w-0">
              <span className="font-semibold text-gray-900 text-sm sm:text-base truncate">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <span className="text-[10px] sm:text-xs text-gray-500 line-through truncate">
                  {formatPrice(product.originalPrice)}
                </span>
              )}
            </div>
          </div>

          {showQuickAdd && (
            <div className="flex gap-2 min-h-[40px]">
              {showCartControls ? (
                <div className="flex items-center justify-between gap-1 bg-primary-600 text-white rounded-lg w-full min-h-[40px]">
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      useCartStore.getState().updateQuantity(product.id, effectiveQuantity - 1);
                    }}
                    className="h-10 w-10 flex items-center justify-center hover:bg-primary-700 transition-colors rounded-l-lg"
                  >
                    <Minus className="w-4 h-4" />
                  </button>
                  <span className="px-3 py-2 text-sm font-medium leading-none">
                    {effectiveQuantity}
                  </span>
                  <button
                    onClick={(event) => {
                      event.stopPropagation();
                      useCartStore.getState().updateQuantity(product.id, effectiveQuantity + 1);
                    }}
                    className="h-10 w-10 flex items-center justify-center hover:bg-primary-700 transition-colors rounded-r-lg"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              ) : (
                <Button
                  className="w-full min-h-[40px]"
                  size="sm"
                  onClick={handleAddToCart}
                  disabled={!product.inStock}
                >
                  {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                </Button>
              )}
            </div>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};

export default ProductCard;
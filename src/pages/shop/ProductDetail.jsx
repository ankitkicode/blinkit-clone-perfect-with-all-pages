import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Heart, 
  Star, 
  Truck, 
  Shield
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent } from '../../components/ui/Card';
import { ProductCard } from '../../components/ProductCard';
import { Rating } from '../../components/ui/Rating';
import { getProductBySlug, getProductsByCategory } from '../../data/products';
import { categories } from '../../data/categories';
import { useCartStore } from '../../store';
import { useWishlistStore } from '../../store';
import { formatPrice, calculateDiscount } from '../../utils/helpers';

const ProductDetail = () => {
  const { slug } = useParams();
  const navigate = useNavigate();
  const { addItem, isInCart, getItemQuantity } = useCartStore();
  const { toggleItem, isInWishlist } = useWishlistStore();
  
  const [product, setProduct] = useState(null);
  const [selectedImage, setSelectedImage] = useState(0);
  const [loading, setLoading] = useState(true);
  const [relatedProducts, setRelatedProducts] = useState([]);

  useEffect(() => {
    const loadProduct = () => {
      const foundProduct = getProductBySlug(slug);
      if (foundProduct) {
        setProduct(foundProduct);
        setSelectedImage(0);
        
        // Load related products
        const related = getProductsByCategory(foundProduct.categoryId)
          .filter(p => p.id !== foundProduct.id)
          .slice(0, 4);
        setRelatedProducts(related);
      }
      setLoading(false);
    };

    loadProduct();
  }, [slug, getItemQuantity]);

  const handleAddToCart = () => {
    if (product) {
      addItem(product, 1);
    }
  };

  const handleToggleWishlist = () => {
    if (product) {
      toggleItem(product);
    }
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/cart');
  };

  const productImages = product?.images?.length ? product.images : (product?.image ? [product.image] : []);
  const categoryName = categories.find((category) => category.id === product?.categoryId)?.name || 'Groceries';

  if (loading) {
    return (
      <div className="min-h-screen bg-gray-50 p-4">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            <div className="bg-gray-200 rounded-lg h-96 animate-pulse" />
            <div className="space-y-4">
              <div className="h-8 bg-gray-200 rounded animate-pulse" />
              <div className="h-4 bg-gray-200 rounded w-3/4 animate-pulse" />
              <div className="h-6 bg-gray-200 rounded w-1/2 animate-pulse" />
              <div className="h-20 bg-gray-200 rounded animate-pulse" />
              <div className="h-12 bg-gray-200 rounded animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold text-gray-900 mb-4">Product Not Found</h1>
          <Button onClick={() => navigate('/')}>Back to Home</Button>
        </div>
      </div>
    );
  }

  const inCart = isInCart(product.id);
  const inWishlist = isInWishlist(product.id);
  const discount = calculateDiscount(product.originalPrice, product.price);
  const topBadge = discount > 0
    ? { label: `${discount}% OFF`, className: 'bg-emerald-600 text-white' }
    : product.isOrganic
      ? { label: 'Organic', className: 'bg-green-600 text-white' }
      : product.isBestseller
        ? { label: 'Bestseller', className: 'bg-orange-500 text-white' }
        : null;

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6 sm:py-8 pb-24 lg:pb-8">
        <div className="mb-6">
          <button
            onClick={() => navigate(-1)}
            className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </button>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-8">
          {/* Product Images */}
          <div className="space-y-4">
            <div className="bg-white rounded-xl p-4 border border-gray-100">
              <div className="relative">
                <img
                  src={productImages[selectedImage] || product.image}
                  alt={product.name}
                  className="w-full h-72 sm:h-96 object-contain bg-gray-50 rounded-lg p-3"
                />
                
                {topBadge && (
                  <div className="absolute top-4 left-4">
                    <span className={`text-xs sm:text-sm px-3 py-1 rounded ${topBadge.className}`}>
                      {topBadge.label}
                    </span>
                  </div>
                )}

                {/* Wishlist Button */}
                <button
                  onClick={handleToggleWishlist}
                  className={`absolute top-4 right-4 p-3 rounded-full bg-white/80 backdrop-blur-sm transition-colors ${
                    inWishlist ? 'text-red-500' : 'text-gray-400 hover:text-red-500'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${inWishlist ? 'fill-current' : ''}`} />
                </button>
              </div>
            </div>

            {/* Image Thumbnails */}
            {productImages.length > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1 no-scrollbar">
                {productImages.map((image, index) => (
                  <button
                    key={index}
                    onClick={() => setSelectedImage(index)}
                    className={`flex-shrink-0 w-20 h-20 rounded-lg overflow-hidden border-2 ${
                      selectedImage === index ? 'border-primary-500' : 'border-gray-200'
                    }`}
                  >
                    <img
                      src={image}
                      alt={`${product.name} ${index + 1}`}
                      className="w-full h-full object-contain bg-gray-50"
                    />
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Product Details */}
          <div className="space-y-6">
            {/* Title and Brand */}
            <div>
              <p className="text-sm text-gray-500 mb-2">{product.brand}</p>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900 mb-2">
                {product.name}
              </h1>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                {product.isOrganic && <span className="px-2 py-1 rounded-full text-xs bg-green-100 text-green-800">Organic</span>}
                {product.isBestseller && <span className="px-2 py-1 rounded-full text-xs bg-orange-100 text-orange-800">Bestseller</span>}
                <span className="px-2 py-1 rounded-full text-xs bg-gray-100 text-gray-700">{categoryName}</span>
              </div>
              <div className="flex flex-wrap items-center gap-2 sm:gap-4">
                <Rating value={product.rating} reviewCount={product.reviews} />
                <span className="text-sm text-gray-500">
                  {product.reviews} Reviews
                </span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center flex-wrap gap-3">
              <span className="text-2xl sm:text-3xl font-bold text-gray-900">
                {formatPrice(product.price)}
              </span>
              {product.originalPrice > product.price && (
                <>
                  <span className="text-lg sm:text-xl text-gray-500 line-through">
                    {formatPrice(product.originalPrice)}
                  </span>
                  <span className="bg-green-100 text-green-800 text-sm px-2 py-1 rounded">
                    {discount}% OFF
                  </span>
                </>
              )}
            </div>

            {/* Actions */}
            <div className="space-y-4">
              <div className="text-sm text-gray-500">
                Unit: {product.unit}
              </div>

              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
                {inCart ? (
                  <div className="flex-1 space-y-3">
                    <div className="inline-flex items-center px-3 py-1.5 rounded-full bg-primary-50 text-primary-700 text-sm font-medium">
                      Added to cart
                    </div>

                    <div className="grid grid-cols-1 gap-3">
                      <Button
                        variant="outline"
                        size="lg"
                        onClick={() => navigate('/cart')}
                      >
                        Go to Cart
                      </Button>
                    </div>
                  </div>
                ) : (
                  <>
                    <Button
                      className="flex-1"
                      size="lg"
                      onClick={handleAddToCart}
                      disabled={!product.inStock}
                    >
                      {product.inStock ? 'Add to Cart' : 'Out of Stock'}
                    </Button>
                    <Button
                      variant="outline"
                      size="lg"
                      className="sm:w-auto"
                      onClick={handleBuyNow}
                      disabled={!product.inStock}
                    >
                      Buy Now
                    </Button>
                  </>
                )}
              </div>
            </div>

            {/* Product Info */}
            <Card className="border-gray-100 shadow-sm">
              <CardContent className="p-6">
                <h3 className="font-semibold text-gray-900 mb-4">Product Details</h3>
                <p className="text-gray-600 mb-4">{product.description}</p>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-sm">
                  <div className="rounded-lg bg-gray-50 px-3 py-2">
                    <span className="text-gray-500">Brand:</span>
                    <span className="ml-2 font-medium text-gray-900">{product.brand}</span>
                  </div>
                  <div className="rounded-lg bg-gray-50 px-3 py-2">
                    <span className="text-gray-500">Unit:</span>
                    <span className="ml-2 font-medium text-gray-900">{product.unit}</span>
                  </div>
                  <div className="rounded-lg bg-gray-50 px-3 py-2">
                    <span className="text-gray-500">Availability:</span>
                    <span className={`ml-2 font-medium ${product.inStock ? 'text-green-600' : 'text-red-600'}`}>
                      {product.inStock ? 'In Stock' : 'Out of Stock'}
                    </span>
                  </div>
                  <div className="rounded-lg bg-gray-50 px-3 py-2">
                    <span className="text-gray-500">Category:</span>
                    <span className="ml-2 font-medium text-gray-900">{categoryName}</span>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Features */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
              <div className="flex items-center gap-3 p-4 bg-green-50 rounded-lg">
                <Truck className="w-6 h-6 text-green-600" />
                <div>
                  <p className="font-medium text-gray-900">10 Min Delivery</p>
                  <p className="text-sm text-gray-600">Fast delivery</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-blue-50 rounded-lg">
                <Shield className="w-6 h-6 text-blue-600" />
                <div>
                  <p className="font-medium text-gray-900">Quality Assured</p>
                  <p className="text-sm text-gray-600">Fresh products</p>
                </div>
              </div>
              <div className="flex items-center gap-3 p-4 bg-purple-50 rounded-lg">
                <Star className="w-6 h-6 text-purple-600" />
                <div>
                  <p className="font-medium text-gray-900">Top Rated</p>
                  <p className="text-sm text-gray-600">{product.rating}★ rating</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Related Products */}
        {relatedProducts.length > 0 && (
          <section className="mt-12">
            <h2 className="text-xl font-bold text-gray-900 mb-6">Related Products</h2>
            <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {relatedProducts.map((relatedProduct) => (
                <ProductCard
                  key={relatedProduct.id}
                  product={relatedProduct}
                  onClick={() => navigate(`/product/${relatedProduct.slug}`)}
                />
              ))}
            </div>
          </section>
        )}
      </main>

      <div className="lg:hidden fixed bottom-0 inset-x-0 z-30 border-t border-gray-200 bg-white px-4 py-3 shadow-[0_-8px_20px_rgba(0,0,0,0.06)]">
        <div className="max-w-7xl mx-auto flex items-center gap-3">
          <div className="min-w-0 flex-1">
            <p className="text-xs text-gray-500">Price</p>
            <p className="text-lg font-bold text-gray-900 truncate">{formatPrice(product.price)}</p>
          </div>

          {inCart ? (
            <Button className="shrink-0" onClick={() => navigate('/cart')}>
              Go to Cart
            </Button>
          ) : (
            <Button
              className="shrink-0"
              onClick={handleAddToCart}
              disabled={!product.inStock}
            >
              {product.inStock ? 'Add to Cart' : 'Out of Stock'}
            </Button>
          )}
        </div>
      </div>
    </div>
  );
};

export default ProductDetail;
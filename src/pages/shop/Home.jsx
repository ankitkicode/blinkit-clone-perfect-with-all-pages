import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  Clock, 
  Tag,
  ChevronRight,
  Sparkles,
  Truck,
  Shield
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Carousel } from '../../components/ui/Carousel';
import { CategoryGrid } from '../../components/CategoryCard';
import { ProductCard } from '../../components/ProductCard';
import { categories } from '../../data/categories';
import { getFeaturedProducts, getOrganicProducts } from '../../data/products';
import { getActiveBanners } from '../../data/offers';

const Home = () => {
  const navigate = useNavigate();
  
  const [featuredProducts, setFeaturedProducts] = useState([]);
  const [organicProducts, setOrganicProducts] = useState([]);
  const [banners, setBanners] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simulate loading data
    setTimeout(() => {
      setFeaturedProducts(getFeaturedProducts());
      setOrganicProducts(getOrganicProducts());
      setBanners(getActiveBanners());
      setLoading(false);
    }, 1000);
  }, []);

  const handleCategoryClick = (category) => {
    navigate(`/category/${category.slug}`);
  };

  const handleProductClick = (product) => {
    navigate(`/product/${product.slug}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <main className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8 py-4 sm:py-6">
        {/* Hero Banner */}
        <section className="mb-6 sm:mb-8">
          {loading ? (
            <div className="w-full h-44 sm:h-64 bg-gray-100 rounded-lg animate-pulse" />
          ) : (
            <Carousel
              items={banners}
              autoPlay={true}
              autoPlayInterval={5000}
              showDots={true}
              showArrows={true}
            >
              {banners.map((banner) => (
                <div
                  key={banner.id}
                  className="relative h-44 sm:h-64 md:h-80 rounded-lg overflow-hidden cursor-pointer"
                  onClick={() => navigate(banner.link)}
                  style={{ backgroundColor: banner.backgroundColor }}
                >
                  <img
                    src={banner.image}
                    alt={banner.title}
                    className="w-full h-full object-cover"
                  />
                  <div className="absolute inset-0 bg-gradient-to-r from-black/50 to-transparent flex items-center">
                    <div className="text-white p-4 sm:p-8">
                      <h2 className="text-xl sm:text-3xl md:text-4xl font-bold mb-1 sm:mb-2 leading-tight">
                        {banner.title}
                      </h2>
                      <p className="text-sm sm:text-lg mb-3 sm:mb-4 line-clamp-2">{banner.subtitle}</p>
                      <Button size="sm" className="sm:text-base sm:px-6 sm:py-3 bg-white text-gray-900 hover:bg-gray-100">
                        Shop Now
                        <ChevronRight className="w-4 h-4 ml-2" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}
            </Carousel>
          )}
        </section>

        {/* Service Highlights */}
        <section className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-3">
            <h3 className="text-sm sm:text-base font-semibold text-gray-900">Why shoppers love us</h3>
            <span className="text-xs text-gray-500 sm:hidden">Swipe</span>
          </div>

          <div className="no-scrollbar flex sm:grid sm:grid-cols-4 gap-3 sm:gap-4 overflow-x-auto sm:overflow-visible snap-x snap-mandatory pb-1">
            {[
              {
                icon: Clock,
                title: '10-min delivery',
                subtitle: 'Superfast doorstep drop',
                iconWrap: 'bg-green-100 text-green-700'
              },
              {
                icon: Truck,
                title: 'Free above ₹399',
                subtitle: 'Save more on big baskets',
                iconWrap: 'bg-blue-100 text-blue-700'
              },
              {
                icon: Shield,
                title: 'Quality checked',
                subtitle: 'Fresh and trusted picks',
                iconWrap: 'bg-violet-100 text-violet-700'
              },
              {
                icon: Sparkles,
                title: 'Daily fresh stock',
                subtitle: 'New arrivals every day',
                iconWrap: 'bg-orange-100 text-orange-700'
              }
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.08 }}
                className="min-w-[210px] sm:min-w-0 snap-start rounded-xl border border-gray-200 bg-white p-3 sm:p-4 shadow-sm"
              >
                <div className={`inline-flex h-9 w-9 items-center justify-center rounded-full ${item.iconWrap}`}>
                  <item.icon className="w-4 h-4" />
                </div>
                <p className="mt-2 text-sm font-semibold text-gray-900">{item.title}</p>
                <p className="mt-1 text-xs text-gray-500 leading-relaxed">{item.subtitle}</p>
              </motion.div>
            ))}
          </div>
        </section>

        {/* Categories */}
        <section className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Shop by Category</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/categories')}
            >
              View All
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          {!loading && (
            <p className="text-xs text-gray-500 mb-2 sm:hidden">Swipe left/right to explore categories</p>
          )}
          
          {loading ? (
            <div className="grid grid-cols-4 sm:grid-cols-6 gap-2 sm:gap-4">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-2 sm:p-4 text-center animate-pulse">
                  <div className="w-12 h-12 sm:w-16 sm:h-16 bg-gray-200 rounded-full mx-auto mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-16 mx-auto" />
                </div>
              ))}
            </div>
          ) : (
            <div className="relative">
              <div className="pointer-events-none absolute inset-y-0 left-0 w-6 bg-gradient-to-r from-gray-50 to-transparent z-10 sm:hidden" />
              <div className="pointer-events-none absolute inset-y-0 right-0 w-6 bg-gradient-to-l from-gray-50 to-transparent z-10 sm:hidden" />
              <CategoryGrid
                categories={categories}
                columns={6}
                horizontalOnMobile={true}
                onCategoryClick={handleCategoryClick}
              />
            </div>
          )}
        </section>

        {/* Featured Products */}
        <section className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-4">
            <h2 className="text-xl font-bold text-gray-900">Best Sellers</h2>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/products?sort=bestseller')}
            >
              View All
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
                  <div className="w-full h-40 bg-gray-200 rounded-lg mb-4" />
                  <div className="h-4 bg-gray-200 rounded mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {featuredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => handleProductClick(product)}
                />
              ))}
            </div>
          )}
        </section>

        {/* Organic Products */}
        <section className="mb-6 sm:mb-8">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-2">
              <Tag className="w-5 h-5 text-green-600" />
              <h2 className="text-xl font-bold text-gray-900">Organic Products</h2>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => navigate('/products?filter=organic')}
            >
              View All
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>
          
          {loading ? (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="bg-white rounded-lg p-4 animate-pulse">
                  <div className="w-full h-40 bg-gray-200 rounded-lg mb-4" />
                  <div className="h-4 bg-gray-200 rounded mb-2" />
                  <div className="h-4 bg-gray-200 rounded w-3/4" />
                </div>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4">
              {organicProducts.slice(0, 5).map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onClick={() => handleProductClick(product)}
                />
              ))}
            </div>
          )}
        </section>

        {/* App Download Banner */}
        <section className="hidden sm:block mb-8">
          <div className="bg-gradient-to-r from-primary-600 to-primary-700 rounded-lg p-8 text-white text-center">
            <h2 className="text-2xl font-bold mb-4">
              Get the BasketNow App
            </h2>
            <p className="mb-6 text-primary-100">
              Order groceries anytime, anywhere. Exclusive app-only offers!
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                Download for Android
              </Button>
              <Button size="lg" className="bg-white text-primary-600 hover:bg-gray-100">
                Download for iOS
              </Button>
            </div>
          </div>
        </section>
      </main>
    </div>
  );
};

export default Home;
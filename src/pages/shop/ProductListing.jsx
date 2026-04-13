import React, { useState, useEffect } from 'react';
import { useNavigate, useParams, useSearchParams, useLocation } from 'react-router-dom';
import { Grid, List, Filter, SlidersHorizontal } from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Input } from '../../components/ui/Input';
import { ProductCard } from '../../components/ProductCard';
import { Modal } from '../../components/ui/Modal';
import { categories } from '../../data/categories';
import { products } from '../../data/products';
import { useSearchStore } from '../../store';

const ProductListing = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { slug: routeCategorySlug } = useParams();
  const [searchParams, setSearchParams] = useSearchParams();
  const categorySlug = routeCategorySlug || searchParams.get('category');
  const searchQuery = searchParams.get('q');
  const sortParam = searchParams.get('sort');
  const filterParam = searchParams.get('filter');
  const isSearchPage = location.pathname === '/search';
  
  const {
    filters,
    setFilters,
    setSortBy,
    setResults,
    setLoading
  } = useSearchStore();

  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [sortByValue, setSortByValue] = useState(sortParam === 'bestseller' ? 'bestseller' : 'relevance');
  const [priceRange, setPriceRange] = useState([0, 1000]);
  const [searchInput, setSearchInput] = useState(searchQuery || '');

  useEffect(() => {
    setSearchInput(searchQuery || '');
  }, [searchQuery]);

  useEffect(() => {
    if (!isSearchPage) return;

    const normalizedInput = searchInput.trim();
    const normalizedQuery = (searchQuery || '').trim();

    if (normalizedInput === normalizedQuery) return;

    const timer = setTimeout(() => {
      const nextParams = new URLSearchParams(searchParams);

      if (normalizedInput) {
        nextParams.set('q', normalizedInput);
      } else {
        nextParams.delete('q');
      }

      setSearchParams(nextParams);
    }, 250);

    return () => clearTimeout(timer);
  }, [isSearchPage, searchInput, searchQuery, searchParams, setSearchParams]);

  useEffect(() => {
    setSortByValue(sortParam === 'bestseller' ? 'bestseller' : 'relevance');
  }, [sortParam]);

  useEffect(() => {
    setLoading(true);
    let result = [...products];

    // Filter by category
    if (categorySlug) {
      const category = categories.find(cat => cat.slug === categorySlug);
      if (category) {
        result = result.filter(product => product.categoryId === category.id);
      }
    }

    // Filter by search query
    if (searchQuery) {
      result = result.filter(product =>
        product.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.brand.toLowerCase().includes(searchQuery.toLowerCase()) ||
        product.description.toLowerCase().includes(searchQuery.toLowerCase())
      );
    }

    if (filterParam === 'organic') {
      result = result.filter(product => product.isOrganic);
    }

    if (filterParam === 'bestseller') {
      result = result.filter(product => product.isBestseller);
    }

    // Apply filters
    if (filters.categories.length > 0) {
      result = result.filter(product =>
        filters.categories.includes(product.categoryId)
      );
    }

    if (filters.rating > 0) {
      result = result.filter(product => product.rating >= filters.rating);
    }

    if (filters.inStock) {
      result = result.filter(product => product.inStock);
    }

    if (filters.organic) {
      result = result.filter(product => product.isOrganic);
    }

    // Apply price range
    result = result.filter(product =>
      product.price >= priceRange[0] && product.price <= priceRange[1]
    );

    // Sort products
    switch (sortByValue) {
      case 'bestseller':
        result.sort((a, b) => {
          const bestsellerDelta = Number(b.isBestseller) - Number(a.isBestseller);
          if (bestsellerDelta !== 0) return bestsellerDelta;
          return b.rating - a.rating;
        });
        break;
      case 'price-low':
        result.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        result.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        result.sort((a, b) => b.rating - a.rating);
        break;
      case 'name':
        result.sort((a, b) => a.name.localeCompare(b.name));
        break;
      default:
        // relevance - keep original order
        break;
    }

    setFilteredProducts(result);
    setResults(result);
    setLoading(false);
  }, [categorySlug, searchQuery, filterParam, filters, sortByValue, priceRange, setResults, setLoading]);

  const handleSortChange = (value) => {
    setSortByValue(value);
    setSortBy(value);
  };

  const handleFilterChange = (filterType, value) => {
    setFilters({ [filterType]: value });
  };

  const handlePriceRangeChange = (type, value) => {
    const parsed = Number(value);
    if (Number.isNaN(parsed)) return;

    const newRange = [...priceRange];
    if (type === 'min') {
      newRange[0] = parsed;
    } else {
      newRange[1] = parsed;
    }
    setPriceRange(newRange);
  };

  const clearFilters = () => {
    setFilters({
      categories: [],
      priceRange: [0, 1000],
      rating: 0,
      inStock: false,
      organic: false
    });
    setPriceRange([0, 1000]);
    setSortByValue('relevance');
  };

  const handleProductClick = (product) => {
    navigate(`/product/${product.slug}`);
  };

  const handleSearchSubmit = (event) => {
    event.preventDefault();
    const nextParams = new URLSearchParams(searchParams);
    const value = searchInput.trim();

    if (value) {
      nextParams.set('q', value);
    } else {
      nextParams.delete('q');
    }

    setSearchParams(nextParams);
  };

  const category = categories.find(cat => cat.slug === categorySlug);
  const activeFilterCount =
    filters.categories.length +
    (filters.rating > 0 ? 1 : 0) +
    (filters.inStock ? 1 : 0) +
    (filters.organic ? 1 : 0) +
    ((priceRange[0] > 0 || priceRange[1] < 1000) ? 1 : 0);
  const pageTitle = category
    ? category.name
    : filterParam === 'organic'
      ? 'Organic Products'
      : sortByValue === 'bestseller' || filterParam === 'bestseller'
        ? 'Best Sellers'
        : searchQuery
          ? `Search Results for "${searchQuery}"`
          : 'All Products';

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm sticky top-0 z-40">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="py-3 sm:py-0 sm:h-16 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
            <div className="flex items-center min-w-0">
              <button
                onClick={() => navigate(-1)}
                className="mr-3 sm:mr-4 text-gray-600 hover:text-gray-900 whitespace-nowrap"
              >
                <span className="hidden sm:inline">← Back</span>
                <span className="sm:hidden">←</span>
              </button>
              <h1 className="text-base sm:text-lg font-semibold text-gray-900 truncate">
                {pageTitle}
              </h1>
            </div>

            <div className="flex items-center gap-2 sm:gap-4 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
              {/* View Mode Toggle */}
              <div className="flex items-center border border-gray-300 rounded-lg">
                <button
                  onClick={() => setViewMode('grid')}
                  className={`p-2 ${viewMode === 'grid' ? 'bg-gray-100' : ''}`}
                >
                  <Grid className="w-4 h-4" />
                </button>
                <button
                  onClick={() => setViewMode('list')}
                  className={`p-2 ${viewMode === 'list' ? 'bg-gray-100' : ''}`}
                >
                  <List className="w-4 h-4" />
                </button>
              </div>

              {/* Sort */}
              <select
                value={sortByValue}
                onChange={(e) => handleSortChange(e.target.value)}
                className="border border-gray-300 rounded-lg px-3 py-2 text-sm min-w-[155px] sm:min-w-[200px]"
              >
                <option value="relevance">Sort by: Relevance</option>
                <option value="bestseller">Best Sellers</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Rating</option>
                <option value="name">Name</option>
              </select>

              {/* Filter Button */}
              <Button
                variant="outline"
                onClick={() => setShowFilters(true)}
                className="whitespace-nowrap"
              >
                <SlidersHorizontal className="w-4 h-4 mr-2" />
                <span className="hidden sm:inline">Filters</span>
                <span className="sm:hidden">Filter</span>
                {activeFilterCount > 0 && (
                  <span className="ml-2 inline-flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-primary-600 px-1.5 text-xs text-white">
                    {activeFilterCount}
                  </span>
                )}
              </Button>

              {activeFilterCount > 0 && (
                <Button
                  variant="ghost"
                  onClick={clearFilters}
                  className="whitespace-nowrap text-xs sm:text-sm"
                >
                  Clear
                </Button>
              )}
            </div>
          </div>
        </div>
      </header>

      {isSearchPage && (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-3 sm:py-4">
          <form onSubmit={handleSearchSubmit} className="flex items-center gap-2 sm:gap-3">
            <Input
              value={searchInput}
              onChange={(e) => setSearchInput(e.target.value)}
              placeholder="Type product name, brand, or keyword"
              className="h-11"
            />
            <Button type="submit" className="shrink-0 h-11 px-4 sm:px-5">
              Search
            </Button>
          </form>
        </div>
      )}

      {/* Results Count */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
        <p className="text-sm text-gray-600">
          Showing {filteredProducts.length} products
        </p>
      </div>

      {/* Products Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
        {filteredProducts.length === 0 ? (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-200 rounded-full mx-auto mb-4 flex items-center justify-center">
              <Filter className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">No products found</h3>
            <p className="text-gray-500 mb-4">Try adjusting your filters or search terms</p>
            <Button onClick={clearFilters}>Clear Filters</Button>
          </div>
        ) : (
          <div className={
            viewMode === 'grid'
              ? 'grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-3 sm:gap-4'
              : 'space-y-4'
          }>
            {filteredProducts.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                variant={viewMode}
                onClick={() => handleProductClick(product)}
              />
            ))}
          </div>
        )}
      </main>

      {/* Filters Modal */}
      <Modal
        isOpen={showFilters}
        onClose={() => setShowFilters(false)}
        title="Filters"
        size="md"
        className="sm:rounded-lg"
      >
        <div className="space-y-5 sm:space-y-6 max-h-[calc(92vh-72px)] sm:max-h-[70vh] overflow-y-auto px-4 sm:px-6 pt-4 sm:pt-5 pb-4 sm:pb-5">
          {/* Categories */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Categories</h3>
            <div className="space-y-2">
              {categories.map((cat) => (
                <label key={cat.id} className="flex items-center">
                  <input
                    type="checkbox"
                    checked={filters.categories.includes(cat.id)}
                    onChange={(e) => {
                      const newCategories = e.target.checked
                        ? [...filters.categories, cat.id]
                        : filters.categories.filter(id => id !== cat.id);
                      handleFilterChange('categories', newCategories);
                    }}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">{cat.name}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Price Range */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Price Range</h3>
            <div className="space-y-3">
              <div>
                <label className="block text-sm text-gray-600 mb-1">Min Price</label>
                <Input
                  type="number"
                  value={priceRange[0]}
                  onChange={(e) => handlePriceRangeChange('min', e.target.value)}
                  min="0"
                  max="1000"
                />
              </div>
              <div>
                <label className="block text-sm text-gray-600 mb-1">Max Price</label>
                <Input
                  type="number"
                  value={priceRange[1]}
                  onChange={(e) => handlePriceRangeChange('max', e.target.value)}
                  min="0"
                  max="1000"
                />
              </div>
            </div>
          </div>

          {/* Rating */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Minimum Rating</h3>
            <div className="space-y-2">
              {[4, 3, 2, 1].map((rating) => (
                <label key={rating} className="flex items-center">
                  <input
                    type="radio"
                    name="rating"
                    checked={filters.rating === rating}
                    onChange={() => handleFilterChange('rating', rating)}
                    className="mr-2"
                  />
                  <span className="text-sm text-gray-700">
                    {rating}★ & above
                  </span>
                </label>
              ))}
              <label className="flex items-center">
                <input
                  type="radio"
                  name="rating"
                  checked={filters.rating === 0}
                  onChange={() => handleFilterChange('rating', 0)}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">All Ratings</span>
              </label>
            </div>
          </div>

          {/* Other Filters */}
          <div>
            <h3 className="font-medium text-gray-900 mb-3">Other Filters</h3>
            <div className="space-y-2">
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.inStock}
                  onChange={(e) => handleFilterChange('inStock', e.target.checked)}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">In Stock Only</span>
              </label>
              <label className="flex items-center">
                <input
                  type="checkbox"
                  checked={filters.organic}
                  onChange={(e) => handleFilterChange('organic', e.target.checked)}
                  className="mr-2"
                />
                <span className="text-sm text-gray-700">Organic Only</span>
              </label>
            </div>
          </div>

          {/* Actions */}
          <div className="sticky bottom-0 bg-white pt-3 sm:pt-4 border-t flex gap-3 sm:gap-4">
            <Button
              variant="outline"
              className="flex-1"
              onClick={clearFilters}
            >
              Clear All
            </Button>
            <Button
              className="flex-1"
              onClick={() => setShowFilters(false)}
            >
              Apply Filters
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProductListing;
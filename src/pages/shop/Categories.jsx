import React from 'react';
import { useNavigate } from 'react-router-dom';
import { ChevronRight, Grid3X3 } from 'lucide-react';
import { CategoryGrid } from '../../components/CategoryCard';
import { Button } from '../../components/ui/Button';
import { categories } from '../../data/categories';

const Categories = () => {
  const navigate = useNavigate();

  const handleCategoryClick = (category) => {
    navigate(`/category/${category.slug}`);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-primary-600 text-white flex items-center justify-center">
              <Grid3X3 className="w-5 h-5" />
            </div>
            <div>
              <h1 className="text-2xl font-bold text-gray-900">Categories</h1>
              <p className="text-sm text-gray-600">Browse products by category</p>
            </div>
          </div>
        </div>
      </header>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-8">
        <section className="bg-white rounded-2xl p-6 shadow-sm">
          <CategoryGrid categories={categories} columns={3} onCategoryClick={handleCategoryClick} />
        </section>

        <div className="flex justify-center">
          <Button onClick={() => navigate('/products')}>
            Shop All Products
            <ChevronRight className="w-4 h-4 ml-2" />
          </Button>
        </div>
      </main>
    </div>
  );
};

export default Categories;
import React from 'react';
import { motion } from 'framer-motion';

export const CategoryCard = ({ 
  category, 
  size = 'md', 
  mobileHorizontal = false,
  onClick,
  className = '',
  ...props 
}) => {
  const sizes = {
    sm: 'w-16 h-16 text-xs',
    md: 'w-20 h-20 text-sm',
    lg: 'w-24 h-24 text-base'
  };

  const imageSizes = {
    sm: 'w-12 h-12',
    md: 'w-16 h-16',
    lg: 'w-20 h-20'
  };

  return (
    <motion.div
      whileHover={{ scale: 1.03 }}
      whileTap={{ scale: 0.95 }}
      onClick={() => onClick && onClick(category)}
      className={`cursor-pointer ${className}`}
      {...props}
    >
      <div className={`rounded-xl border border-gray-200 bg-white transition-all duration-300 hover:border-primary-200 hover:shadow-md ${mobileHorizontal ? 'p-3' : 'p-3.5'}`}>
        <div className={`${sizes[size]} mx-auto mb-2.5 flex items-center justify-center rounded-full bg-gray-50 ring-1 ring-gray-100`}>
          {category.image ? (
            <img
              src={category.image}
              alt={category.name}
              className={`${imageSizes[size]} rounded-full object-cover`}
            />
          ) : (
            <span className="text-2xl">{category.icon}</span>
          )}
        </div>
        <h3 className={`w-full text-center font-medium text-gray-900 leading-tight overflow-hidden text-ellipsis whitespace-nowrap ${mobileHorizontal ? 'text-[11px]' : 'text-xs sm:text-sm'}`}>
          {category.name}
        </h3>
      </div>
    </motion.div>
  );
};

export const CategoryGrid = ({ 
  categories, 
  columns = 4, 
  horizontalOnMobile = false,
  onCategoryClick,
  className = '',
  ...props 
}) => {
  const gridCols = {
    2: 'grid-cols-2',
    3: 'grid-cols-3',
    4: 'grid-cols-3 sm:grid-cols-4',
    5: 'grid-cols-3 sm:grid-cols-5',
    6: 'grid-cols-4 sm:grid-cols-6'
  };

  const gridColsSm = {
    2: 'sm:grid-cols-2',
    3: 'sm:grid-cols-3',
    4: 'sm:grid-cols-4',
    5: 'sm:grid-cols-5',
    6: 'sm:grid-cols-6'
  };

  return (
    <div 
      className={
        horizontalOnMobile
          ? `no-scrollbar flex gap-3 overflow-x-auto pb-2 snap-x snap-mandatory px-1 -mx-1 sm:grid ${gridColsSm[columns]} sm:gap-4 sm:overflow-visible sm:px-0 sm:mx-0 sm:pb-0 ${className}`
          : `grid ${gridCols[columns]} gap-2 sm:gap-4 ${className}`
      }
      {...props}
    >
      {categories.map((category, index) => (
        <motion.div
          key={category.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: index * 0.05 }}
          className={horizontalOnMobile ? 'min-w-[104px] w-[104px] snap-start sm:min-w-0 sm:w-auto' : ''}
        >
          <CategoryCard
            category={category}
            size={horizontalOnMobile ? 'sm' : 'md'}
            mobileHorizontal={horizontalOnMobile}
            onClick={onCategoryClick}
          />
        </motion.div>
      ))}
    </div>
  );
};

export default CategoryCard;
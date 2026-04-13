import React from 'react';
import { Star, StarHalf } from 'lucide-react';
import { cn } from '../../utils/helpers';

export const Rating = ({
  value = 0,
  max = 5,
  size = 'sm',
  showValue = false,
  reviewCount = 0,
  readonly = true,
  onChange,
  className = '',
  ...props
}) => {
  const sizes = {
    xs: 'w-3 h-3',
    sm: 'w-4 h-4',
    md: 'w-5 h-5',
    lg: 'w-6 h-6'
  };

  const renderStars = () => {
    const stars = [];
    const fullStars = Math.floor(value);
    const hasHalfStar = value % 1 !== 0;

    for (let i = 0; i < max; i++) {
      if (i < fullStars) {
        stars.push(
          <Star
            key={i}
            className={cn(
              sizes[size],
              'fill-yellow-400 text-yellow-400',
              !readonly && 'cursor-pointer hover:scale-110 transition-transform'
            )}
            onClick={() => !readonly && onChange && onChange(i + 1)}
          />
        );
      } else if (i === fullStars && hasHalfStar) {
        stars.push(
          <StarHalf
            key={i}
            className={cn(
              sizes[size],
              'fill-yellow-400 text-yellow-400',
              !readonly && 'cursor-pointer hover:scale-110 transition-transform'
            )}
            onClick={() => !readonly && onChange && onChange(i + 1)}
          />
        );
      } else {
        stars.push(
          <Star
            key={i}
            className={cn(
              sizes[size],
              'text-gray-300',
              !readonly && 'cursor-pointer hover:scale-110 transition-transform hover:text-yellow-400'
            )}
            onClick={() => !readonly && onChange && onChange(i + 1)}
          />
        );
      }
    }

    return stars;
  };

  return (
    <div className={cn('flex items-center gap-1', className)} {...props}>
      <div className="flex items-center">
        {renderStars()}
      </div>
      {showValue && (
        <span className="text-sm text-gray-600 ml-1">
          {value.toFixed(1)}
        </span>
      )}
      {reviewCount > 0 && (
        <span className="text-sm text-gray-500 ml-1">
          ({reviewCount} {reviewCount === 1 ? 'review' : 'reviews'})
        </span>
      )}
    </div>
  );
};

export default Rating;
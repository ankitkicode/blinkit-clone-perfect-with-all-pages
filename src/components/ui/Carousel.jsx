import React from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import { motion } from 'framer-motion';

export const Carousel = ({
  children,
  items = [],
  itemWidth = 300,
  gap = 16,
  showArrows = true,
  showDots = true,
  autoPlay = false,
  autoPlayInterval = 3000,
  className = '',
  ...props
}) => {
  const [currentIndex, setCurrentIndex] = React.useState(0);
  const [isPaused, setIsPaused] = React.useState(false);
  const childSlides = React.Children.toArray(children);
  const hasChildSlides = childSlides.length > 0;
  const [itemsToShow, setItemsToShow] = React.useState(1);
  const [isMobile, setIsMobile] = React.useState(false);

  React.useEffect(() => {
    const updateDeviceState = () => {
      setIsMobile(window.innerWidth < 640);
    };

    updateDeviceState();
    window.addEventListener('resize', updateDeviceState);

    return () => {
      window.removeEventListener('resize', updateDeviceState);
    };
  }, []);

  React.useEffect(() => {
    if (hasChildSlides) {
      setItemsToShow(1);
      return;
    }

    const calculateVisibleItems = () => {
      const containerWidth = window.innerWidth - 32;
      const nextItemsToShow = Math.max(1, Math.floor(containerWidth / (itemWidth + gap)));
      setItemsToShow(nextItemsToShow);
    };

    calculateVisibleItems();
    window.addEventListener('resize', calculateVisibleItems);

    return () => {
      window.removeEventListener('resize', calculateVisibleItems);
    };
  }, [gap, hasChildSlides, itemWidth]);

  const totalSlides = hasChildSlides ? childSlides.length : items.length;

  const maxIndex = Math.max(0, totalSlides - itemsToShow);

  const nextSlide = React.useCallback(() => {
    setCurrentIndex((prev) => (prev >= maxIndex ? 0 : prev + 1));
  }, [maxIndex]);

  const prevSlide = React.useCallback(() => {
    setCurrentIndex((prev) => (prev <= 0 ? maxIndex : prev - 1));
  }, [maxIndex]);

  const goToSlide = React.useCallback((index) => {
    setCurrentIndex(index);
  }, []);

  // Auto play functionality
  React.useEffect(() => {
    if (autoPlay && !isPaused && totalSlides > itemsToShow) {
      const interval = setInterval(nextSlide, autoPlayInterval);
      return () => clearInterval(interval);
    }
  }, [autoPlay, autoPlayInterval, isPaused, nextSlide, totalSlides, itemsToShow]);

  const handleMouseEnter = () => setIsPaused(true);
  const handleMouseLeave = () => setIsPaused(false);

  return (
    <div 
      className={`relative ${className}`}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div className="overflow-hidden">
        <motion.div
          className={hasChildSlides ? 'flex' : 'flex gap-4'}
          animate={{
            x: hasChildSlides ? `-${currentIndex * 100}%` : -currentIndex * (itemWidth + gap)
          }}
          transition={{
            type: 'spring',
            stiffness: 300,
            damping: 30
          }}
        >
          {hasChildSlides
            ? childSlides.map((slide, index) => (
                <div key={index} className="w-full flex-shrink-0">
                  {slide}
                </div>
              ))
            : items.map((item, index) => (
                <div
                  key={index}
                  style={{
                    width: itemWidth,
                    flexShrink: 0,
                  }}
                >
                  {item}
                </div>
              ))}
        </motion.div>
      </div>

      {/* Navigation Arrows */}
      {showArrows && !isMobile && totalSlides > itemsToShow && (
        <>
          <button
            onClick={prevSlide}
            className="absolute left-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md hover:bg-white transition-colors z-10"
            aria-label="Previous slide"
          >
            <ChevronLeft className="w-5 h-5 text-gray-700" />
          </button>
          <button
            onClick={nextSlide}
            className="absolute right-2 top-1/2 -translate-y-1/2 bg-white/80 backdrop-blur-sm rounded-full p-2 shadow-md hover:bg-white transition-colors z-10"
            aria-label="Next slide"
          >
            <ChevronRight className="w-5 h-5 text-gray-700" />
          </button>
        </>
      )}

      {/* Dots Indicator */}
      {showDots && totalSlides > itemsToShow && (
        <div className="flex justify-center gap-2 mt-4">
          {Array.from({ length: maxIndex + 1 }).map((_, index) => (
            <button
              key={index}
              onClick={() => goToSlide(index)}
              className={`w-2 h-2 rounded-full transition-colors ${
                index === currentIndex
                  ? 'bg-primary-600'
                  : 'bg-gray-300 hover:bg-gray-400'
              }`}
              aria-label={`Go to slide ${index + 1}`}
            />
          ))}
        </div>
      )}
    </div>
  );
};

export const CarouselItem = ({ children, className = '', ...props }) => {
  return (
    <div className={`flex-shrink-0 ${className}`} {...props}>
      {children}
    </div>
  );
};
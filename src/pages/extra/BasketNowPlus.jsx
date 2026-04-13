import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Crown, 
  Check, 
  Star, 
  Truck, 
  Shield,
  Gift,
  Clock,
  Tag,
  Zap,
  Users,
  TrendingUp
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useAuthStore } from '../../store';

const BasketNowPlus = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useAuthStore();
  const [selectedPlan, setSelectedPlan] = useState('monthly');
  const [isProcessing, setIsProcessing] = useState(false);
  const [processingPlanId, setProcessingPlanId] = useState(null);

  const plans = [
    {
      id: 'monthly',
      name: 'Monthly Plan',
      price: 99,
      originalPrice: 149,
      duration: '1 month',
      savings: 33,
      features: [
        'Free delivery on all orders',
        'Exclusive member-only deals',
        'Priority customer support',
        'Early access to sales',
        '5% cashback on all orders'
      ],
      popular: false
    },
    {
      id: 'quarterly',
      name: 'Quarterly Plan',
      price: 249,
      originalPrice: 447,
      duration: '3 months',
      savings: 44,
      features: [
        'Free delivery on all orders',
        'Exclusive member-only deals',
        'Priority customer support',
        'Early access to sales',
        '10% cashback on all orders',
        'Free birthday gift',
        'Exclusive Plus member events'
      ],
      popular: true
    },
    {
      id: 'yearly',
      name: 'Annual Plan',
      price: 799,
      originalPrice: 1788,
      duration: '12 months',
      savings: 55,
      features: [
        'Free delivery on all orders',
        'Exclusive member-only deals',
        'Priority customer support',
        'Early access to sales',
        '15% cashback on all orders',
        'Free birthday gift',
        'Exclusive Plus member events',
        'Personal shopping assistant',
        'Exclusive product launches'
      ],
      popular: false
    }
  ];

  const benefits = [
    {
      icon: Truck,
      title: 'Free Delivery',
      description: 'Enjoy free delivery on all orders, no minimum order value'
    },
    {
      icon: Tag,
      title: 'Exclusive Deals',
      description: 'Get access to member-only discounts and special offers'
    },
    {
      icon: Star,
      title: 'Cashback Rewards',
      description: 'Earn up to 15% cashback on every order'
    },
    {
      icon: Clock,
      title: 'Priority Delivery',
      description: 'Get your orders delivered faster than regular customers'
    },
    {
      icon: Shield,
      title: 'Premium Support',
      description: '24/7 dedicated customer support for Plus members'
    },
    {
      icon: Gift,
      title: 'Birthday Gifts',
      description: 'Special birthday surprises and exclusive gifts'
    }
  ];

  const testimonials = [
    {
      name: 'Priya Sharma',
      location: 'Mumbai',
      rating: 5,
      comment: 'BasketNow Plus has saved me so much on delivery fees! The exclusive deals are amazing.',
      avatar: 'https://images.unsplash.com/photo-1494790108755-2616b612b786?w=100&h=100&fit=crop&face=center'
    },
    {
      name: 'Rahul Verma',
      location: 'Delhi',
      rating: 5,
      comment: 'The cashback rewards really add up. Plus the priority delivery is a game changer!',
      avatar: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=100&h=100&fit=crop&face=center'
    },
    {
      name: 'Anjali Patel',
      location: 'Bangalore',
      rating: 5,
      comment: 'Best decision I made! The exclusive deals and free delivery make it totally worth it.',
      avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop&face=center'
    }
  ];

  const handleSubscribe = async (planId) => {
    if (!isAuthenticated) {
      navigate('/auth/login');
      return;
    }

    setSelectedPlan(planId);
    setProcessingPlanId(planId);
    setIsProcessing(true);
    
    // Simulate subscription process
    setTimeout(() => {
      // Update user to Plus member
      useAuthStore.getState().updateProfile({ isPlusMember: true });
      setIsProcessing(false);
      setProcessingPlanId(null);
      navigate('/account?subscription=success');
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-3">
            <button
              onClick={() => navigate(-1)}
              className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back
            </button>
            <h1 className="text-base sm:text-lg font-semibold text-gray-900 truncate">BasketNow Plus</h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-purple-600 to-purple-800 text-white py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <div className="flex items-center justify-center mb-4 sm:mb-6">
              <Crown className="w-10 h-10 sm:w-12 sm:h-12" />
            </div>
            <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold mb-4 sm:mb-6">
              Get More with BasketNow Plus
            </h1>
            <p className="text-base sm:text-xl text-purple-100 mb-6 sm:mb-8 max-w-3xl mx-auto">
              Join millions of smart shoppers who save big with exclusive benefits, 
              free delivery, and member-only rewards.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center">
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-3 sm:px-4 py-2 text-sm sm:text-base">
                <Users className="w-5 h-5" />
                <span>2M+ Happy Members</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-3 sm:px-4 py-2 text-sm sm:text-base">
                <TrendingUp className="w-5 h-5" />
                <span>Average ₹500/month savings</span>
              </div>
              <div className="flex items-center gap-2 bg-white/20 backdrop-blur-sm rounded-lg px-3 sm:px-4 py-2 text-sm sm:text-base">
                <Star className="w-5 h-5" />
                <span>4.8/5 Member Rating</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Plans */}
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Choose Your Perfect Plan
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Select the plan that works best for your shopping needs
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8 mb-10 sm:mb-12">
            {plans.map((plan) => (
              <motion.div
                key={plan.id}
                whileHover={{ scale: 1.01 }}
                className={`relative ${
                  plan.popular 
                    ? 'ring-2 ring-purple-500 rounded-xl' 
                    : ''
                }`}
              >
                {plan.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <span className="bg-purple-500 text-white px-3 py-1 rounded-full text-xs sm:text-sm font-medium whitespace-nowrap">
                      Most Popular
                    </span>
                  </div>
                )}
                
                <Card className={`h-full ${plan.popular ? 'border-purple-200' : ''}`}>
                  <CardHeader className="text-center pb-4 px-5 sm:px-6">
                    <CardTitle className="text-lg sm:text-xl">{plan.name}</CardTitle>
                    <div className="mt-3 sm:mt-4">
                      <div className="flex items-baseline justify-center gap-2">
                        <span className="text-3xl sm:text-4xl font-bold text-gray-900">
                          ₹{plan.price}
                        </span>
                        <span className="text-sm sm:text-base text-gray-500">/{plan.duration}</span>
                      </div>
                      {plan.originalPrice > plan.price && (
                        <div className="mt-2 flex items-center justify-center gap-2 flex-wrap">
                          <span className="text-sm text-gray-500 line-through">
                            ₹{plan.originalPrice}
                          </span>
                          <span className="text-sm text-green-600 font-medium">
                            Save {plan.savings}%
                          </span>
                        </div>
                      )}
                    </div>
                  </CardHeader>
                  
                  <CardContent className="space-y-4 px-5 sm:px-6">
                    <ul className="space-y-3">
                      {plan.features.map((feature, index) => (
                        <li key={index} className="flex items-start gap-3">
                          <Check className="w-5 h-5 text-green-500 flex-shrink-0 mt-0.5" />
                          <span className="text-sm sm:text-base text-gray-700">{feature}</span>
                        </li>
                      ))}
                    </ul>
                    
                    <Button
                      variant={plan.popular ? 'default' : 'outline'}
                      className={`w-full text-sm sm:text-base ${plan.popular ? 'bg-purple-600 hover:bg-purple-700' : ''}`}
                      onClick={() => handleSubscribe(plan.id)}
                      disabled={isProcessing}
                    >
                      {isProcessing && processingPlanId === plan.id 
                        ? 'Processing...' 
                        : plan.popular 
                          ? 'Choose Popular Plan'
                          : 'Choose Plan'
                      }
                    </Button>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Benefits */}
      <section className="py-10 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Why BasketNow Plus?
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              Experience the difference with premium benefits designed for you
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-8">
            {benefits.map((benefit, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
              >
                <Card className="text-center h-full">
                  <CardContent className="p-5 sm:p-6">
                    <div className="w-12 h-12 sm:w-16 sm:h-16 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3 sm:mb-4">
                      <benefit.icon className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600" />
                    </div>
                    <h3 className="text-base sm:text-lg font-semibold text-gray-900 mb-2">
                      {benefit.title}
                    </h3>
                    <p className="text-sm sm:text-base text-gray-600">
                      {benefit.description}
                    </p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-10 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-12">
            <h2 className="text-2xl sm:text-3xl font-bold text-gray-900 mb-3 sm:mb-4">
              Loved by Millions
            </h2>
            <p className="text-base sm:text-lg text-gray-600">
              See what our Plus members have to say
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index}>
                <CardContent className="p-5 sm:p-6">
                  <div className="flex items-center mb-4 min-w-0">
                    <img
                      src={testimonial.avatar}
                      alt={testimonial.name}
                      className="w-11 h-11 sm:w-12 sm:h-12 rounded-full mr-3 sm:mr-4"
                    />
                    <div className="min-w-0">
                      <h4 className="font-semibold text-gray-900 truncate">{testimonial.name}</h4>
                      <p className="text-sm text-gray-600">{testimonial.location}</p>
                    </div>
                  </div>
                  
                  <div className="mb-3">
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      ))}
                    </div>
                  </div>
                  
                  <p className="text-sm sm:text-base text-gray-700 italic">
                    "{testimonial.comment}"
                  </p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-10 sm:py-16 bg-gradient-to-r from-purple-600 to-purple-800">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3 sm:mb-4">
            Ready to Save Big?
          </h2>
          <p className="text-base sm:text-xl text-purple-100 mb-6 sm:mb-8">
            Join BasketNow Plus today and start enjoying exclusive benefits
          </p>
          <Button
            size="lg"
            className="w-full sm:w-auto bg-white text-purple-600 hover:bg-gray-100"
            onClick={() => handleSubscribe('quarterly')}
            disabled={isProcessing}
          >
            {isProcessing && processingPlanId === 'quarterly' ? 'Processing...' : 'Start Your Free Trial'}
            <Zap className="w-4 h-4 ml-2" />
          </Button>
          <p className="text-purple-100 mt-4 text-xs sm:text-sm">
            No commitment • Cancel anytime • 7-day money-back guarantee
          </p>
        </div>
      </section>
    </div>
  );
};

export default BasketNowPlus;
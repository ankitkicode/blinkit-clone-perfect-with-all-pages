import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { 
  ArrowLeft, 
  Share2, 
  Gift, 
  Users, 
  TrendingUp, 
  CheckCircle,
  Copy,
  Crown,
  Zap
} from 'lucide-react';
import { Button } from '../../components/ui/Button';
import { Card, CardContent, CardHeader, CardTitle } from '../../components/ui/Card';
import { useAuthStore } from '../../store';

const ReferEarn = () => {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuthStore();
  
  const [referralCode] = useState(user?.name ? user.name.toUpperCase().slice(0, 6) : 'BASKET');
  const [referralLink] = useState(`https://basketnow.com/refer/${referralCode}`);
  const [copied, setCopied] = useState(false);

  const stats = {
    totalReferrals: 12,
    pendingReferrals: 3,
    totalEarned: 2400,
    currentMonth: 450
  };

  const rewards = [
    {
      referrals: 1,
      reward: '₹100 off on next order',
      type: 'discount'
    },
    {
      referrals: 3,
      reward: '₹300 BasketNow Cash',
      type: 'cash'
    },
    {
      referrals: 5,
      reward: '1 month BasketNow Plus free',
      type: 'subscription'
    },
    {
      referrals: 10,
      reward: '₹1000 BasketNow Cash',
      type: 'cash'
    },
    {
      referrals: 25,
      reward: '3 months BasketNow Plus free',
      type: 'subscription'
    },
    {
      referrals: 50,
      reward: '₹5000 BasketNow Cash + 6 months Plus',
      type: 'combo'
    }
  ];

  const howItWorks = [
    {
      step: 1,
      title: 'Share Your Referral Code',
      description: 'Share your unique referral code with friends and family'
    },
    {
      step: 2,
      title: 'Friends Sign Up',
      description: 'Your friends sign up using your code and place their first order'
    },
    {
      step: 3,
      title: 'Earn Rewards',
      description: 'Get exciting rewards as your friends start shopping'
    }
  ];

  const recentReferrals = [
    {
      name: 'Amit Kumar',
      date: '2024-01-15',
      status: 'completed',
      reward: '₹100'
    },
    {
      name: 'Priya Singh',
      date: '2024-01-14',
      status: 'pending',
      reward: '₹100'
    },
    {
      name: 'Rahul Verma',
      date: '2024-01-13',
      status: 'completed',
      reward: '₹100'
    }
  ];

  const handleCopyCode = async () => {
    try {
      await navigator.clipboard.writeText(referralCode);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy code:', err);
    }
  };

  const handleCopyLink = async () => {
    try {
      await navigator.clipboard.writeText(referralLink);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch (err) {
      console.error('Failed to copy link:', err);
    }
  };

  const handleShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({
          title: 'Join BasketNow and get amazing deals!',
          text: `Use my referral code ${referralCode} to get discounts on your first order.`,
          url: referralLink
        });
      } catch (err) {
        console.log('Error sharing:', err);
      }
    } else {
      handleCopyLink();
    }
  };

  const getStatusColor = (status) => {
    return status === 'completed' 
      ? 'text-green-600 bg-green-100' 
      : 'text-yellow-600 bg-yellow-100';
  };

  if (!isAuthenticated) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <Card className="max-w-md w-full">
          <CardContent className="p-6 sm:p-8 text-center">
            <Users className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h2 className="text-xl sm:text-2xl font-bold text-gray-900 mb-4">
              Join Refer & Earn
            </h2>
            <p className="text-gray-600 mb-6">
              Sign up to start referring friends and earning exciting rewards!
            </p>
            <Button onClick={() => navigate('/auth/login')}>
              Sign Up to Start Earning
            </Button>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center h-16 gap-3">
            <button
              onClick={() => navigate('/account')}
              className="inline-flex items-center text-gray-600 hover:text-gray-900 transition-colors whitespace-nowrap"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              <span className="hidden sm:inline">Back to Account</span>
              <span className="sm:hidden">Back</span>
            </button>
            <h1 className="text-base sm:text-lg font-semibold text-gray-900 truncate">Refer & Earn</h1>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-green-600 to-green-800 text-white py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center">
            <Gift className="w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6" />
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold mb-3 sm:mb-4">
              Refer Friends & Earn Rewards!
            </h1>
            <p className="text-base sm:text-xl text-green-100 mb-6 sm:mb-8">
              Invite your friends to BasketNow and earn exciting rewards for every successful referral
            </p>
            
            {/* Referral Code Display */}
            <Card className="max-w-2xl mx-auto bg-white/10 backdrop-blur-sm border-white/20">
              <CardContent className="p-4 sm:p-6">
                <div className="text-center mb-4">
                  <p className="text-green-100 mb-2">Your Referral Code</p>
                  <div className="flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
                    <div className="bg-white text-green-800 px-5 py-3 rounded-lg font-mono text-lg sm:text-xl font-bold tracking-wide">
                      {referralCode}
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={handleCopyCode}
                      className="w-full sm:w-auto bg-white/20 hover:bg-white/30 text-white border-white/30"
                    >
                      <Copy className="w-4 h-4 mr-2" />
                      {copied ? 'Copied!' : 'Copy Code'}
                    </Button>
                  </div>
                </div>
                
                <div className="border-t border-white/20 pt-4">
                  <p className="text-green-100 mb-3">Or share this link:</p>
                  <div className="flex flex-col sm:flex-row items-stretch gap-2">
                    <input
                      type="text"
                      value={referralLink}
                      readOnly
                      className="w-full sm:flex-1 min-w-0 bg-white/20 border border-white/30 rounded-lg px-3 sm:px-4 py-2 text-white placeholder-green-200 text-sm break-all"
                    />
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={handleShare}
                      className="w-full sm:w-auto bg-white/20 hover:bg-white/30 text-white border-white/30"
                    >
                      <Share2 className="w-4 h-4 mr-2" />
                      Share
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* Stats Overview */}
      <section className="py-8 sm:py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-3 sm:gap-6">
            <Card>
              <CardContent className="p-4 sm:p-6 text-center">
                <Users className="w-6 h-6 sm:w-8 sm:h-8 text-blue-600 mx-auto mb-2" />
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{stats.totalReferrals}</p>
                <p className="text-sm text-gray-600">Total Referrals</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 sm:p-6 text-center">
                <TrendingUp className="w-6 h-6 sm:w-8 sm:h-8 text-green-600 mx-auto mb-2" />
                <p className="text-xl sm:text-2xl font-bold text-gray-900">₹{stats.totalEarned}</p>
                <p className="text-sm text-gray-600">Total Earned</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 sm:p-6 text-center">
                <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-yellow-600 mx-auto mb-2" />
                <p className="text-xl sm:text-2xl font-bold text-gray-900">₹{stats.currentMonth}</p>
                <p className="text-sm text-gray-600">This Month</p>
              </CardContent>
            </Card>
            
            <Card>
              <CardContent className="p-4 sm:p-6 text-center">
                <Gift className="w-6 h-6 sm:w-8 sm:h-8 text-purple-600 mx-auto mb-2" />
                <p className="text-xl sm:text-2xl font-bold text-gray-900">{stats.pendingReferrals}</p>
                <p className="text-sm text-gray-600">Pending</p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8 sm:pb-12">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* How It Works */}
          <div className="lg:col-span-2 space-y-8">
            {/* Rewards */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Gift className="w-5 h-5" />
                  Rewards & Milestones
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {rewards.map((reward, index) => (
                    <div
                      key={index}
                      className={`flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 p-4 rounded-lg border ${
                        stats.totalReferrals >= reward.referrals
                          ? 'border-green-200 bg-green-50'
                          : 'border-gray-200'
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                          stats.totalReferrals >= reward.referrals
                            ? 'bg-green-600 text-white'
                            : 'bg-gray-200 text-gray-600'
                        }`}>
                          {stats.totalReferrals >= reward.referrals ? (
                            <CheckCircle className="w-5 h-5" />
                          ) : (
                            <span className="font-semibold">{reward.referrals}</span>
                          )}
                        </div>
                        <div>
                          <p className="font-medium text-gray-900">
                            {reward.referrals} Referral{reward.referrals > 1 ? 's' : ''}
                          </p>
                          <p className="text-sm text-gray-600">{reward.reward}</p>
                        </div>
                      </div>
                      <div className="self-start sm:self-auto sm:text-right">
                        {reward.type === 'discount' && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Discount</span>}
                        {reward.type === 'cash' && <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">Cash</span>}
                        {reward.type === 'subscription' && <span className="text-xs bg-purple-100 text-purple-800 px-2 py-1 rounded">Plus</span>}
                        {reward.type === 'combo' && <span className="text-xs bg-orange-100 text-orange-800 px-2 py-1 rounded">Combo</span>}
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Recent Referrals */}
            <Card>
              <CardHeader>
                <CardTitle>Recent Referrals</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  {recentReferrals.map((referral, index) => (
                    <div key={index} className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2 p-4 border border-gray-200 rounded-lg">
                      <div>
                        <p className="font-medium text-gray-900">{referral.name}</p>
                        <p className="text-sm text-gray-600">{referral.date}</p>
                      </div>
                      <div className="self-start sm:self-auto sm:text-right">
                        <span className={`text-xs px-2 py-1 rounded-full ${getStatusColor(referral.status)}`}>
                          {referral.status === 'completed' ? 'Completed' : 'Pending'}
                        </span>
                        <p className="text-sm font-medium text-gray-900 mt-1">{referral.reward}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>

          {/* How It Works */}
          <div className="space-y-8">
            <Card>
              <CardHeader>
                <CardTitle>How It Works</CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-6">
                  {howItWorks.map((step) => (
                    <div key={step.step} className="flex gap-4">
                      <div className="w-8 h-8 bg-green-600 text-white rounded-full flex items-center justify-center font-semibold flex-shrink-0">
                        {step.step}
                      </div>
                      <div>
                        <h4 className="font-semibold text-gray-900 mb-1">{step.title}</h4>
                        <p className="text-sm text-gray-600">{step.description}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>

            {/* Tips */}
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Crown className="w-5 h-5" />
                  Pro Tips
                </CardTitle>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <span className="text-green-600">💡</span>
                    <p className="text-sm text-gray-700">Share your code on social media for more visibility</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-green-600">💡</span>
                    <p className="text-sm text-gray-700">Tell friends about the benefits they'll get</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-green-600">💡</span>
                    <p className="text-sm text-gray-700">Follow up with friends who haven't used your code yet</p>
                  </div>
                  <div className="flex gap-3">
                    <span className="text-green-600">💡</span>
                    <p className="text-sm text-gray-700">Create a group with family to maximize referrals</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ReferEarn;
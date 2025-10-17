"use client";

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/DashboardLayout';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Crown, 
  Check, 
  Camera, 
  TrendingUp, 
  Apple,
  Sparkles,
  Zap,
  Star,
  X
} from 'lucide-react';
import { toast } from 'sonner';

export default function UpgradePage() {
  const { user, updateProfile } = useAuth();
  const router = useRouter();
  const [selectedPlan, setSelectedPlan] = useState<'monthly' | 'yearly'>('yearly');
  const [loading, setLoading] = useState(false);

  const plans = {
    monthly: {
      price: 9.99,
      period: 'month',
      savings: null,
    },
    yearly: {
      price: 79,
      period: 'year',
      savings: 41,
    },
  };

  const freeFeatures = [
    'Basic workout plans',
    'Limited meal suggestions',
    'Progress tracking',
    'Up to 3 workouts per week',
  ];

  const proFeatures = [
    'Unlimited AI workout plans',
    'Custom weekly meal plans',
    'AI camera form tracking',
    'Real-time posture feedback',
    'Advanced analytics & insights',
    'Achievement badges & rewards',
    'AI voice coaching',
    'Grocery list generator',
    'Offline workout access',
    'Priority support',
  ];

  const handleUpgrade = async () => {
    setLoading(true);
    
    try {
      await new Promise(resolve => setTimeout(resolve, 1500));
      
      updateProfile({ isPro: true });
      toast.success('🎉 Welcome to FitVerse Pro!');
      router.push('/dashboard');
    } catch (error) {
      toast.error('Upgrade failed. Please try again.');
    } finally {
      setLoading(false);
    }
  };

  if (user?.isPro) {
    return (
      <DashboardLayout>
        <div className="max-w-4xl mx-auto text-center py-16">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
          >
            <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-gradient-to-br from-yellow-400 to-orange-500 mb-6">
              <Crown className="w-10 h-10 text-white" />
            </div>
            <h2 className="text-3xl font-bold text-gray-900 dark:text-white mb-4">
              You're a Pro Member! 🎉
            </h2>
            <p className="text-gray-600 dark:text-gray-400 mb-8">
              Enjoy all premium features and take your fitness to the next level
            </p>
            <Button
              onClick={() => router.push('/dashboard')}
              className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
            >
              Back to Dashboard
            </Button>
          </motion.div>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout>
      <div className="max-w-7xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass-card mb-4">
            <Sparkles className="w-5 h-5 text-yellow-500" />
            <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
              Limited Time Offer
            </span>
          </div>
          
          <h1 className="text-4xl sm:text-5xl font-bold text-gray-900 dark:text-white mb-4">
            Upgrade to <span className="text-gradient">FitVerse Pro</span>
          </h1>
          <p className="text-xl text-gray-600 dark:text-gray-400 max-w-2xl mx-auto">
            Unlock AI-powered features and accelerate your fitness journey
          </p>
        </motion.div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={() => setSelectedPlan('monthly')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all ${
              selectedPlan === 'monthly'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white scale-105'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            Monthly
          </button>
          <button
            onClick={() => setSelectedPlan('yearly')}
            className={`px-6 py-3 rounded-xl font-semibold transition-all relative ${
              selectedPlan === 'yearly'
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white scale-105'
                : 'bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300'
            }`}
          >
            Yearly
            <Badge className="absolute -top-2 -right-2 bg-green-500 text-white">
              Save ${plans.yearly.savings}
            </Badge>
          </button>
        </div>

        <div className="grid lg:grid-cols-2 gap-8 max-w-5xl mx-auto">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="p-8 glass-card h-full border-2 border-gray-200 dark:border-gray-700">
              <div className="mb-6">
                <h3 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
                  Free Plan
                </h3>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold text-gray-900 dark:text-white">$0</span>
                  <span className="text-gray-600 dark:text-gray-400">/month</span>
                </div>
              </div>

              <ul className="space-y-4">
                {freeFeatures.map((feature, index) => (
                  <li key={index} className="flex items-start gap-3">
                    <Check className="w-5 h-5 text-green-500 mt-0.5" />
                    <span className="text-gray-700 dark:text-gray-300">{feature}</span>
                  </li>
                ))}
              </ul>

              <Button
                disabled
                variant="outline"
                className="w-full mt-8"
              >
                Current Plan
              </Button>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="p-8 glass-card h-full bg-gradient-to-br from-blue-500 to-purple-600 text-white relative overflow-hidden animate-glow">
              <div className="absolute top-4 right-4">
                <Badge className="bg-yellow-400 text-yellow-900">
                  <Star className="w-3 h-3 mr-1" />
                  Popular
                </Badge>
              </div>

              <div className="mb-6">
                <div className="flex items-center gap-2 mb-2">
                  <Crown className="w-8 h-8 text-yellow-300" />
                  <h3 className="text-2xl font-bold">Pro Plan</h3>
                </div>
                <div className="flex items-baseline gap-2">
                  <span className="text-4xl font-bold">${plans[selectedPlan].price}</span>
                  <span className="text-blue-100">/{plans[selectedPlan].period}</span>
                </div>
                {selectedPlan === 'yearly' && (
                  <p className="text-sm text-blue-100 mt-1">
                    That's just $6.58/month!
                  </p>
                )}
              </div>

              <ul className="space-y-4 mb-8">
                {proFeatures.map((feature, index) => (
                  <motion.li
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.05 }}
                    className="flex items-start gap-3"
                  >
                    <Zap className="w-5 h-5 text-yellow-300 mt-0.5" />
                    <span className="text-blue-50">{feature}</span>
                  </motion.li>
                ))}
              </ul>

              <Button
                onClick={handleUpgrade}
                disabled={loading}
                className="w-full bg-white text-blue-600 hover:bg-blue-50 font-bold py-6 text-lg"
              >
                {loading ? 'Processing...' : 'Upgrade Now'}
              </Button>

              <p className="text-center text-xs text-blue-100 mt-4">
                Cancel anytime. No questions asked.
              </p>
            </Card>
          </motion.div>
        </div>

        <div className="grid sm:grid-cols-3 gap-6 max-w-5xl mx-auto mt-12">
          {[
            {
              icon: <Camera className="w-6 h-6" />,
              title: 'AI Form Tracking',
              description: 'Real-time posture correction with computer vision',
              color: 'from-blue-500 to-purple-600',
            },
            {
              icon: <Apple className="w-6 h-6" />,
              title: 'Custom Meal Plans',
              description: 'Weekly meal plans tailored to your goals',
              color: 'from-green-400 to-teal-500',
            },
            {
              icon: <TrendingUp className="w-6 h-6" />,
              title: 'Advanced Analytics',
              description: 'Detailed insights and performance metrics',
              color: 'from-purple-500 to-pink-600',
            },
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 + index * 0.1 }}
            >
              <Card className="p-6 glass-card text-center">
                <div className={`inline-flex p-4 rounded-xl bg-gradient-to-br ${feature.color} text-white mb-4`}>
                  {feature.icon}
                </div>
                <h3 className="font-bold text-gray-900 dark:text-white mb-2">
                  {feature.title}
                </h3>
                <p className="text-sm text-gray-600 dark:text-gray-400">
                  {feature.description}
                </p>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </DashboardLayout>
  );
}

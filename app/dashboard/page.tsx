"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/DashboardLayout';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Progress } from '@/components/ui/progress';
import { 
  Dumbbell, 
  Flame, 
  TrendingUp, 
  Apple, 
  Trophy, 
  Zap,
  ArrowRight,
  Clock,
  Target
} from 'lucide-react';
import { storage } from '@/lib/storage';
import { generateWorkoutPlan, generateMealPlan } from '@/lib/ai-service';

export default function DashboardPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [stats, setStats] = useState({
    streak: 0,
    workoutsCompleted: 0,
    caloriesBurned: 0,
    weekProgress: 3,
  });
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }

    if (user && (user.age === 0 || user.height === 0)) {
      router.push('/onboarding');
      return;
    }

    const progress = storage.getProgress();
    const workouts = storage.getWorkoutPlans();
    const completedWorkouts = workouts.filter(w => w.completed).length;
    const totalCalories = progress.reduce((acc, p) => acc + p.caloriesBurned, 0);
    const currentStreak = progress.length > 0 ? progress[progress.length - 1].streak : 0;

    setStats({
      streak: currentStreak,
      workoutsCompleted: completedWorkouts,
      caloriesBurned: totalCalories,
      weekProgress: Math.min(completedWorkouts, 7),
    });
  }, [isAuthenticated, user, router]);

  const handleGeneratePlan = async () => {
    if (!user) return;
    
    setLoading(true);
    try {
      const today = new Date().toISOString().split('T')[0];
      
      const workoutPlan = await generateWorkoutPlan({
        name: user.name,
        age: user.age,
        height: user.height,
        weight: user.weight,
        gender: user.gender,
        fitnessGoal: user.fitnessGoal,
        equipment: user.equipment,
      }, today);

      const mealPlan = await generateMealPlan({
        name: user.name,
        age: user.age,
        height: user.height,
        weight: user.weight,
        gender: user.gender,
        fitnessGoal: user.fitnessGoal,
        equipment: user.equipment,
      }, today);

      storage.addWorkoutPlan(workoutPlan);
      storage.addMealPlan(mealPlan);

      router.push('/workouts');
    } catch (error) {
      console.error('Failed to generate plans:', error);
    } finally {
      setLoading(false);
    }
  };

  const quickStats = [
    {
      icon: <Flame className="w-6 h-6" />,
      label: 'Calories Burned',
      value: stats.caloriesBurned,
      color: 'from-orange-400 to-red-500',
    },
    {
      icon: <Dumbbell className="w-6 h-6" />,
      label: 'Workouts',
      value: stats.workoutsCompleted,
      color: 'from-blue-500 to-purple-600',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      label: 'Day Streak',
      value: stats.streak,
      color: 'from-yellow-400 to-orange-500',
    },
  ];

  const quickActions = [
    {
      icon: <Dumbbell className="w-5 h-5" />,
      title: "Today's Workout",
      description: 'Start your personalized exercise routine',
      action: () => router.push('/workouts'),
      color: 'from-blue-500 to-purple-600',
    },
    {
      icon: <Apple className="w-5 h-5" />,
      title: 'Meal Plan',
      description: 'View your nutrition plan for today',
      action: () => router.push('/nutrition'),
      color: 'from-green-400 to-teal-500',
    },
    {
      icon: <TrendingUp className="w-5 h-5" />,
      title: 'Track Progress',
      description: 'See your fitness journey analytics',
      action: () => router.push('/progress'),
      color: 'from-purple-500 to-pink-600',
    },
  ];

  if (!user) return null;

  return (
    <DashboardLayout activePage="dashboard">
      <div className="max-w-7xl mx-auto space-y-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="space-y-2"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900 dark:text-white">
            Welcome back, {user.name}! 👋
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Ready to crush your fitness goals today?
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          {quickStats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 glass-card hover:scale-105 transition-transform">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-gradient-to-br ${stat.color} text-white`}>
                    {stat.icon}
                  </div>
                  <div>
                    <p className="text-sm text-gray-600 dark:text-gray-400">{stat.label}</p>
                    <p className="text-2xl font-bold text-gray-900 dark:text-white">
                      {stat.value}
                    </p>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        <div className="grid lg:grid-cols-3 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            className="lg:col-span-2 space-y-6"
          >
            <Card className="p-6 glass-card">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                    <Target className="w-5 h-5 text-white" />
                  </div>
                  <h2 className="text-xl font-bold text-gray-900 dark:text-white">
                    Weekly Progress
                  </h2>
                </div>
                <span className="text-sm text-gray-600 dark:text-gray-400">
                  {stats.weekProgress}/7 days
                </span>
              </div>

              <Progress value={(stats.weekProgress / 7) * 100} className="h-3 mb-4" />

              <div className="grid grid-cols-7 gap-2">
                {['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'].map((day, index) => (
                  <div
                    key={day}
                    className={`aspect-square rounded-lg flex flex-col items-center justify-center ${
                      index < stats.weekProgress
                        ? 'bg-gradient-to-br from-green-400 to-teal-500 text-white'
                        : 'bg-gray-100 dark:bg-gray-800 text-gray-400'
                    }`}
                  >
                    <span className="text-xs font-medium">{day}</span>
                    {index < stats.weekProgress && (
                      <div className="w-2 h-2 rounded-full bg-white mt-1"></div>
                    )}
                  </div>
                ))}
              </div>
            </Card>

            <Card className="p-6 glass-card bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              <div className="flex items-start justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold mb-2">
                    Ready for your workout?
                  </h3>
                  <p className="text-blue-100 mb-4">
                    AI-generated plan tailored to your {user.fitnessGoal.replace('_', ' ')} goal
                  </p>
                </div>
                <Clock className="w-8 h-8 text-blue-100" />
              </div>

              <Button
                onClick={handleGeneratePlan}
                disabled={loading}
                className="bg-white text-blue-600 hover:bg-blue-50 font-semibold"
              >
                {loading ? 'Generating...' : 'Generate Today\'s Plan'}
                <ArrowRight className="w-4 h-4 ml-2" />
              </Button>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="space-y-4"
          >
            <h2 className="text-xl font-bold text-gray-900 dark:text-white flex items-center gap-2">
              <Zap className="w-5 h-5 text-yellow-500" />
              Quick Actions
            </h2>

            {quickActions.map((action, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 + index * 0.1 }}
              >
                <Card
                  onClick={action.action}
                  className="p-5 glass-card cursor-pointer hover:scale-105 transition-transform"
                >
                  <div className="flex items-start gap-4">
                    <div className={`p-3 rounded-xl bg-gradient-to-br ${action.color} text-white`}>
                      {action.icon}
                    </div>
                    <div className="flex-1">
                      <h3 className="font-semibold text-gray-900 dark:text-white mb-1">
                        {action.title}
                      </h3>
                      <p className="text-sm text-gray-600 dark:text-gray-400">
                        {action.description}
                      </p>
                    </div>
                    <ArrowRight className="w-5 h-5 text-gray-400" />
                  </div>
                </Card>
              </motion.div>
            ))}

            {!user.isPro && (
              <Card className="p-5 glass-card bg-gradient-to-br from-yellow-400 to-orange-500 text-white">
                <Trophy className="w-8 h-8 mb-3" />
                <h3 className="font-bold text-lg mb-2">Upgrade to Pro</h3>
                <p className="text-sm text-yellow-50 mb-4">
                  Unlock AI camera tracking, custom meal plans, and advanced analytics
                </p>
                <Button
                  onClick={() => router.push('/upgrade')}
                  className="w-full bg-white text-orange-600 hover:bg-yellow-50"
                >
                  Learn More
                </Button>
              </Card>
            )}
          </motion.div>
        </div>
      </div>
    </DashboardLayout>
  );
}

"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/DashboardLayout';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { LineChart, Line, BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import { 
  TrendingUp, 
  Trophy, 
  Flame, 
  Dumbbell,
  Award,
  Zap,
  Star,
  Target
} from 'lucide-react';
import { storage } from '@/lib/storage';
import { Badge as BadgeType } from '@/types/fitness';

export default function ProgressPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [progressData, setProgressData] = useState<any[]>([]);
  const [badges, setBadges] = useState<BadgeType[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }

    const progress = storage.getProgress();
    const chartData = progress.slice(-7).map(p => ({
      date: new Date(p.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' }),
      calories: p.caloriesBurned,
      workouts: p.workoutsCompleted,
      weight: p.weight,
    }));
    setProgressData(chartData);

    const currentBadges: BadgeType[] = [
      {
        id: '1',
        name: 'First Workout',
        description: 'Complete your first workout',
        icon: '🎯',
        requirement: { type: 'workouts', value: 1 },
        unlockedAt: progress.length > 0 ? new Date() : undefined,
      },
      {
        id: '2',
        name: '7-Day Streak',
        description: 'Workout for 7 days straight',
        icon: '🔥',
        requirement: { type: 'streak', value: 7 },
        unlockedAt: progress.some(p => p.streak >= 7) ? new Date() : undefined,
      },
      {
        id: '3',
        name: 'Calorie Burner',
        description: 'Burn 1000 calories',
        icon: '💪',
        requirement: { type: 'calories', value: 1000 },
        unlockedAt: progress.reduce((acc, p) => acc + p.caloriesBurned, 0) >= 1000 ? new Date() : undefined,
      },
      {
        id: '4',
        name: 'Dedicated',
        description: 'Complete 10 workouts',
        icon: '🏆',
        requirement: { type: 'workouts', value: 10 },
        unlockedAt: progress.reduce((acc, p) => acc + p.workoutsCompleted, 0) >= 10 ? new Date() : undefined,
      },
      {
        id: '5',
        name: 'Consistency King',
        description: 'Maintain a 30-day streak',
        icon: '👑',
        requirement: { type: 'streak', value: 30 },
        unlockedAt: progress.some(p => p.streak >= 30) ? new Date() : undefined,
      },
      {
        id: '6',
        name: 'Beast Mode',
        description: 'Burn 5000 calories total',
        icon: '⚡',
        requirement: { type: 'calories', value: 5000 },
        unlockedAt: progress.reduce((acc, p) => acc + p.caloriesBurned, 0) >= 5000 ? new Date() : undefined,
      },
    ];
    setBadges(currentBadges);
  }, [isAuthenticated, router]);

  const totalStats = {
    workouts: storage.getWorkoutPlans().filter(w => w.completed).length,
    calories: storage.getProgress().reduce((acc, p) => acc + p.caloriesBurned, 0),
    streak: storage.getProgress().length > 0 ? storage.getProgress()[storage.getProgress().length - 1].streak : 0,
    badges: badges.filter(b => b.unlockedAt).length,
  };

  const stats = [
    {
      icon: <Dumbbell className="w-6 h-6" />,
      label: 'Total Workouts',
      value: totalStats.workouts,
      color: 'from-blue-500 to-purple-600',
    },
    {
      icon: <Flame className="w-6 h-6" />,
      label: 'Calories Burned',
      value: totalStats.calories,
      color: 'from-orange-400 to-red-500',
    },
    {
      icon: <Zap className="w-6 h-6" />,
      label: 'Current Streak',
      value: `${totalStats.streak} days`,
      color: 'from-yellow-400 to-orange-500',
    },
    {
      icon: <Trophy className="w-6 h-6" />,
      label: 'Badges Earned',
      value: `${totalStats.badges}/${badges.length}`,
      color: 'from-green-400 to-teal-500',
    },
  ];

  return (
    <DashboardLayout activePage="progress">
      <div className="max-w-7xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
            Your Progress
          </h1>
          <p className="text-gray-600 dark:text-gray-400">
            Track your fitness journey and achievements
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, index) => (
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

        <div className="grid lg:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="p-6 glass-card">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <Flame className="w-5 h-5 text-orange-500" />
                Calories Burned
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <BarChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                  <XAxis dataKey="date" stroke="#6B7280" fontSize={12} />
                  <YAxis stroke="#6B7280" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17, 24, 39, 0.9)',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                  <Bar dataKey="calories" fill="url(#caloriesGradient)" radius={[8, 8, 0, 0]} />
                  <defs>
                    <linearGradient id="caloriesGradient" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#F97316" />
                      <stop offset="100%" stopColor="#EF4444" />
                    </linearGradient>
                  </defs>
                </BarChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
          >
            <Card className="p-6 glass-card">
              <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                Weight Progress
              </h3>
              <ResponsiveContainer width="100%" height={300}>
                <LineChart data={progressData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.2} />
                  <XAxis dataKey="date" stroke="#6B7280" fontSize={12} />
                  <YAxis stroke="#6B7280" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: 'rgba(17, 24, 39, 0.9)',
                      border: 'none',
                      borderRadius: '8px',
                      color: '#fff',
                    }}
                  />
                  <Line
                    type="monotone"
                    dataKey="weight"
                    stroke="#3B82F6"
                    strokeWidth={3}
                    dot={{ fill: '#3B82F6', r: 5 }}
                    activeDot={{ r: 7 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </Card>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Card className="p-6 glass-card">
            <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-6 flex items-center gap-2">
              <Trophy className="w-5 h-5 text-yellow-500" />
              Achievements
            </h3>

            <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4">
              {badges.map((badge, index) => (
                <motion.div
                  key={badge.id}
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: index * 0.05 }}
                  className={`relative p-6 rounded-xl text-center transition-all ${
                    badge.unlockedAt
                      ? 'bg-gradient-to-br from-yellow-400 to-orange-500 text-white scale-105 animate-glow'
                      : 'bg-gray-100 dark:bg-gray-800 text-gray-400 opacity-50'
                  }`}
                >
                  <div className="text-4xl mb-2">{badge.icon}</div>
                  <h4 className="font-bold text-sm mb-1">{badge.name}</h4>
                  <p className={`text-xs ${badge.unlockedAt ? 'text-yellow-50' : 'text-gray-500 dark:text-gray-600'}`}>
                    {badge.description}
                  </p>
                  {badge.unlockedAt && (
                    <div className="absolute -top-2 -right-2">
                      <div className="w-6 h-6 rounded-full bg-green-500 flex items-center justify-center">
                        <Award className="w-4 h-4 text-white" />
                      </div>
                    </div>
                  )}
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>

        {!user?.isPro && (
          <Card className="p-6 glass-card bg-gradient-to-br from-blue-500 to-purple-600 text-white">
            <div className="flex items-start gap-4">
              <Star className="w-8 h-8" />
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Unlock Advanced Analytics</h3>
                <p className="text-blue-50 mb-4">
                  Get detailed performance metrics, body composition tracking, and personalized insights
                </p>
                <button
                  onClick={() => router.push('/upgrade')}
                  className="px-6 py-2 bg-white text-blue-600 rounded-lg font-semibold hover:bg-blue-50 transition-colors"
                >
                  Upgrade to Pro
                </button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}

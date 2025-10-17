"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/DashboardLayout';
import { motion } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Apple, 
  Flame, 
  Clock, 
  ShoppingCart,
  ChefHat,
  Download,
  CheckCircle2
} from 'lucide-react';
import { storage } from '@/lib/storage';
import { MealPlan, Meal } from '@/types/fitness';
import { toast } from 'sonner';

export default function NutritionPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [mealPlan, setMealPlan] = useState<MealPlan | null>(null);
  const [groceryList, setGroceryList] = useState<string[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }

    const plans = storage.getMealPlans();
    if (plans.length > 0) {
      const latestPlan = plans[plans.length - 1];
      setMealPlan(latestPlan);
      
      const allIngredients = latestPlan.meals.flatMap(meal => meal.ingredients);
      const uniqueIngredients = Array.from(new Set(allIngredients));
      setGroceryList(uniqueIngredients);
    }
  }, [isAuthenticated, router]);

  const handleDownloadGroceryList = () => {
    if (!user?.isPro) {
      toast.error('Grocery list is a Pro feature');
      router.push('/upgrade');
      return;
    }

    const text = `FitVerse AI - Grocery List\n\n${groceryList.map((item, i) => `${i + 1}. ${item}`).join('\n')}`;
    const blob = new Blob([text], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'grocery-list.txt';
    a.click();
    toast.success('Grocery list downloaded!');
  };

  const mealTypeColors = {
    breakfast: 'from-yellow-400 to-orange-500',
    lunch: 'from-green-400 to-teal-500',
    dinner: 'from-blue-500 to-purple-600',
    snack: 'from-pink-400 to-rose-500',
  };

  const mealTypeIcons = {
    breakfast: '🌅',
    lunch: '🌞',
    dinner: '🌙',
    snack: '🍎',
  };

  if (!mealPlan) {
    return (
      <DashboardLayout activePage="nutrition">
        <div className="max-w-4xl mx-auto text-center py-16">
          <Apple className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            No meal plan yet
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Generate your personalized nutrition plan
          </p>
          <Button
            onClick={() => router.push('/dashboard')}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
          >
            Go to Dashboard
          </Button>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activePage="nutrition">
      <div className="max-w-6xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Today's Meal Plan
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Personalized nutrition for your {user?.fitnessGoal.replace('_', ' ')} goal
              </p>
            </div>

            <Button
              onClick={handleDownloadGroceryList}
              variant="outline"
              className="gap-2"
            >
              <ShoppingCart className="w-4 h-4" />
              Grocery List
              {!user?.isPro && <Badge className="ml-2 bg-yellow-500">Pro</Badge>}
            </Button>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mb-8">
            <Card className="p-4 glass-card">
              <div className="flex items-center gap-2 mb-1">
                <Flame className="w-4 h-4 text-orange-500" />
                <span className="text-sm text-gray-600 dark:text-gray-400">Calories</span>
              </div>
              <p className="text-2xl font-bold text-gray-900 dark:text-white">
                {mealPlan.totalCalories}
              </p>
            </Card>

            <Card className="p-4 glass-card">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm text-gray-600 dark:text-gray-400">Protein</span>
              </div>
              <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                {mealPlan.totalProtein}g
              </p>
            </Card>

            <Card className="p-4 glass-card">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm text-gray-600 dark:text-gray-400">Carbs</span>
              </div>
              <p className="text-2xl font-bold text-green-600 dark:text-green-400">
                {mealPlan.totalCarbs}g
              </p>
            </Card>

            <Card className="p-4 glass-card">
              <div className="flex items-center gap-2 mb-1">
                <span className="text-sm text-gray-600 dark:text-gray-400">Fats</span>
              </div>
              <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                {mealPlan.totalFats}g
              </p>
            </Card>
          </div>
        </motion.div>

        <div className="grid gap-6">
          {mealPlan.meals.map((meal, index) => (
            <motion.div
              key={meal.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden glass-card">
                <div className={`h-2 bg-gradient-to-r ${mealTypeColors[meal.type]}`}></div>
                
                <div className="p-6">
                  <div className="flex items-start justify-between mb-4">
                    <div className="flex items-center gap-3">
                      <div className={`p-3 rounded-xl bg-gradient-to-br ${mealTypeColors[meal.type]} text-white text-2xl`}>
                        {mealTypeIcons[meal.type]}
                      </div>
                      <div>
                        <Badge variant="outline" className="mb-2 capitalize">
                          {meal.type}
                        </Badge>
                        <h3 className="text-2xl font-bold text-gray-900 dark:text-white">
                          {meal.name}
                        </h3>
                      </div>
                    </div>

                    <div className="flex items-center gap-2 text-gray-600 dark:text-gray-400">
                      <Clock className="w-4 h-4" />
                      <span className="text-sm font-medium">{meal.prepTime} min</span>
                    </div>
                  </div>

                  <div className="grid grid-cols-4 gap-3 mb-6">
                    <div className="text-center p-3 rounded-lg bg-orange-50 dark:bg-orange-950">
                      <p className="text-lg font-bold text-orange-600 dark:text-orange-400">
                        {meal.calories}
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">cal</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-blue-50 dark:bg-blue-950">
                      <p className="text-lg font-bold text-blue-600 dark:text-blue-400">
                        {meal.protein}g
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">protein</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-green-50 dark:bg-green-950">
                      <p className="text-lg font-bold text-green-600 dark:text-green-400">
                        {meal.carbs}g
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">carbs</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-purple-50 dark:bg-purple-950">
                      <p className="text-lg font-bold text-purple-600 dark:text-purple-400">
                        {meal.fats}g
                      </p>
                      <p className="text-xs text-gray-600 dark:text-gray-400">fats</p>
                    </div>
                  </div>

                  <div className="grid md:grid-cols-2 gap-6">
                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <ShoppingCart className="w-4 h-4 text-blue-500" />
                        Ingredients
                      </h4>
                      <ul className="space-y-2">
                        {meal.ingredients.map((ingredient, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <CheckCircle2 className="w-4 h-4 text-green-500 mt-0.5" />
                            {ingredient}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div>
                      <h4 className="font-semibold text-gray-900 dark:text-white mb-3 flex items-center gap-2">
                        <ChefHat className="w-4 h-4 text-blue-500" />
                        Instructions
                      </h4>
                      <ol className="space-y-2">
                        {meal.instructions.map((instruction, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                            <span className="font-semibold text-blue-600 dark:text-blue-400">{i + 1}.</span>
                            {instruction}
                          </li>
                        ))}
                      </ol>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {!user?.isPro && (
          <Card className="p-6 glass-card bg-gradient-to-br from-yellow-400 to-orange-500 text-white">
            <div className="flex items-start gap-4">
              <ShoppingCart className="w-8 h-8" />
              <div className="flex-1">
                <h3 className="text-xl font-bold mb-2">Unlock Custom Meal Plans</h3>
                <p className="text-yellow-50 mb-4">
                  Get weekly meal plans tailored to your preferences, automated grocery lists, and recipe variations
                </p>
                <Button
                  onClick={() => router.push('/upgrade')}
                  className="bg-white text-orange-600 hover:bg-yellow-50"
                >
                  Upgrade to Pro
                </Button>
              </div>
            </div>
          </Card>
        )}
      </div>
    </DashboardLayout>
  );
}

"use client";

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { DashboardLayout } from '@/components/DashboardLayout';
import { motion, AnimatePresence } from 'framer-motion';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { 
  Dumbbell, 
  Play, 
  CheckCircle2, 
  Clock, 
  Flame,
  RotateCcw,
  ChevronRight,
  Target,
  TrendingUp
} from 'lucide-react';
import { storage } from '@/lib/storage';
import { WorkoutPlan, Exercise } from '@/types/fitness';
import { toast } from 'sonner';

export default function WorkoutsPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [workouts, setWorkouts] = useState<WorkoutPlan[]>([]);
  const [selectedWorkout, setSelectedWorkout] = useState<WorkoutPlan | null>(null);
  const [activeExercise, setActiveExercise] = useState(0);
  const [isResting, setIsResting] = useState(false);
  const [restTimer, setRestTimer] = useState(0);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }

    const plans = storage.getWorkoutPlans();
    setWorkouts(plans);
    
    if (plans.length > 0 && !selectedWorkout) {
      setSelectedWorkout(plans[plans.length - 1]);
    }
  }, [isAuthenticated, router, selectedWorkout]);

  useEffect(() => {
    if (isResting && restTimer > 0) {
      const timer = setTimeout(() => setRestTimer(restTimer - 1), 1000);
      return () => clearTimeout(timer);
    } else if (restTimer === 0 && isResting) {
      setIsResting(false);
      toast.success('Rest complete! Ready for next set');
    }
  }, [isResting, restTimer]);

  const handleCompleteSet = (exercise: Exercise) => {
    setIsResting(true);
    setRestTimer(exercise.restTime);
    toast.success(`Set complete! Rest for ${exercise.restTime}s`);
  };

  const handleCompleteWorkout = () => {
    if (!selectedWorkout) return;

    const updatedWorkout = { ...selectedWorkout, completed: true, completedAt: new Date() };
    const allWorkouts = storage.getWorkoutPlans();
    const updated = allWorkouts.map(w => w.id === selectedWorkout.id ? updatedWorkout : w);
    storage.setWorkoutPlans(updated);

    const progress = storage.getProgress();
    const today = new Date().toISOString().split('T')[0];
    const lastEntry = progress[progress.length - 1];
    const streak = lastEntry && lastEntry.date === today ? lastEntry.streak : (lastEntry?.streak || 0) + 1;

    storage.addProgress({
      id: `progress-${Date.now()}`,
      userId: user?.id || '',
      date: today,
      weight: user?.weight || 0,
      caloriesBurned: selectedWorkout.caloriesBurn,
      workoutsCompleted: 1,
      streak,
    });

    toast.success('🎉 Workout completed! Great job!');
    router.push('/dashboard');
  };

  const difficultyColors = {
    beginner: 'bg-green-100 text-green-800 dark:bg-green-900 dark:text-green-200',
    intermediate: 'bg-yellow-100 text-yellow-800 dark:bg-yellow-900 dark:text-yellow-200',
    advanced: 'bg-red-100 text-red-800 dark:bg-red-900 dark:text-red-200',
  };

  if (!selectedWorkout) {
    return (
      <DashboardLayout activePage="workouts">
        <div className="max-w-4xl mx-auto text-center py-16">
          <Dumbbell className="w-16 h-16 mx-auto text-gray-400 mb-4" />
          <h2 className="text-2xl font-bold text-gray-900 dark:text-white mb-2">
            No workouts yet
          </h2>
          <p className="text-gray-600 dark:text-gray-400 mb-6">
            Generate your first AI-powered workout plan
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
    <DashboardLayout activePage="workouts">
      <div className="max-w-6xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                Today's Workout
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                {selectedWorkout.dayOfWeek} • {selectedWorkout.exercises.length} exercises
              </p>
            </div>

            {selectedWorkout.completed && (
              <Badge className="bg-green-500 text-white">
                <CheckCircle2 className="w-4 h-4 mr-2" />
                Completed
              </Badge>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
            <Card className="p-4 glass-card">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-blue-500 to-purple-600">
                  <Clock className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Duration</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {selectedWorkout.totalDuration} min
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4 glass-card">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-orange-400 to-red-500">
                  <Flame className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Calories</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    ~{selectedWorkout.caloriesBurn}
                  </p>
                </div>
              </div>
            </Card>

            <Card className="p-4 glass-card">
              <div className="flex items-center gap-3">
                <div className="p-2 rounded-lg bg-gradient-to-br from-green-400 to-teal-500">
                  <Target className="w-5 h-5 text-white" />
                </div>
                <div>
                  <p className="text-sm text-gray-600 dark:text-gray-400">Exercises</p>
                  <p className="text-lg font-bold text-gray-900 dark:text-white">
                    {selectedWorkout.exercises.length}
                  </p>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            <AnimatePresence mode="wait">
              {selectedWorkout.exercises.map((exercise, index) => (
                <motion.div
                  key={exercise.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: 20 }}
                  transition={{ delay: index * 0.1 }}
                >
                  <Card className={`p-6 glass-card ${activeExercise === index ? 'ring-2 ring-blue-500' : ''}`}>
                    <div className="flex items-start justify-between mb-4">
                      <div className="flex-1">
                        <div className="flex items-center gap-3 mb-2">
                          <span className="text-2xl font-bold text-gray-400">#{index + 1}</span>
                          <h3 className="text-xl font-bold text-gray-900 dark:text-white">
                            {exercise.name}
                          </h3>
                        </div>
                        <div className="flex flex-wrap gap-2 mb-3">
                          <Badge className={difficultyColors[exercise.difficulty]}>
                            {exercise.difficulty}
                          </Badge>
                          {exercise.targetMuscles.map((muscle) => (
                            <Badge key={muscle} variant="outline">
                              {muscle}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button
                        onClick={() => setActiveExercise(index)}
                        variant={activeExercise === index ? "default" : "outline"}
                        size="sm"
                      >
                        {activeExercise === index ? (
                          <>
                            <Play className="w-4 h-4 mr-2" />
                            Active
                          </>
                        ) : (
                          'Select'
                        )}
                      </Button>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-4">
                      <div className="text-center p-3 rounded-lg bg-blue-50 dark:bg-blue-950">
                        <p className="text-2xl font-bold text-blue-600 dark:text-blue-400">
                          {exercise.sets}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Sets</p>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-purple-50 dark:bg-purple-950">
                        <p className="text-2xl font-bold text-purple-600 dark:text-purple-400">
                          {exercise.reps}
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Reps</p>
                      </div>
                      <div className="text-center p-3 rounded-lg bg-orange-50 dark:bg-orange-950">
                        <p className="text-2xl font-bold text-orange-600 dark:text-orange-400">
                          {exercise.restTime}s
                        </p>
                        <p className="text-xs text-gray-600 dark:text-gray-400">Rest</p>
                      </div>
                    </div>

                    {activeExercise === index && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="space-y-3"
                      >
                        <div className="border-t pt-4">
                          <h4 className="font-semibold text-gray-900 dark:text-white mb-2">
                            Instructions:
                          </h4>
                          <ol className="space-y-2">
                            {exercise.instructions.map((instruction, i) => (
                              <li key={i} className="flex items-start gap-2 text-sm text-gray-600 dark:text-gray-400">
                                <span className="font-semibold text-blue-600">{i + 1}.</span>
                                {instruction}
                              </li>
                            ))}
                          </ol>
                        </div>

                        <Button
                          onClick={() => handleCompleteSet(exercise)}
                          disabled={isResting}
                          className="w-full bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white"
                        >
                          {isResting ? (
                            <>
                              <RotateCcw className="w-4 h-4 mr-2 animate-spin" />
                              Resting ({restTimer}s)
                            </>
                          ) : (
                            <>
                              <CheckCircle2 className="w-4 h-4 mr-2" />
                              Complete Set
                            </>
                          )}
                        </Button>
                      </motion.div>
                    )}
                  </Card>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>

          <div className="space-y-4">
            <Card className="p-5 glass-card sticky top-24">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <TrendingUp className="w-5 h-5 text-blue-500" />
                Workout Progress
              </h3>

              <div className="space-y-3 mb-6">
                {selectedWorkout.exercises.map((exercise, index) => (
                  <div
                    key={exercise.id}
                    className={`flex items-center gap-3 p-3 rounded-lg transition-all ${
                      activeExercise === index
                        ? 'bg-blue-50 dark:bg-blue-950 border-2 border-blue-500'
                        : 'bg-gray-50 dark:bg-gray-800'
                    }`}
                  >
                    <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                      activeExercise > index
                        ? 'bg-green-500 text-white'
                        : activeExercise === index
                        ? 'bg-blue-500 text-white'
                        : 'bg-gray-300 dark:bg-gray-700 text-gray-600'
                    }`}>
                      {activeExercise > index ? (
                        <CheckCircle2 className="w-4 h-4" />
                      ) : (
                        <span className="text-sm font-bold">{index + 1}</span>
                      )}
                    </div>
                    <span className="text-sm font-medium text-gray-900 dark:text-white flex-1">
                      {exercise.name}
                    </span>
                    {activeExercise === index && (
                      <ChevronRight className="w-4 h-4 text-blue-500" />
                    )}
                  </div>
                ))}
              </div>

              <Button
                onClick={handleCompleteWorkout}
                disabled={selectedWorkout.completed}
                className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
              >
                {selectedWorkout.completed ? (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Completed
                  </>
                ) : (
                  <>
                    <CheckCircle2 className="w-4 h-4 mr-2" />
                    Complete Workout
                  </>
                )}
              </Button>

              {!user?.isPro && (
                <div className="mt-4 p-4 rounded-lg bg-gradient-to-br from-yellow-400 to-orange-500 text-white">
                  <p className="text-sm font-medium mb-2">Pro Feature</p>
                  <p className="text-xs text-yellow-50">
                    Get AI camera feedback for real-time form correction
                  </p>
                </div>
              )}
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

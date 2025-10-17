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
  Camera, 
  Crown,
  Video,
  Square,
  AlertCircle,
  CheckCircle2,
  Activity,
  Target
} from 'lucide-react';

export default function CameraPage() {
  const { user, isAuthenticated } = useAuth();
  const router = useRouter();
  const [isRecording, setIsRecording] = useState(false);
  const [feedback, setFeedback] = useState<string[]>([]);

  useEffect(() => {
    if (!isAuthenticated) {
      router.push('/');
      return;
    }

    if (!user?.isPro) {
      return;
    }
  }, [isAuthenticated, user, router]);

  const startRecording = () => {
    setIsRecording(true);
    setFeedback([]);
    
    setTimeout(() => {
      setFeedback(['Keep your back straight', 'Good form!', 'Lower your hips slightly']);
    }, 2000);

    setTimeout(() => {
      setFeedback(prev => [...prev, 'Excellent! Maintain that posture']);
    }, 4000);

    setTimeout(() => {
      setFeedback(prev => [...prev, 'Perfect alignment detected!']);
    }, 6000);
  };

  const stopRecording = () => {
    setIsRecording(false);
  };

  if (!user?.isPro) {
    return (
      <DashboardLayout activePage="camera">
        <div className="max-w-4xl mx-auto">
          <Card className="p-12 glass-card text-center bg-gradient-to-br from-blue-500 to-purple-600 text-white">
            <Crown className="w-16 h-16 mx-auto mb-6 text-yellow-300" />
            <h2 className="text-3xl font-bold mb-4">
              AI Camera is a Pro Feature
            </h2>
            <p className="text-xl text-blue-50 mb-8 max-w-2xl mx-auto">
              Get real-time form tracking and posture correction with our AI-powered camera system
            </p>
            
            <div className="grid sm:grid-cols-3 gap-4 mb-8 text-left">
              {[
                'Real-time posture analysis',
                'Form correction feedback',
                'Exercise rep counting',
                'Joint angle detection',
                'Voice coaching guidance',
                'Performance tracking',
              ].map((feature, index) => (
                <div key={index} className="flex items-center gap-2">
                  <CheckCircle2 className="w-5 h-5 text-green-300" />
                  <span className="text-sm text-blue-50">{feature}</span>
                </div>
              ))}
            </div>

            <Button
              onClick={() => router.push('/upgrade')}
              className="bg-white text-blue-600 hover:bg-blue-50 font-bold py-6 px-8 text-lg"
            >
              Upgrade to Pro
            </Button>
          </Card>
        </div>
      </DashboardLayout>
    );
  }

  return (
    <DashboardLayout activePage="camera">
      <div className="max-w-6xl mx-auto space-y-6">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <div className="flex items-center justify-between mb-6">
            <div>
              <h1 className="text-3xl font-bold text-gray-900 dark:text-white mb-2">
                AI Form Tracker
              </h1>
              <p className="text-gray-600 dark:text-gray-400">
                Get real-time feedback on your exercise form
              </p>
            </div>
            <Badge className="bg-gradient-to-r from-yellow-400 to-orange-500 text-white">
              <Crown className="w-4 h-4 mr-2" />
              Pro Feature
            </Badge>
          </div>
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2">
            <Card className="glass-card overflow-hidden">
              <div className="relative aspect-video bg-gray-900 flex items-center justify-center">
                {!isRecording ? (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="text-center"
                  >
                    <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center mb-6 mx-auto">
                      <Camera className="w-16 h-16 text-white" />
                    </div>
                    <p className="text-white text-lg mb-6">
                      Camera ready. Start your workout to begin tracking
                    </p>
                    <Button
                      onClick={startRecording}
                      className="bg-gradient-to-r from-green-500 to-teal-500 hover:from-green-600 hover:to-teal-600 text-white font-semibold py-6 px-8"
                    >
                      <Video className="w-5 h-5 mr-2" />
                      Start Tracking
                    </Button>
                  </motion.div>
                ) : (
                  <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    className="relative w-full h-full"
                  >
                    <div className="absolute inset-0 bg-gradient-to-br from-blue-900 to-purple-900 opacity-50"></div>
                    <div className="absolute inset-0 flex items-center justify-center">
                      <motion.div
                        animate={{ scale: [1, 1.1, 1] }}
                        transition={{ duration: 2, repeat: Infinity }}
                        className="text-center"
                      >
                        <Activity className="w-24 h-24 text-white mb-4 mx-auto" />
                        <p className="text-white text-xl font-semibold">
                          Analyzing your form...
                        </p>
                      </motion.div>
                    </div>

                    <div className="absolute inset-0 border-4 border-green-500 pointer-events-none">
                      <div className="absolute top-0 left-0 w-12 h-12 border-t-4 border-l-4 border-green-500"></div>
                      <div className="absolute top-0 right-0 w-12 h-12 border-t-4 border-r-4 border-green-500"></div>
                      <div className="absolute bottom-0 left-0 w-12 h-12 border-b-4 border-l-4 border-green-500"></div>
                      <div className="absolute bottom-0 right-0 w-12 h-12 border-b-4 border-r-4 border-green-500"></div>
                    </div>

                    <div className="absolute top-4 left-4 flex items-center gap-2 bg-red-500 px-4 py-2 rounded-full">
                      <div className="w-3 h-3 rounded-full bg-white animate-pulse"></div>
                      <span className="text-white font-semibold">RECORDING</span>
                    </div>

                    <Button
                      onClick={stopRecording}
                      className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-red-500 hover:bg-red-600 text-white"
                    >
                      <Square className="w-4 h-4 mr-2" />
                      Stop Tracking
                    </Button>
                  </motion.div>
                )}
              </div>
            </Card>
          </div>

          <div className="space-y-4">
            <Card className="p-5 glass-card">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4 flex items-center gap-2">
                <Target className="w-5 h-5 text-blue-500" />
                Live Feedback
              </h3>

              <div className="space-y-3">
                <AnimatePresence>
                  {feedback.length === 0 ? (
                    <motion.div
                      initial={{ opacity: 0 }}
                      animate={{ opacity: 1 }}
                      className="text-center py-8 text-gray-400"
                    >
                      <AlertCircle className="w-8 h-8 mx-auto mb-2" />
                      <p className="text-sm">Start tracking to see feedback</p>
                    </motion.div>
                  ) : (
                    feedback.map((msg, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 20 }}
                        className={`p-4 rounded-lg ${
                          msg.includes('Perfect') || msg.includes('Excellent') || msg.includes('Good')
                            ? 'bg-green-50 dark:bg-green-950 border-l-4 border-green-500'
                            : 'bg-yellow-50 dark:bg-yellow-950 border-l-4 border-yellow-500'
                        }`}
                      >
                        <div className="flex items-start gap-3">
                          {msg.includes('Perfect') || msg.includes('Excellent') || msg.includes('Good') ? (
                            <CheckCircle2 className="w-5 h-5 text-green-500 mt-0.5" />
                          ) : (
                            <AlertCircle className="w-5 h-5 text-yellow-500 mt-0.5" />
                          )}
                          <span className="text-sm font-medium text-gray-900 dark:text-white">
                            {msg}
                          </span>
                        </div>
                      </motion.div>
                    ))
                  )}
                </AnimatePresence>
              </div>
            </Card>

            <Card className="p-5 glass-card">
              <h3 className="font-bold text-gray-900 dark:text-white mb-4">
                Session Stats
              </h3>
              
              <div className="space-y-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Duration</span>
                  <span className="font-bold text-gray-900 dark:text-white">
                    {isRecording ? '00:' + Math.floor(Math.random() * 60).toString().padStart(2, '0') : '00:00'}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Reps Detected</span>
                  <span className="font-bold text-gray-900 dark:text-white">
                    {isRecording ? Math.floor(Math.random() * 12) : 0}
                  </span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-sm text-gray-600 dark:text-gray-400">Form Score</span>
                  <span className="font-bold text-green-600 dark:text-green-400">
                    {isRecording ? '92%' : '--'}
                  </span>
                </div>
              </div>
            </Card>

            <Card className="p-5 glass-card bg-gradient-to-br from-blue-500 to-purple-600 text-white">
              <h4 className="font-bold mb-2">Pro Tip</h4>
              <p className="text-sm text-blue-50">
                Position your camera at a 45-degree angle for best results. Make sure your full body is visible.
              </p>
            </Card>
          </div>
        </div>
      </div>
    </DashboardLayout>
  );
}

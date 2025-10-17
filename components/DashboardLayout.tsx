"use client";

import { ReactNode, useState } from 'react';
import { useRouter } from 'next/navigation';
import { useAuth } from '@/contexts/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';
import { Button } from './ui/button';
import { 
  Dumbbell, 
  Home, 
  TrendingUp, 
  UtensilsCrossed, 
  Camera, 
  Crown,
  LogOut,
  Menu,
  X,
  User
} from 'lucide-react';

interface DashboardLayoutProps {
  children: ReactNode;
  activePage?: string;
}

export function DashboardLayout({ children, activePage = 'dashboard' }: DashboardLayoutProps) {
  const { user, logout } = useAuth();
  const router = useRouter();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home, href: '/dashboard' },
    { id: 'workouts', label: 'Workouts', icon: Dumbbell, href: '/workouts' },
    { id: 'nutrition', label: 'Nutrition', icon: UtensilsCrossed, href: '/nutrition' },
    { id: 'progress', label: 'Progress', icon: TrendingUp, href: '/progress' },
    { id: 'camera', label: 'AI Camera', icon: Camera, href: '/camera', premium: true },
  ];

  const handleLogout = () => {
    logout();
    router.push('/');
  };

  return (
    <div className="min-h-screen relative">
      <motion.nav 
        className="glass-card border-b border-white/10 sticky top-0 z-50 backdrop-blur-2xl"
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ type: "spring", stiffness: 100 }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-blue-500/10 via-purple-600/10 to-pink-500/10 animate-gradient opacity-50"></div>
        <div className="container mx-auto px-4 relative z-10">
          <div className="flex items-center justify-between h-16">
            <motion.div 
              className="flex items-center gap-2"
              whileHover={{ scale: 1.05 }}
            >
              <motion.div 
                className="p-2 rounded-lg bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 animate-gradient shadow-lg"
                whileHover={{ rotate: 5 }}
                transition={{ type: "spring", stiffness: 300 }}
              >
                <Dumbbell className="w-5 h-5 text-white" />
              </motion.div>
              <span className="text-xl font-bold text-gradient-animate">FitVerse AI</span>
            </motion.div>

            <div className="hidden md:flex items-center gap-4">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <motion.button
                    key={item.id}
                    onClick={() => router.push(item.href)}
                    className={`flex items-center gap-2 px-4 py-2 rounded-lg transition-all relative overflow-hidden ${
                      activePage === item.id
                        ? 'bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white'
                        : 'text-gray-300 hover:bg-white/5'
                    }`}
                    whileHover={{ scale: 1.05, y: -2 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    {activePage === item.id && (
                      <motion.div
                        className="absolute inset-0 bg-gradient-to-r from-pink-500 via-purple-600 to-blue-500"
                        layoutId="activeTab"
                        transition={{ type: "spring", stiffness: 300, damping: 30 }}
                      />
                    )}
                    <Icon className="w-4 h-4 relative z-10" />
                    <span className="font-medium relative z-10">{item.label}</span>
                    {item.premium && !user?.isPro && (
                      <motion.div
                        animate={{ rotate: [0, 10, -10, 0] }}
                        transition={{ duration: 2, repeat: Infinity }}
                      >
                        <Crown className="w-3 h-3 text-yellow-400 relative z-10" />
                      </motion.div>
                    )}
                  </motion.button>
                );
              })}
            </div>

            <div className="hidden md:flex items-center gap-4">
              {!user?.isPro && (
                <motion.div
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  animate={{ 
                    boxShadow: [
                      "0 0 20px rgba(234, 179, 8, 0.3)",
                      "0 0 40px rgba(234, 179, 8, 0.6)",
                      "0 0 20px rgba(234, 179, 8, 0.3)",
                    ]
                  }}
                  transition={{ duration: 2, repeat: Infinity }}
                >
                  <Button
                    onClick={() => router.push('/upgrade')}
                    className="bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 hover:from-yellow-600 hover:via-orange-600 hover:to-red-600 text-white animate-gradient shadow-lg"
                  >
                    <Crown className="w-4 h-4 mr-2" />
                    Upgrade to Pro
                  </Button>
                </motion.div>
              )}
              
              <motion.div 
                className="flex items-center gap-3 px-4 py-2 rounded-lg glass-card border border-white/10"
                whileHover={{ scale: 1.05 }}
              >
                <motion.div 
                  className="w-8 h-8 rounded-full bg-gradient-to-br from-blue-500 via-purple-600 to-pink-500 flex items-center justify-center animate-gradient"
                  whileHover={{ rotate: 360 }}
                  transition={{ duration: 0.6 }}
                >
                  <User className="w-4 h-4 text-white" />
                </motion.div>
                <span className="font-medium text-white">
                  {user?.name}
                </span>
              </motion.div>

              <motion.div whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}>
                <Button variant="ghost" onClick={handleLogout} className="text-gray-300 hover:text-white">
                  <LogOut className="w-4 h-4" />
                </Button>
              </motion.div>
            </div>

            <motion.button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="md:hidden p-2 text-white"
              whileTap={{ scale: 0.9 }}
            >
              {mobileMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </motion.button>
          </div>
        </div>

        <AnimatePresence>
          {mobileMenuOpen && (
            <motion.div
              initial={{ opacity: 0, height: 0 }}
              animate={{ opacity: 1, height: 'auto' }}
              exit={{ opacity: 0, height: 0 }}
              transition={{ duration: 0.3 }}
              className="md:hidden border-t border-white/10 glass-card"
            >
              <div className="container mx-auto px-4 py-4 space-y-2">
                {menuItems.map((item, index) => {
                  const Icon = item.icon;
                  return (
                    <motion.button
                      key={item.id}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: index * 0.1 }}
                      onClick={() => {
                        router.push(item.href);
                        setMobileMenuOpen(false);
                      }}
                      className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-all ${
                        activePage === item.id
                          ? 'bg-gradient-to-r from-blue-500 via-purple-600 to-pink-500 text-white'
                          : 'text-gray-300 hover:bg-white/5'
                      }`}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Icon className="w-5 h-5" />
                      <span className="font-medium">{item.label}</span>
                      {item.premium && !user?.isPro && (
                        <Crown className="w-4 h-4 text-yellow-400 ml-auto" />
                      )}
                    </motion.button>
                  );
                })}

                {!user?.isPro && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: menuItems.length * 0.1 }}
                  >
                    <Button
                      onClick={() => {
                        router.push('/upgrade');
                        setMobileMenuOpen(false);
                      }}
                      className="w-full bg-gradient-to-r from-yellow-500 via-orange-500 to-red-500 hover:from-yellow-600 hover:via-orange-600 hover:to-red-600 text-white animate-gradient"
                    >
                      <Crown className="w-4 h-4 mr-2" />
                      Upgrade to Pro
                    </Button>
                  </motion.div>
                )}

                <Button
                  variant="ghost"
                  onClick={handleLogout}
                  className="w-full justify-start text-gray-300 hover:text-white"
                >
                  <LogOut className="w-5 h-5 mr-3" />
                  Logout
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </motion.nav>

      <motion.main 
        className="container mx-auto px-4 py-8 relative z-10"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
      >
        {children}
      </motion.main>
    </div>
  );
}

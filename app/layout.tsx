import './globals.css';
import type { Metadata } from 'next';
import { Inter } from 'next/font/google';
import { AuthProvider } from '@/contexts/AuthContext';
import { Toaster } from '@/components/ui/sonner';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter' });

export const metadata: Metadata = {
  title: 'FitVerse AI - Your Personal AI Fitness Coach',
  description: 'AI-powered personalized workouts, meal plans, and real-time fitness coaching',
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className="dark">
      <body className={inter.className}>
        <div className="fixed inset-0 gradient-mesh-2 opacity-40 pointer-events-none"></div>
        <div className="fixed inset-0 particles-bg opacity-30 pointer-events-none"></div>
        <AuthProvider>
          <div className="relative z-10">
            {children}
          </div>
          <Toaster position="top-center" richColors />
        </AuthProvider>
        <script src="https://cdn.jsdelivr.net/gh/IdeavoAI/ideavo-scripts@latest/scripts/ideavo.min.js"></script>
      </body>
    </html>
  );
}

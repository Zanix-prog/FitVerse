# FitVerse AI - Professional AI-Powered Fitness App

A **premium, dark-themed** fitness application featuring AI-powered workout plans, personalized nutrition, real-time form tracking, and comprehensive progress analytics with **Hollywood-quality animations** and **3-color gradients**.

## 🌟 Features

### Core Features (MVP)

#### 🎯 Smart Onboarding
- Multi-step onboarding flow with smooth animations
- Collects user data: age, gender, height, weight
- Fitness goal selection (lose weight, build muscle, stay fit, improve endurance)
- Equipment availability tracking
- Beautiful gradient UI with glassmorphism effects

#### 💪 AI Workout Planner
- AI-generated daily workouts tailored to user goals
- Detailed exercise cards with sets, reps, and rest times
- Step-by-step instructions for each exercise
- Real-time workout tracking with active exercise highlighting
- Rest timer between sets
- Progress visualization
- Workout completion tracking with calorie burn estimates

#### 🍎 Meal & Nutrition Planner
- AI-generated daily meal plans
- Breakfast, lunch, dinner, and snack suggestions
- Macro tracking (calories, protein, carbs, fats)
- Detailed ingredients and cooking instructions
- Prep time for each meal
- Grocery list generator (Pro feature)

#### 📊 Progress Dashboard
- Interactive charts for calories burned and weight tracking
- Achievement badge system
- Workout streak tracking
- Weekly progress visualization
- Motivational statistics and insights

#### 📹 AI Camera Feedback (Pro)
- Real-time form tracking prototype UI
- Live feedback display
- Session statistics
- Rep counting simulation
- Form score tracking

#### 💎 Monetization System
- **Free Plan**: Basic workouts, limited meal plans, progress tracking
- **Pro Plan ($9.99/month or $79/year)**:
  - Unlimited AI workout plans
  - Custom weekly meal plans
  - AI camera tracking
  - Advanced analytics
  - Grocery list generator
  - Priority support

## 🎨 Design Features

### Advanced Dark Theme
- **Color Scheme**: Dark navy to indigo base with vibrant 3-color gradients
- **3-Color Gradients**: Blue → Purple → Pink for premium feel
- **Glassmorphism 2.0**: Ultra-blur frosted glass with neon borders
- **Gradient Mesh Backgrounds**: Multiple radial gradient layers
- **Particle Effects**: Animated starfield background
- **Mobile-First**: Fully responsive with 60fps animations

### Advanced Animation System
- **Gradient Flow**: 8s infinite gradient movement
- **Glow Effects**: Pulsing neon shadows (3s cycle)
- **Float Animation**: Vertical floating motion (6s)
- **Pulse Glow**: Expanding ring effects
- **Shimmer**: Scanning light overlays
- **Border Flow**: Animated gradient borders
- **Text Gradients**: Animated rainbow text
- **Spring Physics**: Natural Framer Motion interactions

### Interactive Elements
- Scale + rotate on hover
- Card lift animations (translateY + scale)
- Icon wobble effects
- Stagger list entrances
- Smooth page transitions
- Tab switch animations with layoutId
- Button press feedback

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React 18, TypeScript
- **Styling**: Tailwind CSS, shadcn/ui components
- **Animations**: Framer Motion
- **Charts**: Recharts
- **Icons**: Lucide React
- **State Management**: React Context API
- **Storage**: LocalStorage (MVP)
- **AI Integration**: OpenAI API (optional, falls back to mock data)
- **Payments**: Stripe (configured, demo mode in MVP)

## 🚀 Getting Started

### Prerequisites
- Node.js 18+ or Bun
- Git

### Installation

1. Clone the repository:
```bash
git clone <your-repo-url>
cd fitverse-ai
```

2. Install dependencies:
```bash
bun install
```

3. Create a `.env` file (optional for AI features):
```env
# Optional - App works with mock data if not provided
OPENAI_API_KEY=your_openai_api_key_here
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_pk_here
STRIPE_SECRET_KEY=your_stripe_sk_here
```

4. Run the development server:
```bash
bun run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

## 📱 User Flow

1. **Landing Page**: Sign up or log in
2. **Onboarding**: Complete 4-step profile setup
3. **Dashboard**: View stats and generate plans
4. **Workouts**: Follow AI-generated workout plans
5. **Nutrition**: Access personalized meal plans
6. **Progress**: Track achievements and analytics
7. **AI Camera**: (Pro) Real-time form feedback
8. **Upgrade**: Subscribe to Pro features

## 🔐 Environment Variables

Visit `/env-check` to see required environment variables and setup instructions.

### Required for AI Features (Optional)
- `OPENAI_API_KEY`: For AI-generated workouts and meal plans
- `NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY`: For payment processing
- `STRIPE_SECRET_KEY`: For server-side payment handling

**Note**: App functions fully with mock data if API keys are not provided.

## 📦 Project Structure

```
app/
├── camera/         # AI form tracking page
├── dashboard/      # Main dashboard
├── nutrition/      # Meal plans
├── onboarding/     # User setup flow
├── progress/       # Analytics and badges
├── upgrade/        # Pro subscription
├── workouts/       # Exercise plans
└── globals.css     # Global styles

components/
├── ui/             # shadcn/ui components
└── DashboardLayout.tsx

contexts/
└── AuthContext.tsx # Authentication state

lib/
├── ai-service.ts   # AI generation logic
├── env-config.ts   # Environment validation
├── storage.ts      # LocalStorage utilities
└── utils.ts        # Helper functions

types/
└── fitness.ts      # TypeScript interfaces
```

## 🎯 Features Breakdown

### Free Plan
✅ Basic workout plans  
✅ Limited meal suggestions  
✅ Progress tracking  
✅ Up to 3 workouts per week  

### Pro Plan ($9.99/month or $79/year)
✅ Unlimited AI workout plans  
✅ Custom weekly meal plans  
✅ AI camera form tracking  
✅ Real-time posture feedback  
✅ Advanced analytics & insights  
✅ Achievement badges & rewards  
✅ AI voice coaching (UI ready)  
✅ Grocery list generator  
✅ Offline workout access  
✅ Priority support  

## 🔮 Future Enhancements (Post-MVP)

- [ ] Social challenges & leaderboards
- [ ] Wearable device integration (Fitbit, Apple Watch)
- [ ] AI voice coach with multiple voices
- [ ] Video exercise demonstrations
- [ ] Community features
- [ ] Workout sharing
- [ ] Recipe variations
- [ ] Meal photo logging
- [ ] Real camera integration for pose detection
- [ ] Progressive Web App (PWA)

## 🎨 Design Philosophy

**Professional, Not Gamified**
- No neon colors or cartoon effects
- Realistic visuals and imagery
- Trustworthy, modern aesthetic
- Subtle animations that enhance UX
- Clean typography and spacing
- Premium feel throughout

## 📊 Performance

- Optimized build with Next.js 14
- Code splitting for faster loads
- Lazy loading of components
- Optimized images and assets
- Smooth 60fps animations
- Mobile-optimized performance

## 🤝 Contributing

This is an MVP project. Contributions are welcome!

## 📄 License

MIT License - feel free to use this project for learning or commercial purposes.

## 🙏 Acknowledgments

- shadcn/ui for the component library
- Lucide for beautiful icons
- Recharts for data visualization
- Framer Motion for smooth animations
- Next.js team for the amazing framework

---

## 🎬 Visual Experience

### Advanced Dark Theme
- **Background**: Animated gradient mesh with particle effects
- **3-Color Gradients**: Blue → Purple → Pink everywhere
- **Glassmorphism**: 24px backdrop blur, 60% transparency
- **Neon Borders**: Subtle multi-color glow effects

### Premium Animations
- ✨ **Glow**: Pulsing neon shadows (3s cycle)
- 🌊 **Gradient Flow**: Moving gradients (8s infinite)
- 🎈 **Float**: Smooth vertical motion (6s)
- 💫 **Shimmer**: Scanning light effects
- 🎯 **Spring Physics**: Natural Framer Motion
- 🎪 **Stagger Entrances**: Sequential reveals
- 🎨 **Text Gradients**: Animated rainbow text
- ⚡ **60 FPS**: Butter-smooth on all devices

### See DESIGN.md for complete animation system documentation

---

Built with ❤️ using Next.js, TypeScript, Tailwind CSS, and Framer Motion  
**Theme**: Dark gradients with advanced animations for a premium, futuristic experience

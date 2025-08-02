# Valis - AI-Powered Software Builder

Transform your ideas into functional software with the power of AI. Build websites, tools, and SaaS applications in minutes, not hours.

![Valis Screenshot](https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=Valis+AI+Builder)

## ✨ Features

### 🤖 Autonomous AI Builder Chat
- **ChatGPT-style Interface**: Intuitive chat bubbles with streaming responses
- **Markdown Support**: Rich text formatting with syntax highlighting
- **Real-time Streaming**: Live AI responses with typing indicators
- **Multi-step Pipeline**: Automated project generation workflow

### 🎨 Modern UI/UX
- **Manus AI Inspired**: Minimalist, Gen Z-friendly design
- **Dark Theme First**: Sleek violet/cyan color scheme
- **Responsive Design**: Mobile-first approach with smooth animations
- **Framer Motion**: Fluid animations and transitions

### 🚀 Core Functionality
- **Project Management**: Create, track, and organize AI-generated projects
- **Prompt Library**: Curated templates for quick project starts
- **Credits System**: Usage tracking with subscription tiers
- **Referrals Program**: Earn credits by inviting friends

### 🛠️ Tech Stack
- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS + Custom Components
- **UI Components**: Radix UI + ShadCN
- **State Management**: Zustand
- **Animations**: Framer Motion
- **AI Integration**: OpenRouter API
- **Authentication**: Clerk (configured)
- **Database**: Supabase (configured)
- **Payments**: Stripe (configured)

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- npm or yarn
- Git

### Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd valis
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   ```bash
   cp .env.local.example .env.local
   ```
   
   Update `.env.local` with your API keys:
   ```env
   # OpenRouter API (Required for AI features)
   OPENROUTER_API_KEY=your_openrouter_api_key_here
   
   # Clerk Authentication (Optional - mock user included)
   NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_key_here
   CLERK_SECRET_KEY=your_clerk_secret_here
   
   # Supabase Database (Optional - local storage fallback)
   NEXT_PUBLIC_SUPABASE_URL=your_supabase_url_here
   NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_key_here
   
   # Stripe Payments (Optional)
   NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_key_here
   STRIPE_SECRET_KEY=your_stripe_secret_here
   ```

4. **Start the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🎯 Usage

### Getting Started
1. **Home Dashboard**: Overview of projects, credits, and quick actions
2. **AI Builder**: Start a new project by describing your idea
3. **Projects**: Manage and track your generated projects
4. **Prompt Library**: Browse templates for common project types

### Creating Your First Project
1. Click "Start Building" or navigate to AI Builder
2. Describe your project idea in natural language
3. Watch as AI generates your project step-by-step
4. Download, preview, or export to GitHub when complete

### Example Prompts
- "Build a fitness tracker app with React and TypeScript"
- "Create a landing page for my AI startup with pricing tiers"
- "Make a todo app with dark mode and local storage"
- "Build a SaaS dashboard with user authentication and billing"

## 🏗️ Project Structure

```
valis/
├── src/
│   ├── app/                 # Next.js App Router
│   │   ├── globals.css      # Global styles
│   │   ├── layout.tsx       # Root layout
│   │   └── page.tsx         # Main application
│   ├── components/          # React components
│   │   ├── chat/           # Chat interface components
│   │   ├── layout/         # Layout components
│   │   ├── ui/             # Reusable UI components
│   │   └── views/          # Page view components
│   ├── lib/                # Utility functions
│   │   ├── openrouter.ts   # AI API client
│   │   └── utils.ts        # Helper functions
│   └── store/              # State management
│       └── useStore.ts     # Zustand store
├── public/                 # Static assets
├── .env.local             # Environment variables
└── README.md              # This file
```

## 🔧 Configuration

### OpenRouter API Setup
1. Sign up at [OpenRouter.ai](https://openrouter.ai)
2. Get your API key from the dashboard
3. Add it to your `.env.local` file
4. The app supports multiple AI models with fallback options

### Optional Integrations
- **Clerk**: User authentication and management
- **Supabase**: Database for projects and user data
- **Stripe**: Payment processing for credits and subscriptions

## 🎨 Customization

### Brand Colors
The app uses a custom color palette defined in `tailwind.config.ts`:
- **Primary**: Violet (#8B5CF6)
- **Secondary**: Neon Cyan (#22D3EE)
- **Background**: Dark (#111111)
- **Surface**: Dark Gray (#1A1A1A)

### Adding New Views
1. Create a new component in `src/components/views/`
2. Add the route to the sidebar navigation
3. Include it in the main page router

### Custom Prompt Templates
Edit `src/components/views/PromptLibrary.tsx` to add your own templates:
```typescript
const promptTemplates = [
  {
    id: 'custom-1',
    title: 'Your Template',
    description: 'Template description',
    category: 'startup',
    prompt: 'Your detailed prompt here...',
    tags: ['tag1', 'tag2'],
    featured: true
  }
]
```

## 🚦 Development Status

### ✅ Completed Features
- [x] Next.js 15 setup with TypeScript
- [x] Tailwind CSS + Custom design system
- [x] Zustand state management
- [x] Manus-style sidebar navigation
- [x] Chat interface with streaming
- [x] Project management system
- [x] Prompt library with templates
- [x] Responsive mobile design

### 🚧 In Progress
- [ ] OpenRouter AI integration
- [ ] Multi-step build pipeline
- [ ] Real code generation
- [ ] Download/export functionality

### 📋 Planned Features
- [ ] Clerk authentication integration
- [ ] Supabase database schema
- [ ] Stripe payment system
- [ ] GitHub integration
- [ ] Vercel deployment setup
- [ ] Real-time collaboration
- [ ] Advanced prompt engineering

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- Inspired by [Manus AI](https://manus.ai) for UI/UX design
- Built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/)
- AI powered by [OpenRouter](https://openrouter.ai/)
- Icons by [Lucide](https://lucide.dev/)

---

**Made with ❤️ by the Valis Team**

Transform your ideas into reality with the power of AI. Start building today!

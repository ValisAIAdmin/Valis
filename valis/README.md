# Valis - AI-Powered Software Builder

A complete Next.js 15 application that replicates Manus AI's look and functionality exactly. Transform your ideas into functional software with the power of AI.

![Valis Demo](https://via.placeholder.com/800x400/8B5CF6/FFFFFF?text=Valis+AI+Builder)

## ✨ Features

### 🤖 **AI-Powered Chat Builder**
- **Streaming Chat Interface**: Real-time AI responses with OpenRouter API
- **Markdown Support**: Rich text formatting with syntax highlighting
- **Project Management**: Automatic project creation and message history
- **Credit System**: Usage tracking with 1,500 free credits

### 🎨 **Manus AI-Inspired Design**
- **Dark Theme**: Exact color scheme (#111111 background, #8B5CF6 accent)
- **Responsive Layout**: Mobile-first design with smooth animations
- **Collapsible Sidebar**: Animated navigation with tooltips
- **Modern UI**: Satoshi/Inter fonts with Radix UI components

### 🔐 **Complete Authentication**
- **Clerk Integration**: Secure sign-in/sign-up with social providers
- **Protected Routes**: Middleware-based route protection
- **User Management**: Profile management and settings

### 🗄️ **Database & Backend**
- **Prisma ORM**: Type-safe database operations
- **Supabase**: PostgreSQL database with real-time features
- **API Routes**: RESTful endpoints for chat, projects, and users
- **Referral System**: Built-in referral tracking and rewards

## 🚀 Quick Start

### Prerequisites
- Node.js 18+ 
- PostgreSQL database (or Supabase account)
- Clerk account for authentication
- OpenRouter API key

### 1. Clone and Install

```bash
git clone <your-repo-url>
cd valis
npm install
```

### 2. Environment Setup

Create `.env.local` file with your API keys:

```env
# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_clerk_publishable_key_here
CLERK_SECRET_KEY=sk_test_your_clerk_secret_key_here

# Supabase Database
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE=your_supabase_service_role_key_here
SUPABASE_ANON_KEY=your_supabase_anon_key_here

# OpenRouter AI API
OPENROUTER_API_KEY=AIzaSyABcRRjAv7quZUxHKAj_mvAJn59TL14FMI

# Stripe (Optional)
STRIPE_SECRET_KEY=sk_test_your_stripe_secret_key_here
STRIPE_WEBHOOK_SECRET=whsec_your_stripe_webhook_secret_here

# Database Connection
DATABASE_URL="postgresql://username:password@localhost:5432/valis?schema=public"

# App Configuration
NEXT_PUBLIC_APP_URL=http://localhost:3000
```

### 3. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (for development)
npm run db:push

# OR run migrations (for production)
npm run db:migrate

# Optional: Open Prisma Studio
npm run db:studio
```

### 4. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000) to see your application.

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router)
- **Language**: TypeScript
- **Database**: PostgreSQL with Prisma ORM
- **Authentication**: Clerk
- **Styling**: Tailwind CSS + Radix UI
- **AI**: OpenRouter API
- **Animations**: Framer Motion
- **Deployment**: Vercel-ready

## 📁 Project Structure

```
valis/
├── prisma/
│   └── schema.prisma          # Database schema
├── src/
│   ├── app/
│   │   ├── (auth)/           # Authentication pages
│   │   ├── api/              # API routes
│   │   ├── dashboard/        # Protected dashboard pages
│   │   ├── globals.css       # Global styles
│   │   ├── layout.tsx        # Root layout
│   │   └── page.tsx          # Landing page
│   ├── components/
│   │   ├── chat/            # Chat components
│   │   ├── layout/          # Layout components
│   │   └── ui/              # Reusable UI components
│   └── lib/
│       ├── db.ts            # Prisma client
│       ├── openrouter.ts    # AI API client
│       ├── supabase.ts      # Supabase client
│       └── utils.ts         # Utility functions
├── middleware.ts             # Route protection
├── .env.local               # Environment variables
└── README.md               # This file
```

## 🔧 API Endpoints

### Authentication
- `GET/POST /api/user` - User management
- Protected by Clerk middleware

### Chat
- `POST /api/chat` - Streaming AI chat completions
- Integrates with OpenRouter API
- Deducts credits automatically

### Projects
- `GET /api/projects` - Fetch user projects
- `POST /api/projects` - Create new project

## 🎨 Design System

### Colors
```css
--background: #111111
--surface: #1A1A1A
--surface-hover: #2A2A2A
--primary: #8B5CF6 (Violet)
--secondary: #22D3EE (Cyan)
--border: #333333
```

### Typography
- **Primary**: Satoshi (via Fontshare)
- **Fallback**: Inter (Google Fonts)
- **Weights**: 300, 400, 500, 600, 700

### Components
- **Buttons**: Multiple variants with hover states
- **Cards**: Rounded corners with subtle borders
- **Inputs**: Dark theme with focus states
- **Tooltips**: Radix UI with custom styling

## 🚀 Deployment

### Vercel (Recommended)

1. **Connect your repository** to Vercel
2. **Set environment variables** in Vercel dashboard
3. **Deploy** - Vercel will handle the build automatically

```bash
# Build for production
npm run build

# Start production server
npm start
```

### Database Migration

For production deployment:

```bash
# Run migrations
npm run db:migrate

# Generate Prisma client
npm run db:generate
```

## 🔐 Authentication Setup

### Clerk Configuration

1. **Create Clerk Application**
   - Go to [clerk.com](https://clerk.com)
   - Create new application
   - Copy API keys to `.env.local`

2. **Configure Redirect URLs**
   - Sign-in URL: `/sign-in`
   - Sign-up URL: `/sign-up`
   - After sign-in: `/dashboard`
   - After sign-up: `/dashboard`

3. **Social Providers** (Optional)
   - Enable Google, GitHub, Discord
   - Configure OAuth settings

## 🤖 AI Integration

### OpenRouter Setup

1. **Get API Key**
   - Visit [openrouter.ai](https://openrouter.ai)
   - Create account and generate API key
   - Add to `.env.local`

2. **Model Selection**
   - Default: `openai/gpt-3.5-turbo`
   - Fallback: `anthropic/claude-3-haiku`
   - Configurable in `/src/lib/openrouter.ts`

3. **Credit System**
   - 1 credit per AI message
   - Automatic deduction
   - User balance tracking

## 🗄️ Database Schema

### User Model
```prisma
model User {
  id        String   @id @default(cuid())
  clerkId   String   @unique
  email     String   @unique
  credits   Int      @default(1500)
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  projects  Project[]
  referrals Referral[]
}
```

### Project Model
```prisma
model Project {
  id        String   @id @default(cuid())
  userId    String
  title     String
  messages  Json     @default("[]")
  createdAt DateTime @default(now())
  updatedAt DateTime @updatedAt
  
  user User @relation(fields: [userId], references: [id])
}
```

### Referral Model
```prisma
model Referral {
  id         String   @id @default(cuid())
  userId     String
  referredBy String
  createdAt  DateTime @default(now())
  
  user     User @relation("UserReferrals", fields: [userId], references: [id])
  referrer User @relation("ReferredUser", fields: [referredBy], references: [id])
}
```

## 🎯 Features Roadmap

### ✅ Completed
- [x] Next.js 15 setup with App Router
- [x] Clerk authentication integration
- [x] Prisma database schema
- [x] OpenRouter AI streaming chat
- [x] Manus AI-style UI/UX
- [x] Responsive sidebar navigation
- [x] Project management system
- [x] Credit tracking system
- [x] Referral system foundation

### 🚧 In Progress
- [ ] Real code generation
- [ ] Project export functionality
- [ ] Stripe payment integration
- [ ] Email notifications

### 📋 Planned
- [ ] GitHub integration
- [ ] Advanced AI models
- [ ] Team collaboration
- [ ] API access
- [ ] Mobile app

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **Manus AI** - Design inspiration
- **Clerk** - Authentication solution
- **OpenRouter** - AI API aggregation
- **Vercel** - Deployment platform
- **Supabase** - Database and backend services

---

**Built with ❤️ using Next.js 15, TypeScript, and modern web technologies.**

Start building your AI-powered applications today! 🚀

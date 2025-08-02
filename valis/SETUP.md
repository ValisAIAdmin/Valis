# Valis Setup Instructions

## 🚀 Complete Setup Guide

### 1. Prerequisites
- Node.js 18+ installed
- Git installed
- A code editor (VS Code recommended)

### 2. Clone and Install Dependencies

```bash
git clone <your-repo-url>
cd valis
npm install
```

### 3. Environment Variables Setup

Copy the `.env.local` file and update with your actual API keys:

#### Required Services:

**Clerk (Authentication)**
1. Go to [clerk.com](https://clerk.com)
2. Create a new application
3. Copy the Publishable Key and Secret Key
4. Update `.env.local`:
```env
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=pk_test_your_actual_key_here
CLERK_SECRET_KEY=sk_test_your_actual_key_here
```

**Supabase (Database)**
1. Go to [supabase.com](https://supabase.com)
2. Create a new project
3. Go to Settings > API
4. Copy URL, anon key, and service role key
5. Update `.env.local`:
```env
SUPABASE_URL=https://your-project.supabase.co
SUPABASE_SERVICE_ROLE=your_actual_service_role_key
SUPABASE_ANON_KEY=your_actual_anon_key
DATABASE_URL="postgresql://postgres:your_password@db.your_project.supabase.co:5432/postgres"
```

**OpenRouter (AI API)**
- The API key is already provided: `AIzaSyABcRRjAv7quZUxHKAj_mvAJn59TL14FMI`
- Or get your own at [openrouter.ai](https://openrouter.ai)

### 4. Database Setup

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database (for development)
npm run db:push

# Optional: View your database
npm run db:studio
```

### 5. Start Development Server

```bash
npm run dev
```

Visit [http://localhost:3000](http://localhost:3000)

## 🔧 Configuration Details

### Clerk Configuration
In your Clerk dashboard:
- **Sign-in URL**: `/sign-in`
- **Sign-up URL**: `/sign-up`
- **After sign-in**: `/dashboard`
- **After sign-up**: `/dashboard`

### Supabase Configuration
The Prisma schema will automatically create the required tables:
- `users` - User accounts with credits
- `projects` - AI-generated projects
- `referrals` - Referral tracking

### OpenRouter Models
Default models configured:
- Primary: `openai/gpt-3.5-turbo`
- Fallback: `openai/gpt-4o-mini`

## 🚀 Deployment

### Vercel (Recommended)
1. Connect your GitHub repository to Vercel
2. Add all environment variables in Vercel dashboard
3. Deploy automatically

### Environment Variables for Production
Make sure to set all these in your deployment platform:
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `SUPABASE_URL`
- `SUPABASE_SERVICE_ROLE`
- `SUPABASE_ANON_KEY`
- `DATABASE_URL`
- `OPENROUTER_API_KEY`
- `NEXT_PUBLIC_APP_URL`

## 🎯 Features Available

✅ **Working Features:**
- Complete authentication with Clerk
- AI chat with OpenRouter API streaming
- Manus AI-inspired dark theme UI
- Responsive sidebar navigation
- Project management system
- Credit tracking (1,500 free credits)
- Referral system foundation
- Database integration with Prisma

🚧 **Ready for Extension:**
- Stripe payment integration
- Real code generation
- GitHub integration
- Project export functionality

## 🛠️ Development Commands

```bash
# Development
npm run dev              # Start dev server
npm run build           # Build for production
npm run start           # Start production server

# Database
npm run db:generate     # Generate Prisma client
npm run db:push         # Push schema to database
npm run db:migrate      # Run database migrations
npm run db:studio       # Open Prisma Studio

# Code Quality
npm run lint            # Run ESLint
```

## 🎨 Customization

### Colors
Edit `tailwind.config.ts` to customize the color scheme:
```typescript
colors: {
  primary: { DEFAULT: "#8B5CF6" },    // Violet
  secondary: { DEFAULT: "#22D3EE" },  // Cyan
  background: "#111111",              // Dark background
  surface: "#1A1A1A",                // Card background
}
```

### AI Models
Edit `src/lib/openrouter.ts` to change AI models:
```typescript
const defaultModel = "openai/gpt-4o-mini"  // Change model here
```

### Credits System
Edit the credit cost in `src/app/api/chat/route.ts`:
```typescript
if (user.credits < 1) {  // Change credit cost here
```

## 🐛 Troubleshooting

### Build Issues
If you encounter build errors:
1. Make sure all environment variables are set
2. Run `npm run db:generate` before building
3. Check that all API keys are valid

### Authentication Issues
1. Verify Clerk keys are correct
2. Check redirect URLs in Clerk dashboard
3. Ensure domain is added to allowed origins

### Database Issues
1. Verify Supabase connection string
2. Run `npm run db:push` to sync schema
3. Check database permissions

## 📞 Support

If you encounter issues:
1. Check the console for error messages
2. Verify all environment variables are set correctly
3. Ensure all required services are properly configured
4. Check the GitHub repository for updates

---

**Your Valis AI Builder is ready! Start building amazing projects with AI! 🚀**
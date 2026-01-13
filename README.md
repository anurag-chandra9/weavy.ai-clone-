# Weavy AI Clone - Visual Workflow Builder

A pixel-perfect clone of Weavy.ai's workflow builder, focused on LLM workflows with visual node-based editing.

## 🚀 Features

- **Visual Workflow Builder**: Drag-and-drop interface with React Flow
- **LLM Integration**: Google Gemini Pro/Vision support
- **Node Types**: Text, Image, and LLM nodes with proper type validation
- **Real-time Execution**: Run AI workflows and see results inline
- **Persistence**: Save/load workflows with PostgreSQL + Prisma
- **Authentication**: Secure user management with Clerk
- **Type Safety**: End-to-end TypeScript with strict mode
- **Modern Stack**: Next.js 14, tRPC, Zustand, shadcn/ui

## 🛠 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript (strict mode)
- **Database**: PostgreSQL + Prisma ORM
- **Auth**: Clerk
- **API**: tRPC with TanStack Query
- **Canvas**: React Flow
- **State**: Zustand
- **Validation**: Zod
- **UI**: shadcn/ui + Tailwind CSS
- **LLM**: Google Generative AI (Gemini)

## 🏗 Setup Instructions

### 1. Environment Variables

Create a `.env` file with:

```env
# Database
DATABASE_URL="postgresql://username:password@localhost:5432/weavy_clone?schema=public"

# Clerk Authentication
NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY=your_clerk_publishable_key
CLERK_SECRET_KEY=your_clerk_secret_key

# Google AI
GOOGLE_API_KEY=your_google_api_key
```

### 2. Database Setup

```bash
# Install dependencies
npm install

# Setup database
npx prisma migrate dev --name init
npx prisma generate
```

### 3. Get API Keys

**Clerk**: Sign up at [clerk.com](https://clerk.com) and create a new application
**Google AI**: Get API key from [Google AI Studio](https://makersuite.google.com/app/apikey)

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) to see the application.

## 🎯 Sample Workflow

The app includes a pre-built "Product Listing Generator" workflow that demonstrates:

1. **Input Chaining**: System prompt → User message → Images → LLM
2. **DAG Structure**: Multiple output branches from single LLM node
3. **Real Execution**: Actual Gemini API calls with results

## 🔧 Key Components

### Node Types

- **Text Node**: Editable text content with output handle
- **Image Node**: Multi-image upload with preview
- **LLM Node**: Gemini execution with inline result display

### Features

- **Connection Validation**: Type-safe node connections
- **Keyboard Shortcuts**: Undo (Cmd+Z), Redo (Cmd+Shift+Z), Delete
- **Export/Import**: JSON workflow persistence
- **Responsive Design**: Works on different screen sizes

## 🏛 Architecture

```
src/
├── app/                 # Next.js app router
├── components/          # React components
│   ├── nodes/          # Custom React Flow nodes
│   └── ui/             # shadcn/ui components
├── hooks/              # Custom React hooks
├── lib/                # Utilities and configurations
├── server/             # tRPC server setup
└── store/              # Zustand state management
```

## 🚀 Deployment

Deploy to Vercel:

```bash
# Build and deploy
npm run build
vercel --prod
```

Make sure to set environment variables in Vercel dashboard.

## 📝 License

MIT License - feel free to use this project as a reference or starting point for your own workflow builders.
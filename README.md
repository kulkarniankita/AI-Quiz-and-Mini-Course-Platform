# AI Quiz App and Mini Course Platform

This project is sponsored by [Supabase](https://dub.sh/x3brLkR) - check them out!

A Next.js app with two examples:

1. **AI Quiz** - Generates AI-powered quizzes using OpenAI and stores data with Supabase
2. **Mark as Complete Course Platform** - A mini course platform with optimistic UI for marking lessons as complete

## Prerequisites

- Node.js 18+
- An [OpenAI](https://platform.openai.com) API key
- A [Supabase](https://dub.sh/x3brLkR) account and project

## Getting Started

### 1. Clone the repo

```bash
git clone <repo-url>
cd ai-quiz
```

### 2. Install dependencies

```bash
npm install
```

### 3. Set up environment variables

Copy the example env file and fill in your keys:

```bash
cp .env.example .env.local
```

```
OPENAI_API_KEY=your-openai-api-key
NEXT_PUBLIC_SUPABASE_URL=your-supabase-project-url
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=your-supabase-publishable-key
```

### 4. Run the development server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

# Heartspace Setup Guide

## Quick Setup

Follow these steps to get Heartspace running locally:

### 1. Install Dependencies

```bash
npm install
```

### 2. Configure Environment

Create a `.env` file in the root directory:

```env
DATABASE_URL="postgresql://user:password@localhost:5432/heartspace?schema=public"
OPENAI_API_KEY="sk-your-openai-api-key"
```

**Notes:**
- Replace the DATABASE_URL with your PostgreSQL connection string
- Get your OpenAI API key from https://platform.openai.com/api-keys
- You can run the app without a database initially (localStorage will handle drafts)

### 3. Setup Database (Optional)

If you want to use the full database features:

```bash
# Generate Prisma client
npm run db:generate

# Push schema to database
npm run db:push

# (Optional) Open Prisma Studio to view data
npm run db:studio
```

### 4. Run Development Server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Features Overview

### ✅ Working Features

1. **Landing Page** - Warm welcome and overview
2. **Letter Type Selection** - Choose what to write about
3. **Writing Room** - Write with auto-save to localStorage
4. **AI Reflections** - Compassionate responses using OpenAI
5. **Healing Actions** - Gentle next steps suggestions
6. **About Page** - Values and privacy information

### 🎨 Design System

- **Colors**: Soft warm beiges (#fef9f5), sage greens (#f4f7f2)
- **Typography**: Large whitespace, gentle hierarchy
- **Animations**: Subtle fade-in and slide-in transitions
- **Tone**: Compassionate, grounded, non-performative

### 🔧 Tech Details

- **Framework**: Next.js 14 with App Router
- **Database**: Prisma + PostgreSQL
- **Styling**: TailwindCSS with custom warm color palette
- **AI**: OpenAI GPT-4 Turbo
- **State**: Zustand for client state
- **Storage**: localStorage for drafts

## Troubleshooting

### OpenAI API Issues

If reflections aren't generating:
- Check your API key is correct
- Ensure you have credits in your OpenAI account
- Check the console for error messages

### Database Connection Issues

If you get database errors:
- Verify PostgreSQL is running
- Check DATABASE_URL format
- Run `npm run db:generate` again

### LocalStorage Not Working

In some browsers, localStorage requires HTTPS. For development, you can:
- Use localhost (works without HTTPS)
- Or use the database to store sessions

## Next Steps

### Suggested Improvements

1. **User Authentication** (Optional)
   - Add NextAuth.js for sign-in
   - Allow users to save sessions to database
   - Enable session history

2. **Custom Healing Actions**
   - Let users create their own healing actions
   - Save personalized action library

3. **Reflection History**
   - Show past reflections
   - Track emotional patterns over time

4. **Export Feature**
   - Download sessions as PDF
   - Email reflections to self

Would you like me to implement any of these features?

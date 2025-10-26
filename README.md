# Heartspace

A safe, healing web app that helps users process emotions through guided writing, reflection, and gentle healing actions.

## Tech Stack

- **Next.js 14** (App Router) with TypeScript
- **TailwindCSS** for styling
- **PostgreSQL** with Prisma
- **OpenAI API** for compassionate reflections
- **Zustand** for state management
- **Local Storage** for draft auto-save

## Features

- ✍️ Guided writing with multiple letter types
- 💭 AI-generated compassionate reflections
- 🌱 Gentle healing action suggestions
- 🔒 Privacy-first design with local storage
- 💾 Optional session saving to database
- 🎨 Warm, calming UI with gentle animations

## Getting Started

### Prerequisites

- Node.js 18+ installed
- PostgreSQL database running
- OpenAI API key

### Installation

1. Clone the repository and install dependencies:
```bash
npm install
```

2. Create a `.env` file in the root directory:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/heartspace?schema=public"
OPENAI_API_KEY="your-openai-api-key-here"
```

3. Set up the database:
```bash
npx prisma generate
npx prisma db push
```

4. Run the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
src/
├── app/
│   ├── (marketing)/    # Static pages (landing, about)
│   ├── write/          # Letter type selection
│   ├── session/[id]/   # Writing room + reflection + healing
│   └── layout.tsx
├── components/
│   ├── ui/             # Reusable UI components
│   └── nav.tsx         # Navigation component
├── lib/
│   ├── prisma.ts       # Prisma client
│   ├── openai.ts       # OpenAI client
│   ├── store.ts        # Zustand store
│   ├── localStorage.ts # Draft management
│   └── utils.ts        # Utility functions
└── server/
    └── actions/        # Server actions
```

## Usage

1. **Landing Page** (`/`) - Welcome and overview
2. **Write Page** (`/write`) - Choose letter type:
   - To someone I hurt
   - To someone who hurt me
   - To my younger self
   - Free writing
3. **Session Page** (`/session/[id]`) - Write, receive reflection, choose healing actions
4. **About Page** (`/about`) - Intent, values, privacy disclaimer

## Design Principles

- **Emotional Safety First**: Warm, non-judgmental experience
- **Data Minimalism**: Collect only what's necessary
- **Gentle Guidance**: No pressure, no gamification
- **Human-Centered**: Simple, slow, and compassionate

## AI Reflection Guidelines

The AI reflection system follows these principles:
- Never judge, blame, or try to "fix"
- Validate feelings and courage
- Reflect emotions and intentions
- Offer gentle insights for self-awareness
- Keep language warm and grounded

## Contributing

This is a personal healing app. Contributions should maintain:
- Privacy and data security
- Emotional safety and compassion
- Simple, gentle user experience
- Non-performative, authentic tone

## License

Private project - All rights reserved.

## Support

For questions or concerns about emotional safety or the app's approach, please review the `/about` page or consider reaching out through appropriate channels.

---

*"You're safe to express what you truly feel."*

# Heartspace Architecture

## High-Level Flow

```
User Journey:
┌─────────────┐
│  Landing    │ → Choose to write
│   Page      │
└──────┬──────┘
       │
       ▼
┌─────────────┐
│ Write Page  │ → Select letter type
│ (Choose)    │
└──────┬──────┘
       │
       ▼
┌─────────────┐    ┌──────────────┐
│  Session    │───▶│ Auto-save    │
│ (Write)     │    │ localStorage │
└──────┬──────┘    └──────────────┘
       │
       │ [Submit]
       ▼
┌─────────────┐
│   OpenAI    │
│ Reflection  │ → AI generates compassionate response
└──────┬──────┘
       │
       ▼
┌─────────────┐
│   Healing   │ → User chooses actions (optional)
│   Actions   │
└──────┬──────┘
       │
       ▼
    Complete
```

## Component Architecture

### Pages (App Router)
- `app/page.tsx` - Landing with hero & value prop
- `app/write/page.tsx` - Letter type selection
- `app/session/[id]/page.tsx` - Writing + reflection + healing
- `app/about/page.tsx` - Values & privacy

### Components
- `Nav` - Minimal navigation
- `Button`, `Card`, `Textarea` - Reusable UI with warm styling

### State Management
- **Zustand** (`lib/store.ts`) - Client state for current session
- **localStorage** (`lib/localStorage.ts`) - Draft auto-save
- **Server Actions** - Session persistence & AI calls

### Database Layer
- **Prisma** with PostgreSQL
- Models: `User` (optional), `Session`
- Server Actions for CRUD operations

### AI Integration
- **OpenAI GPT-4** for reflections
- Thoughtful system prompts ensuring compassion
- No judgment or performative language

## Key Design Patterns

### 1. Emotional Safety First
Every component prioritizes:
- Gentle language
- No pressure messaging
- Clear privacy guarantees

### 2. Progressive Enhancement
- Works without database (localStorage)
- Optional account creation
- Graceful degradation

### 3. Server-First Architecture
- Server Components for speed
- Server Actions for API calls
- Minimal client JavaScript

### 4. Warm Design System
- Custom color palette (warm beiges, sage greens)
- Gentle animations (fade-in, slide-in)
- Large whitespace for breathability
- Friendly, grounded typography

## Data Flow Examples

### Writing a Letter
```
1. User selects letter type → creates session
2. Session stored in Zustand & localStorage
3. Auto-save on every keystroke
4. User submits → OpenAI API called
5. Reflection stored in DB (optional)
6. Healing actions displayed
```

### Privacy Considerations
```
- Drafts: localStorage (never sent to server)
- Submissions: Only sent to OpenAI for reflection
- Saved Sessions: Only if user explicitly opts in
- No tracking, no analytics, no ads
```

## Scalability Notes

Current architecture supports:
- ✅ Unlimited concurrent users (no stateful server)
- ✅ Horizontal scaling (stateless server components)
- ✅ Future auth integration (NextAuth.js ready)
- ✅ Future features (export, history, etc.)

Built with care for healing journeys. 💚

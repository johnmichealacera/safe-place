# 🚀 Quick Start

Get Heartspace running in 5 minutes:

## 1. Install & Configure

```bash
npm install
```

Create `.env`:
```env
DATABASE_URL="postgresql://user:password@localhost:5432/heartspace"
OPENAI_API_KEY="sk-your-key-here"
```

## 2. (Optional) Setup Database

```bash
npm run db:generate
npm run db:push
```

## 3. Run It!

```bash
npm run dev
```

Open http://localhost:3000 🎉

## That's It!

You can start using the app. The database setup is optional - drafts save to localStorage automatically.

---

**Troubleshooting?** See `SETUP_GUIDE.md`  
**Want to understand the structure?** See `PROJECT_SUMMARY.md`

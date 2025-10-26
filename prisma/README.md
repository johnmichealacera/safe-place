# Prisma Database Setup

This folder contains the Prisma schema and migration files.

## Quick Start

1. **Generate Prisma Client**:
   ```bash
   npm run db:generate
   ```

2. **Push schema to database**:
   ```bash
   npm run db:push
   ```

3. **Open Prisma Studio** (optional):
   ```bash
   npm run db:studio
   ```

## Schema Models

### User
- Stores user account information
- Optional: Users can use the app without creating an account

### Session
- Stores writing sessions
- Contains letter content, reflections, and metadata
- Linked to users if they create an account

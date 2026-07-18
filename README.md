# Comic AI 🎨

AI-powered comic book creator using DALL-E 3 for image generation.

## Features

✅ AI-generated character portraits
✅ Multi-panel comic editor
✅ DALL-E 3 image generation
✅ Export to PDF/PNG
✅ Multiple art styles (Noir, Graphic Novel, Cyberpunk, etc.)
✅ Character management
✅ Comic gallery

## Tech Stack

**Backend:**
- Express.js + TypeScript
- PostgreSQL + Prisma ORM
- OpenAI API (DALL-E 3)
- Sharp (image processing)

**Frontend:**
- React 18 + Next.js 14
- Zustand (state management)
- React Query (data fetching)
- Tailwind CSS
- Framer Motion (animations)

## Quick Start

### Backend

```bash
cd backend
npm install
cp .env.example .env.local
# Edit .env.local with your OpenAI API key
npx prisma migrate dev
npm run dev
```

Server runs on: `http://localhost:5000`

### Frontend

```bash
cd frontend
npm install
cp .env.example .env.local
# Make sure NEXT_PUBLIC_API_URL points to backend
npm run dev
```

App runs on: `http://localhost:3000`

## Project Structure

```
comic-ai/
├── backend/
│   ├── src/
│   │   ├── services/    (Business logic)
│   │   ├── routes/      (API endpoints)
│   │   ├── middleware/  (Error handling)
│   │   └── server.ts    (Express app)
│   ├── prisma/          (Database schema)
│   └── package.json
├── frontend/
│   ├── app/             (Next.js pages)
│   ├── components/      (React components)
│   ├── store/           (Zustand stores)
│   ├── lib/             (Utilities & API client)
│   └── package.json
└── README.md
```

## API Endpoints

### Characters
- `POST /api/characters` - Create character with AI portrait
- `GET /api/characters` - List all characters
- `GET /api/characters/:id` - Get character
- `PUT /api/characters/:id` - Update character
- `DELETE /api/characters/:id` - Delete character

### Comics
- `POST /api/comics` - Create comic
- `GET /api/comics` - List comics
- `GET /api/comics/:id` - Get comic with all pages
- `PUT /api/comics/:id` - Update comic
- `DELETE /api/comics/:id` - Delete comic
- `POST /api/comics/:id/publish` - Publish comic
- `POST /api/comics/:id/pages` - Add page

### Panels
- `POST /api/panels` - Create panel
- `GET /api/panels/:id` - Get panel
- `PUT /api/panels/:id` - Update panel
- `DELETE /api/panels/:id` - Delete panel
- `POST /api/panels/:id/generate` - Generate AI image

## Environment Setup

### Backend (.env.local)
```
DATABASE_URL=postgresql://user:password@localhost:5432/comic_ai
OPENAI_API_KEY=your-openai-key
PORT=5000
CORS_ORIGIN=http://localhost:3000
```

### Frontend (.env.local)
```
NEXT_PUBLIC_API_URL=http://localhost:5000
```

## Getting Started

1. Clone this repository
2. Set up environment variables
3. Install dependencies
4. Run database migrations
5. Start backend and frontend servers
6. Visit http://localhost:3000

## License

MIT

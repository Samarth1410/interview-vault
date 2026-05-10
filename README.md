# Interview Vault

A lightweight, responsive personal web app to store, organize, and review past interview questions for future preparation.

Built with **Next.js 16**, **Tailwind CSS**, and **MongoDB Atlas** — designed to run on Azure student credits with minimal resource usage.

## Features

- **4 Categories**: DSA, AI, Aptitude, Resume-Based
- **Full CRUD**: Add, view, search, and delete questions
- **Code Snippets**: Optional syntax-highlighted code blocks with language selection
- **Search**: Filter questions by title or content within each category
- **Responsive**: Works on mobile, tablet, laptop, and desktop
- **Serverless**: Zero backend servers — API routes run as serverless functions

## Getting Started

### 1. Clone and install

```bash
git clone <your-repo-url>
cd interview-vault
npm install
```

### 2. Set up MongoDB Atlas (Free Tier)

1. Go to mongodb.com/atlas and create a free account
2. Create a free shared cluster (M0 Sandbox)
3. Under Database Access, create a database user with a password
4. Under Network Access, add 0.0.0.0/0 (allow access from anywhere)
5. Click Connect > Drivers > Copy the connection string

### 3. Configure environment

```bash
cp .env.local.example .env.local
```

Edit .env.local and replace the placeholder with your MongoDB Atlas connection string:

```
MONGODB_URI=mongodb+srv://youruser:yourpassword@cluster0.xxxxx.mongodb.net/interview-vault?retryWrites=true&w=majority
```

### 4. Run locally

```bash
npm run dev
```

Open http://localhost:3000

## Deploy to Azure Static Web Apps

1. Push this repo to GitHub
2. Go to Azure Portal > Create Static Web App
3. Connect your GitHub repo
4. Set build config:
   - App location: /
   - Output location: .next
   - Build command: npm run build
5. Add the MONGODB_URI environment variable in Azure settings

## Project Structure

```
src/
├── app/
│   ├── layout.tsx          # Root layout + navbar
│   ├── page.tsx            # Home page (categories)
│   ├── globals.css         # Global styles + theme
│   ├── add/page.tsx        # Add question form
│   ├── category/[slug]/page.tsx  # Category question list
│   ├── question/[id]/page.tsx    # Question detail view
│   └── api/questions/
│       ├── route.ts        # GET all / POST new
│       └── [id]/route.ts   # GET / PUT / DELETE by ID
├── lib/mongodb.ts          # Database connection
└── models/Question.ts      # Mongoose schema
```

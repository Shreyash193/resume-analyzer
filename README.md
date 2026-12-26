# AI Resume Analyzer

A full-stack app that compares an uploaded PDF resume with a job description. It uses Gemini to return a match score, matched and missing skills, missing keywords, a summary, and suggestions.

## Project structure

```text
ResumeAnalyzer/
├── backend/     # Express API, PDF text extraction, Gemini analysis
└── Frontend/    # React + TypeScript + Vite app
```

## Requirements

- Node.js and npm
- A Gemini API key for resume analysis

## Run locally

Open two terminals from the project root.

### 1. Start the backend

```powershell
cd backend
npm install
```

Create `backend/.env` and add your Gemini API key:

```env
GEMINI_API_KEY=your_gemini_api_key
```

Start the API:

```powershell
npm start
```

The backend listens at `http://localhost:3000` and exposes the analysis endpoint at `POST /analyze`.

### 2. Start the frontend

In a second terminal:

```powershell
cd Frontend
npm install
```

Create `Frontend/.env.local`:

```env
VITE_API_BASE_URL=http://localhost:3000
```

Start Vite:

```powershell
npm run dev
```

Open the local URL printed by Vite, usually `http://localhost:5173`.

## Environment variables

| Variable | Used by | Description |
| --- | --- | --- |
| `GEMINI_API_KEY` | Backend | Gemini API key used to analyze resumes. Keep it private. |
| `VITE_API_BASE_URL` | Frontend | Base URL for the backend API, without a trailing slash or `/analyze`. |

Vite embeds `VITE_` variables into the frontend build. Do not put secret keys in frontend environment variables.

## Production deployment

The frontend has a `Frontend/netlify.toml` configuration for Netlify. Configure the site with:

- Base directory: `Frontend`
- Build command: `npm run build`
- Publish directory: `dist`
- Environment variable: `VITE_API_BASE_URL=https://<your-backend-domain>`

The backend can be deployed as a Node web service (for example, on Render):

- Root directory: `backend`
- Build command: `npm install`
- Start command: `npm start`
- Environment variable: `GEMINI_API_KEY`

For hosting providers that assign a port, have the backend listen on `process.env.PORT || 3000`. Set the backend CORS allowlist in `backend/index.js` to include your deployed frontend origin. After setting `VITE_API_BASE_URL`, rebuild and redeploy the frontend.

## Available frontend commands

Run these from `Frontend/`:

```powershell
npm run dev      # Start the development server
npm run build    # Type-check and create a production build in dist/
npm run preview  # Preview the production build locally
npm run lint     # Run ESLint
```

## API behavior

`POST /analyze` accepts multipart form data with:

- `resume`: a PDF file
- `jobDescription`: the job description text

On success, the API returns an `analysis` object with `matchScore`, `matchedSkills`, `missingSkills`, `missingKeywords`, `summary`, and `suggestions`.

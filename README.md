# Calculator Monorepo

A full-stack calculator application with independently deployable frontend and backend components.

## Project Structure

```
monorepo/
├── backend/          # Node.js + Express API
│   ├── server.js
│   ├── package.json
│   └── README.md
├── frontend/         # React + Vite UI
│   ├── src/
│   ├── package.json
│   └── README.md
└── README.md         # This file
```

## Architecture

The application is designed with **complete separation** between frontend and backend:

- **Backend**: REST API built with Node.js and Express
- **Frontend**: React application built with Vite
- **Communication**: Frontend consumes backend API via HTTP requests
- **Deployment**: Both can be deployed independently on different servers/domains

### Key Features

✅ **Independent Deployment**: Frontend and backend can be deployed separately
✅ **Configurable API URL**: Frontend uses environment variables to connect to any backend
✅ **CORS Enabled**: Backend accepts requests from any origin
✅ **Modern Stack**: React, Vite, Express, Node.js

## Quick Start

### 1. Start the Backend

```bash
cd backend
npm install
npm start
```

The API will run on `http://localhost:3000`

### 2. Start the Frontend

```bash
cd frontend
npm install
npm run dev
```

The UI will run on `http://localhost:5173`

### 3. Use the Calculator

Open your browser to `http://localhost:5173` and start calculating!

## Environment Configuration

### Backend

The backend can be configured via environment variables:

- `PORT`: Server port (default: 3000)

Example:
```bash
PORT=8080 npm start
```

### Frontend

The frontend requires the backend API URL:

Create a `.env` file in the `frontend` directory:

```env
VITE_API_URL=http://localhost:3000
```

For production, set this to your deployed backend URL:

```env
VITE_API_URL=https://api.yourdomain.com
```

## Deployment

Both components can be deployed independently:

### Backend Deployment Options

- **Heroku**: `git push heroku main`
- **AWS EC2/ECS**: Deploy as Node.js application
- **Google Cloud Run**: Deploy as container
- **DigitalOcean App Platform**: Connect git repository
- **Fly.io**: `fly deploy`

See `backend/README.md` for detailed deployment instructions.

### Frontend Deployment Options

- **Vercel**: `vercel deploy` (recommended)
- **Netlify**: Connect git repository
- **AWS S3 + CloudFront**: Static site hosting
- **GitHub Pages**: Static site hosting
- **Nginx/Apache**: Traditional web server

See `frontend/README.md` for detailed deployment instructions.

## Example Deployment Scenarios

### Scenario 1: All-in-One Server

Both frontend and backend on same server:
- Backend: `http://yourserver.com:3000`
- Frontend: `http://yourserver.com` (Nginx serves static files and proxies API)

### Scenario 2: Separate Servers

Frontend and backend on different servers:
- Backend: `https://api.yourdomain.com`
- Frontend: `https://app.yourdomain.com`

### Scenario 3: Mixed Cloud Providers

Maximum flexibility:
- Backend: AWS EC2 `https://api.yourcompany.com`
- Frontend: Vercel `https://calculator.yourcompany.com`

I did it!

## API Documentation

### Endpoints

All endpoints accept JSON and return JSON.

#### Health Check
```
GET /
```

#### Addition
```
POST /api/add
Body: { "a": 10, "b": 5 }
Response: { "operation": "addition", "a": 10, "b": 5, "result": 15 }
```

#### Subtraction
```
POST /api/subtract
Body: { "a": 10, "b": 5 }
Response: { "operation": "subtraction", "a": 10, "b": 5, "result": 5 }
```

#### Multiplication
```
POST /api/multiply
Body: { "a": 10, "b": 5 }
Response: { "operation": "multiplication", "a": 10, "b": 5, "result": 50 }
```

#### Division
```
POST /api/divide
Body: { "a": 10, "b": 5 }
Response: { "operation": "division", "a": 10, "b": 5, "result": 2 }
```

## Development

### Backend Development

```bash
cd backend
npm install
npm run dev  # Auto-restart on file changes (Node.js 18+)
```

### Frontend Development

```bash
cd frontend
npm install
npm run dev  # Hot module replacement
```

### Testing the Integration

1. Start both backend and frontend
2. Frontend will automatically connect to backend at `http://localhost:3000`
3. Try some calculations!

## Troubleshooting

### Frontend can't connect to backend

1. Check backend is running: `curl http://localhost:3000`
2. Verify `VITE_API_URL` in frontend/.env
3. Check CORS is enabled in backend
4. Look for errors in browser console

### Port already in use

Change the port:

**Backend:**
```bash
PORT=3001 npm start
```

**Frontend:**
Update `vite.config.js` to use a different port

## Technology Stack

### Backend
- Node.js
- Express.js
- CORS middleware

### Frontend
- React 18
- Vite
- CSS3 with modern gradients and animations

## License

ISC

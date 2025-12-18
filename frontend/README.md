# Calculator Frontend

A modern React-based frontend for the Calculator API. This application is designed to be independently deployable from the backend.

## Features

- ✨ Modern, responsive UI
- 🔢 Support for all basic calculator operations (add, subtract, multiply, divide)
- 🔌 Configurable API endpoint via environment variables
- ⚡ Built with React and Vite for fast development and performance
- 🎨 Beautiful gradient design with smooth animations
- 📱 Mobile-friendly responsive layout

## Prerequisites

- Node.js 16+ and npm

## Installation

```bash
cd frontend
npm install
```

## Configuration

The frontend needs to know where your backend API is running. This is configured via environment variables:

1. Copy the example environment file:
   ```bash
   cp .env.example .env
   ```

2. Edit `.env` and set the API URL:
   ```
   VITE_API_URL=http://localhost:3000
   ```

### Environment Variables

- `VITE_API_URL`: The base URL of your calculator API backend
  - **Development**: `http://localhost:3000`
  - **Production**: Your deployed API URL (e.g., `https://api.yourdomain.com`)

## Running the Application

### Development Mode

```bash
npm run dev
```

The application will start on `http://localhost:5173`

### Production Build

```bash
npm run build
```

This creates an optimized production build in the `dist` folder.

### Preview Production Build

```bash
npm run preview
```

## Independent Deployment

This frontend is completely decoupled from the backend and can be deployed independently:

### Backend Requirements

The backend must:
1. Be running and accessible at the URL specified in `VITE_API_URL`
2. Have CORS enabled to accept requests from your frontend domain

### Deployment Options

#### 1. Static Hosting (Vercel, Netlify, etc.)

```bash
# Build the app
npm run build

# Deploy the dist folder to your hosting provider
```

**Environment Variables**: Set `VITE_API_URL` in your hosting provider's dashboard to point to your deployed backend.

#### 2. Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine as build
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
ARG VITE_API_URL
ENV VITE_API_URL=$VITE_API_URL
RUN npm run build

FROM nginx:alpine
COPY --from=build /app/dist /usr/share/nginx/html
EXPOSE 80
CMD ["nginx", "-g", "daemon off;"]
```

Build and run:
```bash
docker build --build-arg VITE_API_URL=https://your-api.com -t calculator-frontend .
docker run -p 8080:80 calculator-frontend
```

#### 3. Traditional Server

After building, serve the `dist` folder with any static file server:

```bash
npm run build
cd dist
python3 -m http.server 8080
# or
npx serve -s . -p 8080
```

## Usage

1. Enter two numbers in the input fields
2. Click one of the operation buttons (+, −, ×, ÷)
3. View the result below
4. Click "Clear" to reset

## Architecture

```
Frontend (React)
    ↓ HTTP Requests
API Backend (Express)
```

The frontend communicates with the backend via REST API calls. The API URL is configurable, allowing the two components to be deployed on different servers, domains, or cloud providers.

## Development Tips

- The frontend defaults to `http://localhost:3000` if no `VITE_API_URL` is set
- Make sure your backend has CORS enabled for cross-origin requests
- The current API endpoint is displayed at the bottom of the calculator for debugging

## Troubleshooting

### "Failed to connect to the API"

- Ensure the backend is running
- Check that `VITE_API_URL` is set correctly
- Verify CORS is enabled on the backend
- Check browser console for detailed error messages

### Environment variables not working

- Vite environment variables must start with `VITE_`
- Restart the dev server after changing `.env` files
- In production, set environment variables before building (build-time, not runtime)

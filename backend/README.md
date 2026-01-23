# Calculator API

```
     /\_/\
    ( o.o )
     > ^ <
    /|   |\
   (_|   |_)
```

A simple REST API for basic calculator operations built with Node.js and Express.

## Features

- ✅ RESTful API with JSON responses
- ✅ CORS enabled for cross-origin requests
- ✅ Input validation and error handling
- ✅ Four basic operations: add, subtract, multiply, divide

## Installation

```bash
npm install
```

## Running the Server

```bash
# Production mode
npm start

# Development mode (auto-restart on changes, Node.js 18+)
npm run dev
```

The server will start on `http://localhost:3000` by default.

## API Endpoints

### Health Check
```bash
GET /
```

Returns API information and available endpoints.

### Addition
```bash
POST /api/add
Content-Type: application/json

{
  "a": 10,
  "b": 5
}
```

Response:
```json
{
  "operation": "addition",
  "a": 10,
  "b": 5,
  "result": 15
}
```

### Subtraction
```bash
POST /api/subtract
Content-Type: application/json

{
  "a": 10,
  "b": 5
}
```

Response:
```json
{
  "operation": "subtraction",
  "a": 10,
  "b": 5,
  "result": 5
}
```

### Multiplication
```bash
POST /api/multiply
Content-Type: application/json

{
  "a": 10,
  "b": 5
}
```

Response:
```json
{
  "operation": "multiplication",
  "a": 10,
  "b": 5,
  "result": 50
}
```

### Division
```bash
POST /api/divide
Content-Type: application/json

{
  "a": 10,
  "b": 5
}
```

Response:
```json
{
  "operation": "division",
  "a": 10,
  "b": 5,
  "result": 2
}
```

## Example Usage with curl

```bash
# Addition
curl -X POST http://localhost:3000/api/add \
  -H "Content-Type: application/json" \
  -d '{"a": 10, "b": 5}'

# Subtraction
curl -X POST http://localhost:3000/api/subtract \
  -H "Content-Type: application/json" \
  -d '{"a": 10, "b": 5}'

# Multiplication
curl -X POST http://localhost:3000/api/multiply \
  -H "Content-Type: application/json" \
  -d '{"a": 10, "b": 5}'

# Division
curl -X POST http://localhost:3000/api/divide \
  -H "Content-Type: application/json" \
  -d '{"a": 10, "b": 5}'
```

## Error Handling

The API returns appropriate HTTP status codes and error messages:

- `400 Bad Request`: Invalid input (non-numeric values, division by zero)
- `404 Not Found`: Endpoint doesn't exist

Example error response:
```json
{
  "error": "Both a and b must be numbers"
}
```

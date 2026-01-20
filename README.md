# Shoes Backend API

## Setup Instructions

1. Install dependencies:
```bash
npm install
```

2. Set up the database:
```bash
npm run prisma:generate
npm run prisma:migrate
```

3. Create a `.env` file (copy from `env.example`):
```bash
# On Windows (cmd):
copy env.example .env

# On Windows (PowerShell):
Copy-Item env.example .env

# On Linux/Mac:
cp env.example .env
```

Or manually create a `.env` file with these contents:
```
PORT=3001
JWT_SECRET=your-super-secret-jwt-key-change-this-in-production
DATABASE_URL="file:./db/dev.db"
FRONTEND_URL=http://localhost:3000
```

4. Start the server:
```bash
npm start
```

For development with auto-reload:
```bash
npm run dev
```

## API Endpoints

### Authentication
- `POST /api/auth/register` - Register a new user
  - Body: `{ "email": "user@example.com", "password": "password123" }`
- `POST /api/auth/login` - Login
  - Body: `{ "email": "user@example.com", "password": "password123" }`
  - Returns: `{ "user": {...}, "token": "..." }`

### Shoes (Protected - requires JWT token)
- `GET /api/shoes` - Get all shoes
  - Headers: `Authorization: Bearer <token>`
- `POST /api/shoes` - Create a new shoe
  - Headers: `Authorization: Bearer <token>`
  - Body: `{ "name": "Air Jordan 1", "brand": "Nike" }`
- `DELETE /api/shoes/:id` - Delete a shoe
  - Headers: `Authorization: Bearer <token>`

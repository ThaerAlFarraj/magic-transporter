# Magic Transporters API

A REST API for managing magic movers and items, built with TypeScript, Express, and MongoDB.

## About

This project provides a simple system to manage transporters (movers) that carry items. Each mover has a weight limit and can load items, start missions, and complete deliveries.

## What You Need

- Node.js (version 18 or higher)
- MongoDB (version 7.0 or higher)
- npm

## Getting Started

### 1. Install Dependencies

```bash
npm install
```

### 2. Set Up Environment Variables

Create a `.env` file in the root directory:

```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/magic-transporters
NODE_ENV=development
```

### 3. Start MongoDB

Make sure MongoDB is running on your machine. If you have it installed locally:

```bash
mongod
```

Or use Docker:

```bash
docker run -d -p 27017:27017 --name mongodb mongo:7.0
```

### 4. Run the Application

For development:

```bash
npm run dev
```

For production:

```bash
npm run build
npm start
```

The API will be available at `http://localhost:3000`

## Project Structure

```
magic-transporters/
├── src/
│   ├── config/          # Database configuration
│   ├── controllers/     # Request handlers
│   ├── models/          # Database schemas
│   ├── routes/          # API routes
│   ├── services/        # Business logic
│   ├── middleware/      # Error handling
│   ├── types/           # TypeScript types
│   ├── app.ts           # Express app setup
│   └── server.ts        # Server entry point
├── .env                 # Environment variables
├── package.json
└── tsconfig.json
```

## API Endpoints

### Movers

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/movers` | Create a new mover |
| GET | `/api/movers` | Get all movers |
| GET | `/api/movers/:id` | Get a specific mover |
| GET | `/api/movers/top-performers` | Get movers by missions completed |
| POST | `/api/movers/:id/load` | Load items onto a mover |
| POST | `/api/movers/:id/start-mission` | Start a mission |
| POST | `/api/movers/:id/end-mission` | End mission and unload items |

### Items

| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/items` | Create a new item |
| GET | `/api/items` | Get all items |
| GET | `/api/items/:id` | Get a specific item |
| GET | `/api/items/available` | Get available items |

## Usage Examples

### Create a Mover

```bash
curl -X POST http://localhost:3000/api/movers \
  -H "Content-Type: application/json" \
  -d '{"name": "Thunder Mover", "weightLimit": 150}'
```

### Create an Item

```bash
curl -X POST http://localhost:3000/api/items \
  -H "Content-Type: application/json" \
  -d '{"name": "Magic Crystal", "weight": 45}'
```

### Load Items onto a Mover

```bash
curl -X POST http://localhost:3000/api/movers/{mover-id}/load \
  -H "Content-Type: application/json" \
  -d '{"itemIds": ["item-id-1", "item-id-2"]}'
```

### Start a Mission

```bash
curl -X POST http://localhost:3000/api/movers/{mover-id}/start-mission
```

### End a Mission

```bash
curl -X POST http://localhost:3000/api/movers/{mover-id}/end-mission
```

### Get Top Performers

```bash
curl http://localhost:3000/api/movers/top-performers
```

## How It Works

### Mover States

A mover can be in one of three states:

- **Resting**: Ready to load items
- **Loading**: Currently being loaded with items
- **On-Mission**: Delivering items (cannot load more items)

### Rules

1. Items can only be loaded if the total weight doesn't exceed the mover's weight limit
2. You cannot load items while a mover is on a mission
3. Each item can only be on one mover at a time
4. Starting a mission requires at least one item to be loaded
5. Ending a mission unloads all items and increases the missions completed counter

### Activity Logging

The system automatically logs all activities:
- When items are loaded
- When a mission starts
- When a mission ends

This helps track what happened and when.

## Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm start` - Run production server

## Common Issues

### Port already in use

If port 3000 is already taken, change it in the `.env` file:

```env
PORT=3000
```

### MongoDB connection error

Make sure MongoDB is running. Check the connection string in `.env`:

```env
MONGODB_URI=mongodb://localhost:27017/magic-transporters
```

### Module not found errors

Delete node_modules and reinstall:

```bash
rm -rf node_modules
npm install
```

## Technologies Used

- **TypeScript** - Type-safe JavaScript
- **Express** - Web framework
- **MongoDB** - Database
- **Mongoose** - MongoDB ODM
- **Jest** - Testing framework

## License

MIT
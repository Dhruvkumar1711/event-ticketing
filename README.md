# Event Ticketing API

A RESTful API for managing events, built with Node.js and Express.js.

## Overview

The Event Ticketing API provides endpoints for creating, retrieving,
updating, and deleting events. It also supports filtering events by
minimum available seats.

The application follows a layered architecture with separate routes,
controllers, services, and middleware. It uses Zod for request
validation and includes centralized error handling and automated tests.

Currently, the application uses in-memory storage. Persistent database
storage and ticket booking functionality are planned for future versions.

## Features

- Create, retrieve, update, and delete events
- Filter events by minimum available seats
- Full and partial updates using PUT and PATCH
- Request validation using Zod schemas
- Reusable validation middleware
- Centralized error handling with custom error classes
- Environment-based configuration
- Unit and integration testing
- Code linting and automatic formatting

## Tech Stack

| Technology          | Purpose                                |
| ------------------- | -------------------------------------- |
| Node.js             | JavaScript runtime                     |
| Express.js          | REST API framework                     |
| Zod                 | Schema validation                      |
| Node.js Test Runner | Automated testing                      |
| Supertest           | HTTP integration testing               |
| ESLint              | Static code analysis                   |
| Prettier            | Code formatting                        |
| Git and GitHub      | Version control and repository hosting |

## Project Structure

```text
event-ticketing/
├── src/
│   ├── controllers/
│   │   └── event.controller.js
│   ├── middlewares/
│   │   ├── error.middleware.js
│   │   ├── event.middleware.js
│   │   ├── notFound.middleware.js
│   │   └── validate.middleware.js
│   ├── routes/
│   │   └── event.routes.js
│   ├── schemas/
│   │   └── event.schema.js
│   ├── services/
│   │   └── event.service.js
│   ├── utils/
│   │   └── AppError.js
│   ├── validators/
│   │   └── event.validator.js
│   ├── app.js
│   ├── events.js
│   └── server.js
├── tests/
│   ├── event.integration.test.js
│   └── event.service.test.js
├── .env.example
├── .gitignore
├── .prettierrc.json
├── eslint.config.js
├── package.json
└── README.md
```

### Architecture

- **Routes:** Define API endpoints and register middleware.
- **Controllers:** Handle HTTP requests and responses.
- **Services:** Implement application logic and data operations.
- **Middlewares:** Handle request validation and error processing.
- **Schemas:** Define request validation rules using Zod.
- **Validators:** Provide reusable validation functions.
- **Utils:** Contain shared utilities and custom error classes.

## Installation and Setup

### Prerequisites

- Node.js 24
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/Dhruvkumar1711/event-ticketing.git
cd event-ticketing
```

### 2. Install dependencies

```bash
npm ci
```

### 3. Configure environment variables

```bash
cp .env.example .env
```

### 4. Start the development server

```bash
npm run dev
```

The API will be available at:

```text
http://localhost:3000
```

## Environment Variables

| Variable         | Example Value | Description                        |
| ---------------- | ------------- | ---------------------------------- |
| PORT             | 3000          | Server port                        |
| NODE_ENV         | development   | Application environment            |
| MAINTENANCE_MODE | false         | Enable or disable maintenance mode |

## API Endpoints

| Method | Endpoint            | Description                      | Success Status |
| ------ | ------------------- | -------------------------------- | -------------- |
| GET    | /health             | Check server health              | 200            |
| GET    | /events             | Retrieve all events              | 200            |
| GET    | /events/:id         | Retrieve an event by ID          | 200            |
| GET    | /events?minSeats=40 | Filter events by available seats | 200            |
| POST   | /events             | Create a new event               | 201            |
| PUT    | /events/:id         | Replace an existing event        | 200            |
| PATCH  | /events/:id         | Partially update an event        | 200            |
| DELETE | /events/:id         | Delete an event                  | 204            |

### Create an Event

**Request**

```http
POST /events
Content-Type: application/json
```

```json
{
  "name": "Hackathon",
  "seats": 100
}
```

**Example Response — 201 Created**

```json
{
  "id": 4,
  "name": "Hackathon",
  "seats": 100
}
```

### Update Event Seats

**Request**

```http
PATCH /events/2
Content-Type: application/json
```

```json
{
  "seats": 150
}
```

### Error Handling

| Status Code | Description                     |
| ----------- | ------------------------------- |
| 400         | Invalid request data            |
| 404         | Event or route not found        |
| 500         | Internal server error           |
| 503         | Service temporarily unavailable |

**Example Error Response**

```json
{
  "success": false,
  "message": "Event not found"
}
```

## Testing

The project includes unit and integration tests using the Node.js
Test Runner and Supertest.

Run all tests:

```bash
npm test
```

Run tests in watch mode:

```bash
npm run test:watch
```

## Available Scripts

| Command              | Description                               |
| -------------------- | ----------------------------------------- |
| npm run dev          | Start development server with watch mode  |
| npm start            | Start the server                          |
| npm test             | Run all tests                             |
| npm run test:watch   | Run tests in watch mode                   |
| npm run lint         | Check code quality                        |
| npm run lint:fix     | Fix supported linting issues              |
| npm run format       | Format project files                      |
| npm run format:check | Check code formatting                     |
| npm run check        | Run linting, formatting checks, and tests |

## Current Limitations

- Event data is stored in memory and resets on server restart.
- Authentication and authorization are not implemented.
- Ticket reservations and payment processing are not yet supported.

## Roadmap

- [x] Event CRUD operations
- [x] Request validation
- [x] Centralized error handling
- [x] Unit and integration testing
- [ ] PostgreSQL integration
- [ ] Authentication and authorization
- [ ] Ticket booking functionality
- [ ] Transaction-based seat reservations
- [ ] Concurrent booking protection
- [ ] Docker containerization
- [ ] CI/CD pipeline

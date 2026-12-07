# ChatBox

A real-time messaging application built with React, Node.js, Express, PostgreSQL, and Socket.IO.

ChatBox is a messaging platform designed to support private conversations and group communication. It provides real-time messaging, user discovery, authentication, and group management through a client-server architecture.

## Features

- **Authentication:** User registration, login, and session management.
- **Private Chats:** One-to-one conversations between users.
- **Group Chats:** Create and participate in group conversations.
- **Real-Time Messaging:** Instant communication powered by Socket.IO.
- **User Discovery:** Search and discover other users and groups.
- **User Requests:** Send and manage connection requests.
- **Group Requests:** Request to join existing groups.
- **User Profiles:** View user information and profile details.
- **User Blocking:** Manage blocked users.
- **Protected Routes:** Authentication and access control for protected resources.

## Tech Stack

### Frontend

- React 19
- React Router Dom
- Axios
- Socket.IO Client
- Sonner
- CSS

### Backend

- Node.js
- Express 5
- PostgreSQL
- Socket.IO
- JSON Web Tokens (JWT)
- bcrypt
- Multer
- node-postgres (`pg`)

## Architecture

ChatBox follows a client-server architecture.

```text
                 React Client
                      |
             HTTP Requests / Responses
                      |
                 Express API
                      |
           -----------------------
           |                     |
       PostgreSQL             Socket.IO
           |                     |
      Data Storage          Real-Time Events
```

The frontend communicates with the backend through HTTP requests using Axios. Socket.IO handles real-time communication, while PostgreSQL provides persistent relational data storage.

## Database

ChatBox uses PostgreSQL as its relational database.

The main database entities include:

| Table                | Description                              |
| -------------------- | ---------------------------------------- |
| `users`              | User accounts and profile information.   |
| `chats`              | Private and group chat records.          |
| `groups`             | Group information and administration.    |
| `chats_participants` | Users associated with each chat.         |
| `messages`           | Messages exchanged within conversations. |
| `blocked_users`      | User blocking relationships.             |
| `users_requests`     | User connection requests.                |
| `groups_requests`    | Requests to join groups.                 |

Database migrations and seed operations are managed through dedicated scripts.

## Authentication

The application uses JWT-based authentication with access and refresh tokens.

- Access tokens authenticate protected HTTP requests.
- Refresh tokens are stored in HTTP-only cookies.
- Protected routes validate authentication before granting access.
- Socket.IO connections are authenticated during the connection handshake.

## Getting Started

### Prerequisites

Make sure you have installed:

- Node.js
- PostgreSQL
- npm
- Git

### 1. Clone the repository

```bash
git clone https://github.com/TKbang-bang/chatbox.git
cd chatbox
```

### 2. Install dependencies

Install backend dependencies:

```bash
cd server
npm install
```

Install frontend dependencies:

```bash
cd ../client
npm install
```

### 3. Configure environment variables

Create a `.env` file inside the `server` directory.

#### Server environment variables

```env
# Configuration
PORT=
CLIENT_URL=
NODE_ENV=

# Database
DATABASE_URL=

# Cloudinary
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=

# JWT
ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=
```

Fill in the values according to your local environment.

Create a `.env` file inside the `client` directory.

#### Client environment variables

```env
# Configuration
VITE_SERVER_URL=
```

Fill in the value according to your server url.

### 4. Configure the database

Create a PostgreSQL database using the name configured in `DB_NAME`.

Run the database migrations:

```bash
cd server
npm run db:migrate
```

Populate the database with seed data:

```bash
npm run db:seed
```

### 5. Run the application

Start the backend development server:

```bash
cd server
npm run dev
```

Start the frontend development server in another terminal:

```bash
cd client
npm run dev
```

## Available Scripts

### Backend

Run these commands from the `server` directory.

| Command              | Description                                  |
| -------------------- | -------------------------------------------- |
| `npm start`          | Starts the production server.                |
| `npm run dev`        | Starts the development server using Nodemon. |
| `npm run db:migrate` | Executes database migrations.                |
| `npm run db:seed`    | Executes database seed scripts.              |

## Dependencies

### Backend

| Package         | Purpose                                      |
| --------------- | -------------------------------------------- |
| `bcrypt`        | Password hashing.                            |
| `cookie-parser` | Cookie parsing middleware.                   |
| `cors`          | Cross-Origin Resource Sharing configuration. |
| `date-fns`      | Date manipulation and formatting.            |
| `dotenv`        | Environment variable management.             |
| `express`       | HTTP server and API framework.               |
| `jsonwebtoken`  | JWT generation and verification.             |
| `multer`        | File upload handling.                        |
| `pg`            | PostgreSQL client.                           |
| `socket.io`     | Real-time server communication.              |

### Frontend

| Package            | Purpose                         |
| ------------------ | ------------------------------- |
| `axios`            | HTTP requests.                  |
| `react`            | User interface library.         |
| `react-dom`        | React DOM rendering.            |
| `react-router-dom` | Client-side routing.            |
| `socket.io-client` | Real-time client communication. |
| `sonner`           | Toast notifications.            |

## Screenshots

### Home

![ChatBox Home](./docs/images/home.png)

### Authentication

![Sign In](./docs/images/signin.png)

![Sign Up](./docs/images/signup.png)

### Chats

![Chats](./docs/images/chats.png)

![Conversation](./docs/images/conversation.png)

### Requests

![Discover](./docs/images/requests.png)

### Discover

![Discover](./docs/images/discover.png)

### Groups

![Group Chat](./docs/images/group-chat.png)

### Profile

![User Profile](./docs/images/profile.png)

### Responsive

![User Profile](./docs/images/res1.png)
![User Profile](./docs/images/res2.png)
![User Profile](./docs/images/res3.png)
![User Profile](./docs/images/res4.png)
![User Profile](./docs/images/res5.png)
![User Profile](./docs/images/res6.png)
![User Profile](./docs/images/res7.png)

## Future Improvements

- Message delivery and read receipts.
- Improved notification system.
- Enhanced group management.
- Additional media-sharing capabilities.
- Advanced search and filtering.

## License

This project is currently under development.

# Real-Time Chat Application

## Overview

This project is a Real-Time Chat Application built using React, Node.js, Express, MongoDB, and Socket.io.

It allows multiple users to exchange messages instantly while storing all messages in MongoDB.

---

## Features

- Real-time messaging using Socket.io
- Store chat history in MongoDB
- Display previous messages after refresh
- Message timestamps
- Auto-scroll to latest message
- Send messages using Enter key
- Responsive UI
- Username persistence using Local Storage

---

## Tech Stack

### Frontend
- React
- Axios
- Socket.io Client

### Backend
- Node.js
- Express
- Socket.io
- MongoDB
- Mongoose

---

## Project Structure

```
realtime-chat-app
│
├── backend
│   ├── config
│   ├── controllers
│   ├── models
│   ├── routes
│   ├── server.js
│   └── .env
│
└── frontend
    ├── public
    └── src
        ├── components
        ├── pages
        ├── services
        ├── App.js
        └── App.css
```

---

## Installation

### Clone Repository

```bash
git clone YOUR_GITHUB_LINK
```

### Backend

```bash
cd backend
npm install
npm run dev
```

### Frontend

```bash
cd frontend
npm install
npm start
```

---

## Environment Variables

Create a `.env` file inside the backend folder.

```env
PORT=5000
MONGO_URI=YOUR_MONGODB_CONNECTION_STRING
```

---

## REST APIs

### Get All Messages

```
GET /api/messages
```

### Send Message

```
POST /api/messages
```

Example Body

```json
{
    "username":"Shraddha",
    "message":"Hello"
}
```

---

## Author

Shraddha Kharvi

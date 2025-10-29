# BookIt - Experience Booking Platform

A full-stack web application for booking unique experiences. Built with React, TypeScript, Node.js, and MongoDB.

## Features

- Browse available experiences
- View detailed experience information
- Real-time availability checking
- Secure booking process
- Promo code support
- Responsive design

## Tech Stack

### Frontend

- React
- TypeScript
- Vite
- Tailwind CSS
- Axios

### Backend

- Node.js
- Express.js
- MongoDB
- Mongoose

## Prerequisites

Before you begin, ensure you have the following installed:

- Node.js (v14 or higher)
- MongoDB (local instance or MongoDB Atlas connection string)
- Git

## Installation

1. Clone the repository

```bash
git clone https://github.com/Shivam-Gupta-Github/BookIt.git
cd BookIt
```

2. Install Backend Dependencies

```bash
cd backend
npm install
```

3. Install Frontend Dependencies

```bash
cd ../frontend
npm install
```

## Configuration

1. Backend Configuration
   - Create a `.env` file in the `backend` directory
   - Add the following configuration:

```
PORT=5000
MONGODB_URI=your_mongodb_connection_string
```

2. Frontend Configuration
   - Create a `.env` file in the `frontend` directory
   - Add the following configuration:

```
VITE_API_BASE_URL=http://localhost:5000
```

## Running the Application

1. Start the Backend Server

```bash
cd backend
npm start
```

The backend server will start on http://localhost:5000

2. Start the Frontend Development Server

```bash
cd frontend
npm run dev
```

The frontend development server will start on http://localhost:5173

## Database Seeding (Optional)

To populate the database with sample data:

```bash
cd backend
node seed.js
```

## API Endpoints

- `GET /api/experiences` - Get all experiences
- `GET /api/experiences/:id` - Get experience details
- `POST /api/bookings` - Create a new booking
- `POST /api/promo/validate` - Validate promo code

## Project Structure

```
BookIt/
├── backend/
│   ├── models/
│   ├── routes/
│   ├── server.js
│   └── seed.js
└── frontend/
    ├── src/
    │   ├── components/
    │   ├── pages/
    │   └── App.tsx
    └── index.html
```

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/AmazingFeature`)
3. Commit your changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 🚀 Live Demo

[bookIt.vercel.app](https://bookIt.vercel.app)

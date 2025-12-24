# Course Management System API

A RESTful API for managing courses built with Node.js, Express, and MongoDB.

## Features

- Create new courses
- Retrieve all courses
- Retrieve specific course by ID
- MongoDB integration with Mongoose ODM
- Input validation and error handling

## Prerequisites

Before running this application, make sure you have the following installed:

- [Node.js](https://nodejs.org/) (v14 or higher)
- [MongoDB](https://www.mongodb.com/try/download/community) (v4.4 or higher)

## Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd WebDevLab9
```

2. Install dependencies:
```bash
npm install
```

3. Configure environment variables:
   - Copy `.env` file and update the values as needed
   - Default MongoDB connection: `mongodb://localhost:27017/coursedb`

4. Make sure MongoDB is running on your system

## Running the Application

### Development mode (with auto-reload):
```bash
npm run dev
```

### Production mode:
```bash
npm start
```

The server will start on `http://localhost:3000` (or the port specified in your `.env` file).

## API Endpoints

### Root Endpoint
- **GET** `/`
  - Returns API information and version

### Course Endpoints

#### Create a Course
- **POST** `/courses`
- **Body:**
```json
{
  "title": "Introduction to Web Development",
  "instructor": "John Doe",
  "description": "Learn the basics of web development",
  "category": "Programming",
  "price": 49.99
}
```

#### Get All Courses
- **GET** `/courses`
- Returns all courses sorted by creation date

#### Get Course by ID
- **GET** `/courses/:id`
- Returns a specific course by its ID

## Data Model

### Course Schema
```javascript
{
  title: String (required),
  instructor: String (required),
  description: String,
  category: String,
  price: Number (required, min: 0),
  enrolledStudents: Number (default: 0),
  createdAt: Date,
  updatedAt: Date
}
```

## Project Structure

```
WebDevLab9/
├── Model/
│   └── mongo.js          # Course schema and model
├── Routes/
│   └── mongoRoutes.js    # API route handlers
├── app.js                # Main application file
├── db.js                 # Database connection
├── package.json          # Project dependencies
├── .env                  # Environment variables
├── .gitignore           # Git ignore rules
└── README.md            # Project documentation
```

## Technologies Used

- **Express.js** - Web framework
- **MongoDB** - NoSQL database
- **Mongoose** - MongoDB ODM
- **Nodemon** - Development auto-reload

## Error Handling

The API implements comprehensive error handling:
- 400: Bad Request (invalid data)
- 404: Not Found (course doesn't exist)
- 500: Server Error (database issues)

All responses follow a consistent format:
```json
{
  "success": true/false,
  "data": {},
  "message": "Error description"
}
```

## License

ISC

## Author

Your Name

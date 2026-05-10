# CRUD API Exercise

A RESTful API built with Node.js, Express, and MongoDB for managing items. This project was developed as a CRUD (Create, Read, Update, Delete) operation exercise.

## Features

- **Create:** Add new items with name, description, and price.
- **Read:** Retrieve a list of all items or fetch a single item by its ID.
- **Update:** Modify existing item details.
- **Delete:** Remove items from the database.
- **Validation:** Manual input validation for data integrity.
- **Error Handling:** Standardized error responses and 404 handling.

## Tech Stack

- **Node.js**: JavaScript runtime.
- **Express**: Web framework for the API.
- **MongoDB**: NoSQL database.
- **Mongoose**: MongoDB object modeling.
- **Dotenv**: Environment variable management.

## Prerequisites

- [Node.js](https://nodejs.org/) installed.
- [MongoDB](https://www.mongodb.com/try/download/community) installed and running locally.

## Getting Started

### 1. Clone the repository
```bash
git clone <your-repository-url>
cd homework
```

### 2. Install dependencies
```bash
npm install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and add the following:
```env
PORT=3000
MONGODB_URI=mongodb://localhost:27017/crud_exercise
```

### 4. Run the application
- **Start the server:**
  ```bash
  npm start
  ```
- **Run in development mode (with nodemon):**
  ```bash
  npm run dev
  ```

## API Endpoints

| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/items` | Returns a list of all items |
| GET | `/items/:id` | Returns details of a specific item |
| POST | `/items` | Creates a new item |
| PUT | `/items/:id` | Updates an existing item |
| DELETE| `/items/:id` | Deletes an item |

## Sample Request Body (POST/PUT)
```json
{
  "name": "Sample Item",
  "description": "This is a description",
  "price": 29.99
}
```

## Testing with Postman
1. Set the request type (GET, POST, etc.).
2. Enter the URL (e.g., `http://localhost:3000/items`).
3. For POST/PUT, go to the **Body** tab, select **raw**, and set the format to **JSON**.

const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');
const connectDB = require('./config/db');

// 1. Load system environment configurations
dotenv.config();

// 2. Initialize our Express server instance
const app = express();

// 3. Mount Global Middleware
app.use(cors()); // Permits our React frontend to make safe network calls
app.use(express.json()); // Instructs our app to understand incoming data in JSON format

// 4. Establish Database Lifecycle Connection
connectDB();

// 5. Placeholder Base Route for Verification
app.get('/', (req, res) => {
  res.status(200).json({ message: 'College Event Portal API is running smoothly.' });
});

// 6. Define Execution Port Listening Logic
const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server executing live in development mode on port ${PORT}`);
});
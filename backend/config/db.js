const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Attempt connection using our environment variable string
    const conn = await mongoose.connect(process.env.MONGODB_URI);
    console.log(`MongoDB Connected: ${conn.connection.host}`);
  } catch (error) {
    console.error(`Database connection error: ${error.message}`);
    process.exit(1); // Force server to shut down safely if connection fails
  }
};

module.exports = connectDB;
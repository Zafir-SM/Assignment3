// Handles connection to MongoDB Atlas using Mongoose
const mongoose = require('mongoose');

const connectDB = async () => {
  try {
    // Connects using the URI stored in .env file
    await mongoose.connect(process.env.MONGO_URI);
    console.log('MongoDB Connected Successfully');
  } catch (err) {
    console.error('MongoDB Connection Error:', err.message);
    process.exit(1); // Exit if failure to connect
  }
};

module.exports = connectDB;
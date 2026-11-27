
const dns = require('dns');
dns.setServers(['8.8.8.8', '8.8.4.4']);

const mongoose = require('mongoose');

async function connectDB() {
  console.log('Mongo URI exists:', !!process.env.MONGODB_URI);

  const uri = process.env.MONGODB_URI ||
    'mongodb://127.0.0.1:27017/pizza_store';

  try {
    await mongoose.connect(uri);
    console.log('MongoDB connected successfully');
  } catch (err) {
    console.error('MongoDB connection error:', err.message);
    throw err;
  }
}

module.exports = connectDB;

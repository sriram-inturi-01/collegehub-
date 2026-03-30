require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const Alumni = require('./models/Alumni');

const app = express();
app.use(cors());
app.use(express.json());

// ✅ Connect to MongoDB
mongoose.connect(process.env.MONGO_URI)
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection error:", err));

// ✅ Create new alumni
app.post('/api/alumni', async (req, res) => {
  try {
    const alumni = new Alumni(req.body);
    await alumni.save();
    res.status(201).json(alumni);
  } catch (error) {
    res.status(400).json({ error: error.message });
  }
});

// ✅ Get all alumni
app.get('/api/alumni', async (req, res) => {
  try {
    const alumniList = await Alumni.find().sort({ createdAt: -1 });
    res.json(alumniList);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Search alumni by name, company, or email
app.get('/api/alumni/search', async (req, res) => {
  try {
    const query = req.query.q || "";
    const results = await Alumni.find({
      $or: [
        { name: { $regex: query, $options: "i" } },
        { company: { $regex: query, $options: "i" } },
        { email: { $regex: query, $options: "i" } }
      ]
    });
    res.json(results);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
});

// ✅ Start the server
const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`🚀 Server running on port ${PORT}`));



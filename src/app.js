require('dotenv').config();
const express = require('express');
const blogRoutes = require('./routes/blog');
const { connectDb } = require('./config/db');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());
app.use('/api/blogs', blogRoutes);


(async () => {
  await connectDb();
  app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
})();

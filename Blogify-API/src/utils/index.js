const express = require('express');
const app = express();
const PORT = 3000;

// Update this route
app.get('/', (req, res) => {
  res.send('Welcome to the Blogify API! This is the main entry point.');
});

// Add this new route
app.get('/api/v1/posts', (req, res) => {
  // For now, we'll just send a confirmation message.
  // In a future module, this will fetch posts from a database.
  res.send('Fetching all blog posts...');
});

app.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
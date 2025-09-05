const express = require('express');
const bodyParser = require('body-parser');
const mongodb = require('./db/connect');

const app = express();
const port = process.env.PORT || 8080;

app.use(bodyParser.json());
app.use((req, res, next) => {
  res.setHeader('Access-Control-Allow-Origin', '*');
  next();
});

// Define /professional route
app.get('/professional', async (req, res) => {
  try {
    const result = await mongodb.getDb().collection('professionals').find().toArray();
    res.setHeader('Content-Type', 'application/json');
    res.status(200).json(result[0]); // first document
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Connect to MongoDB then start server
mongodb.initDb((err) => {
  if (err) {
    console.error(err);
  } else {
    app.listen(port, () => {
      console.log(`✅ Connected to DB and listening on http://localhost:${port}`);
    });
  }
});

const express = require('express');
const cors = require('cors');
const mongoose = require('mongoose');

const app = express();
const port = process.env.PORT || 5000;

app.use(cors());
app.use(express.json());

// Ini adalah contoh koneksi, Anda perlu menggantinya dengan URI MongoDB Anda sendiri
// Saya akan membuat file .env untuk ini nanti.
require('dotenv').config();

const uri = process.env.MONGO_URI; 

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true });
const connection = mongoose.connection;
connection.once('open', () => {
  console.log("MongoDB database connection established successfully");
})

const productsRouter = require('./routes/products');

app.use('/api/products', productsRouter);

app.get('/', (req, res) => {
  res.send('E-commerce backend is running!');
});

app.listen(port, () => {
    console.log(`Server is running on port: ${port}`);
});

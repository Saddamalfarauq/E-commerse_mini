// Jalankan script ini dengan: node scripts/seedProducts.js
require('dotenv').config();
const mongoose = require('mongoose');
const Product = require('../models/product.model');

const uri = process.env.MONGO_URI;

const products = [
  {
    name: 'Wireless Headphones Pro',
    description: 'Premium wireless headphones with noise cancellation',
    price: 299.99,
    category: 'Electronics',
    imageUrl: 'https://dummyimage.com/300x300/14B8A6/fff&text=Headphones'
  },
  {
    name: 'Smart Watch Series X',
    description: 'Advanced fitness tracking and health monitoring',
    price: 399.99,
    category: 'Electronics',
    imageUrl: 'https://dummyimage.com/300x300/FF6B6B/fff&text=Smart+Watch'
  },
  {
    name: 'Designer Backpack',
    description: 'Stylish and functional everyday backpack',
    price: 129.99,
    category: 'Fashion',
    imageUrl: 'https://dummyimage.com/300x300/4F46E5/fff&text=Backpack'
  },
  {
    name: 'Yoga Mat Premium',
    description: 'Non-slip premium yoga mat for all levels',
    price: 79.99,
    category: 'Sports',
    imageUrl: 'https://dummyimage.com/300x300/14B8A6/fff&text=Yoga+Mat'
  },
  {
    name: 'Coffee Maker Deluxe',
    description: 'Programmable coffee maker with thermal carafe',
    price: 199.99,
    category: 'Home & Garden',
    imageUrl: 'https://dummyimage.com/300x300/FF6B6B/fff&text=Coffee+Maker'
  },
  {
    name: 'Bluetooth Speaker',
    description: 'Portable wireless speaker with rich sound',
    price: 89.99,
    category: 'Electronics',
    imageUrl: 'https://dummyimage.com/300x300/4F46E5/fff&text=Speaker'
  }
];

mongoose.connect(uri, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(async () => {
    await Product.deleteMany({});
    await Product.insertMany(products);
    console.log('Produk berhasil di-seed!');
    mongoose.disconnect();
  })
  .catch(err => {
    console.error('Gagal koneksi atau insert:', err);
    mongoose.disconnect();
  });

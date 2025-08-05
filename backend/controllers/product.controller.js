const Product = require('../models/product.model');

// Mengambil semua produk
const getProducts = async (req, res) => {
    try {
        const { name, category } = req.query;
        const filter = {};

        if (name) {
            filter.name = { $regex: name, $options: 'i' }; // Pencarian case-insensitive
        }

        if (category) {
            filter.category = category;
        }

        const products = await Product.find(filter);
        res.json(products);
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
};

// Mengambil satu produk berdasarkan ID
const getProductById = async (req, res) => {
    try {
        const product = await Product.findById(req.params.id);
        res.json(product);
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
};

// Menambah produk baru
const addProduct = (req, res) => {
    const { name, description, price, category, imageUrl } = req.body;

    const newProduct = new Product({
        name,
        description,
        price,
        category,
        imageUrl,
    });

    newProduct.save()
        .then(() => res.json('Product added!'))
        .catch(err => res.status(400).json('Error: ' + err));
};

// Memperbarui produk berdasarkan ID
const updateProduct = async (req, res) => {
    try {
        const { name, description, price, category, imageUrl } = req.body;
        await Product.findByIdAndUpdate(req.params.id, { name, description, price, category, imageUrl });
        res.json('Product updated!');
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
};

// Menghapus produk berdasarkan ID
const deleteProduct = async (req, res) => {
    try {
        await Product.findByIdAndDelete(req.params.id);
        res.json('Product deleted.');
    } catch (err) {
        res.status(400).json('Error: ' + err);
    }
};

module.exports = {
    getProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct,
};
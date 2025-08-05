const router = require('express').Router();
const {
    getProducts,
    getProductById,
    addProduct,
    updateProduct,
    deleteProduct
} = require('../controllers/product.controller');

// Mengambil semua produk
router.route('/').get(getProducts);

// Menambah produk baru
router.route('/add').post(addProduct);

// Mengambil, memperbarui, dan menghapus produk berdasarkan ID
router.route('/:id')
    .get(getProductById)
    .put(updateProduct)
    .delete(deleteProduct);

module.exports = router;

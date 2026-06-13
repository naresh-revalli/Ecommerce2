const express = require('express');
const router = express.Router();
const {
    getCart,
    addToCart,
    updateCart,
    removeFromCart
} = require('../controllers/cartController');
const auth = require('../middleware/auth');

// All cart routes are protected
router.get('/', auth, getCart);
router.post('/add', auth, addToCart);
router.put('/update', auth, updateCart);
router.delete('/:id', auth, removeFromCart);

module.exports = router;
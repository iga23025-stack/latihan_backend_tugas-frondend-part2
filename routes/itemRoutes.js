const express = require('express');
const { getItems, createItem, updateItem, deleteItem } = require('../controllers/itemController');
const verifyToken = require('../middleware/verifyToken');
const router = express.Router();

router.get('/', verifyToken, getItems);
router.post('/', verifyToken, createItem);
router.put('/:id', verifyToken, updateItem);
router.delete('/:id', verifyToken, deleteItem);

module.exports = router;

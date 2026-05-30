const express = require('express');
const router = express.Router();
router.post('/pdf/:id', (req, res) => res.json({ message: 'pdf endpoint' }));
router.post('/word/:id', (req, res) => res.json({ message: 'word endpoint' }));
module.exports = router;

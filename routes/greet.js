const express = require('express');
const router = express.Router();

// Greet route
router.get('/', (req, res) => {
    res.json({ message: 'Hello from auto-project!' });
});

module.exports = router;
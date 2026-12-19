const express = require('express');
const centerController = require('../controllers/center.controller');

const router = express.Router();

// GET /api/center
router.get('/', centerController.getCenter);

module.exports = router;

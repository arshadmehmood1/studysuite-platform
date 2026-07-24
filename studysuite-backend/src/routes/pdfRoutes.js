const express = require('express');
const router = express.Router();
const pdfController = require('../controllers/pdfController');
const upload = require('multer')({ storage: require('multer').memoryStorage() });

// Example PDF Route
router.post('/merge', upload.array('files'), pdfController.mergePdfs);

module.exports = router;

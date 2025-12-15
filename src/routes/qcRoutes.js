const express = require('express');
const router = express.Router();
const QCController = require('../controllers/qcController');

// CRUD routes
router.post('/quality-controls', QCController.create);
router.get('/quality-controls', QCController.getAll);
router.get('/quality-controls/:id', QCController.getById);
router.put('/quality-controls/:id', QCController.update);
router.delete('/quality-controls/:id', QCController.delete);

// Document generation routes
router.get('/quality-controls/:id/excel', QCController.generateExcel);
router.get('/quality-controls/:id/pdf', QCController.generatePDF);

module.exports = router;
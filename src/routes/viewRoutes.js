const express = require('express');
const router = express.Router();
const ViewController = require('../controllers/viewController');

// Páginas
router.get('/', ViewController.index);
router.get('/create', ViewController.createForm);
router.get('/edit/:id', ViewController.editForm);
router.get('/view/:id', ViewController.view);

// Acciones
router.post('/create', ViewController.create);
router.post('/update/:id', ViewController.update);
router.post('/delete/:id', ViewController.delete);

module.exports = router;
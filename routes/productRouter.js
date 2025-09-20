const express = require('express');
const productRouter = express.Router();
const ctrl = require('../Controllers/productController');

/**
 * @swagger
 * /products:
 *   get:
 *     summary: Get product list (view)
 */
productRouter.get('/', ctrl.index);
productRouter.get('/new', ctrl.newForm);
productRouter.post('/', ctrl.create);
productRouter.get('/:id/edit', ctrl.editForm);
productRouter.put('/:id', ctrl.update);
productRouter.delete('/:id', ctrl.delete);

module.exports = productRouter;

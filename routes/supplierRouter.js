const express = require('express');
const supplierRouter = express.Router();
const ctrl = require('../Controllers/SupplierController');

/**
 * @swagger
 * /suppliers:
 *   get:
 *     summary: Get supplier list (view)
 */
supplierRouter.get('/', ctrl.index);
supplierRouter.get('/new', ctrl.newForm);
supplierRouter.post('/', ctrl.create);
supplierRouter.get('/:id/edit', ctrl.editForm);
supplierRouter.put('/:id', ctrl.update);
supplierRouter.delete('/:id', ctrl.delete);

module.exports =supplierRouter;

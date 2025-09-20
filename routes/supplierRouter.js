const express = require('express');
const supplierRouter = express.Router();
const ctrl = require('../Controllers/SupplierController');

/**
 * @swagger
 * tags:
 *   name: Suppliers
 *   description: Quản lý nhà cung cấp
 */

/**
 * @swagger
 * /suppliers:
 *   get:
 *     summary: Lấy danh sách tất cả nhà cung cấp
 *     tags: [Suppliers]
 *     responses:
 *       200:
 *         description: Danh sách nhà cung cấp
 */
supplierRouter.get('/', ctrl.index);

/**
 * @swagger
 * /suppliers:
 *   post:
 *     summary: Tạo mới nhà cung cấp
 *     tags: [Suppliers]
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             required:
 *               - name
 *             properties:
 *               name:
 *                 type: string
 *               address:
 *                 type: string
 *               phone:
 *                 type: string
 *     responses:
 *       201:
 *         description: Nhà cung cấp đã được tạo
 */
supplierRouter.post('/', ctrl.create);

/**
 * @swagger
 * /suppliers/{id}:
 *   put:
 *     summary: Cập nhật thông tin nhà cung cấp
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Supplier ID
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *     responses:
 *       200:
 *         description: Cập nhật thành công
 */
supplierRouter.put('/:id', ctrl.update);

/**
 * @swagger
 * /suppliers/{id}:
 *   delete:
 *     summary: Xóa nhà cung cấp
 *     tags: [Suppliers]
 *     parameters:
 *       - in: path
 *         name: id
 *         required: true
 *         schema:
 *           type: string
 *         description: Supplier ID
 *     responses:
 *       200:
 *         description: Xóa thành công
 */
supplierRouter.delete('/:id', ctrl.delete);

// Các route phục vụ view form
supplierRouter.get('/new', ctrl.newForm);
supplierRouter.get('/:id/edit', ctrl.editForm);

module.exports = supplierRouter;

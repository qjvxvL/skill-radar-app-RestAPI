const express = require('express');
const router = express.Router();
const UserController = require('../controllers/userController');

// CREATE - POST New User
router.post('/', UserController.createNewUser);

// READ - GET All Users
router.get('/', UserController.getAllUsers);

// READ - GET User by ID
router.get('/:id', UserController.getUserById);

// UPDATE - PATCH User (Partial Update)
router.patch('/:id', UserController.updateUser);

// DELETE - DELETE User
router.delete('/:id', UserController.deleteUser);

module.exports = router;
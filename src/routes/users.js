const express = require('express');
const router = express.Router();
const usersController = require('../controllers/usersController');

router.post('/', usersController.createUser);
router.post('/register', usersController.register);
router.post('/login', usersController.login);
router.get('/:id', usersController.getProfile);
router.get('/', usersController.getUsers);
router.put('/:id', usersController.updateProfile);
router.delete('/:id', usersController.deleteUser);

module.exports = router;

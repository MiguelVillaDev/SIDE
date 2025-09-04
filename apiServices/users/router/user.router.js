const express = require('express');
const {getUsers , getOneUser, createUser, updateUser, deleteUser} = require('../controller/user.controller');

const router = express.Router();

router.get('/', getUsers);
router.get('/:id',getOneUser);
router.post('/', createUser);
router.patch('/:id', updateUser);
router.delete('/:id', deleteUser);

module.exports = router;

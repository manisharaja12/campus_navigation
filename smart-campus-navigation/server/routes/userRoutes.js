const express = require('express');
const ctrl = require('../controllers/userController');

const router = express.Router();

router.get('/', ctrl.listUsers);
router.post('/', ctrl.createUser);

module.exports = router;

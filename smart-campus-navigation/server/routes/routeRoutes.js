const express = require('express');
const ctrl = require('../controllers/routeController');

const router = express.Router();

router.get('/', ctrl.getRoute);
router.post('/', ctrl.getRoute);

module.exports = router;

const express = require('express');
const ctrl = require('../controllers/locationController');

const router = express.Router();

router.get('/', ctrl.listLocations);
router.get('/:id', ctrl.getLocation);
router.post('/', ctrl.createLocation);
router.put('/:id', ctrl.updateLocation);
router.delete('/:id', ctrl.deleteLocation);

module.exports = router;

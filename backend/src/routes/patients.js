const express = require('express');
const router = express.Router();
const { fetchAllPatients, addPatients, editPatients, deletePatients } = require('../controllers/patientsController');
// const {
//   validateAddPatients,
//   validateEditPatients,
// } = require('../middleware/validation');

router.get('/patients', fetchAllPatients);
router.post('/patients', addPatients);
router.put('/patients/:id', editPatients);
router.delete('/patients/:id', deletePatients);

module.exports = router;
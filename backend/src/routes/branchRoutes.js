const express = require('express');
const {
  listBranches,
  addBranch,
  editBranch,
  removeBranch,
} = require('../controllers/branchController');
const { authenticate, authorizeRoles } = require('../middleware/authMiddleware');
const { ROLES } = require('../config/roles');

const router = express.Router();

router.get('/', authenticate, listBranches);
router.post('/', authenticate, authorizeRoles(ROLES.SUPER_ADMIN), addBranch);
router.put('/:id', authenticate, authorizeRoles(ROLES.SUPER_ADMIN), editBranch);
router.delete('/:id', authenticate, authorizeRoles(ROLES.SUPER_ADMIN), removeBranch);

module.exports = router;

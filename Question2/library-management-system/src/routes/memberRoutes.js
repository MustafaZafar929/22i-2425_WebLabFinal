const express = require('express');
const router = express.Router();
const memberController = require('../controllers/memberController');
const auth = require('../middleware/auth');
const authorize = require('../middleware/roles');
const validate = require('../middleware/validate');
const { updateMemberStatusValidator } = require('../validators/memberValidators');

// All routes require librarian or admin role
router.use(auth);
router.use(authorize('librarian', 'admin'));

router.get('/', memberController.getAllMembers);
router.patch('/:id/status', updateMemberStatusValidator, validate, memberController.updateMemberStatus);

module.exports = router;

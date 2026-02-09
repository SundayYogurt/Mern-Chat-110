const { Router } = require('express');
const router = Router();
const {
  register,
  login,
} = require('../controllers/userController');

// routes
// allow base POST /api/v1/user for creating new users
router.post('/register', register);

router.post('/login', login);

module.exports = router;

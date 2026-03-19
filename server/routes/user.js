const { Router } = require('express');
const router = Router();
const {
  register,
  login,
  logout,
  updateProfile,
  checkAuth
} = require('../controllers/userController');
const { protectedRoute } = require('../middleware/auth.middleware');

// routes
// allow base POST /api/v1/user for creating new users
router.post('/register', register);

router.post('/login', login);

router.post('/logout', logout);

router.put("/update-profile",protectedRoute,updateProfile);

router.get('/check', protectedRoute, checkAuth);

module.exports = router;

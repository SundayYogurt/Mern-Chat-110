const { Router } = require('express');
const router = Router();

const { getUsersForSideBar, getMessages, sendMessage } = require('../controllers/messageController');
const { protectedRoute } = require('../middleware/auth.middleware');

// routes
router.get('/users', protectedRoute, getUsersForSideBar);

router.get('/:id', protectedRoute, getMessages);

router.post('/send/:id', protectedRoute, sendMessage);

module.exports = router;
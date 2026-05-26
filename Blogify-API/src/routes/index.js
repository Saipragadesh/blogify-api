const express = require('express');
const router = express.Router();

const postRouter = require('./posts.routes');
const authRouter = require('./auth.routes');

// Delegate routes
router.use('/auth', authRouter);
router.use('/posts', postRouter);

module.exports = router;
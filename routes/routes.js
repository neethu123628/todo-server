const express = require('express');
const router = express.Router();

// Controllers
const authController = require('../controller/authController');
const todoController = require('../controller/todoController');

// Middleware
const authMiddleware = require('../middleware/authMiddleware');

/* =====================================================
   AUTH ROUTES
   Base URL: /api/auth
===================================================== */

router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

/* =====================================================
   TODO ROUTES (PROTECTED)
   Base URL: /api/todos
===================================================== */

router.post('/todos', authMiddleware, todoController.addTodo);
router.get('/todos', authMiddleware, todoController.getTodos);
router.get('/todos/today', authMiddleware, todoController.getTodayTodos);
router.put('/todos/:id/complete', authMiddleware, todoController.completeTodo);
router.delete('/todos/:id', authMiddleware, todoController.deleteTodo);

module.exports = router;

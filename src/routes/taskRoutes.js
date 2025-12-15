const express = require('express');
const router = express.Router();
const taskController = require('../controllers/taskController');


router.get('/items', taskController.getAllTasks);
router.get('/items/:id', taskController.getTaskById);
router.post('/items', taskController.createTask);
router.put('/items/:id', taskController.updateTask);
router.delete('/items/:id', taskController.deleteTask);


router.get('/info', taskController.getInfo);

module.exports = router;
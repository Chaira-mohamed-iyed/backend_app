const fs = require('fs');
const path = require('path');


const dataPath = path.join(__dirname, '../data/tasks.json');


const readData = () => {
    const jsonData = fs.readFileSync(dataPath);
    return JSON.parse(jsonData);
};


const writeData = (data) => {
    fs.writeFileSync(dataPath, JSON.stringify(data, null, 2));
};


const getAllTasks = (req, res) => {
    const tasks = readData();
    res.status(200).json(tasks);
};


const getTaskById = (req, res) => {
    const tasks = readData();
    const task = tasks.find(t => t.id === parseInt(req.params.id));
    
    if (!task) {
        return res.status(404).json({ message: 'Task not found' });
    }
    res.status(200).json(task);
};


const createTask = (req, res) => {
    const tasks = readData();
    const newTask = {
        id: Date.now(), 
        title: req.body.title,
        completed: false
    };

    tasks.push(newTask);
    writeData(tasks);
    
    res.status(201).json(newTask);
};


const updateTask = (req, res) => {
    const tasks = readData();
    const index = tasks.findIndex(t => t.id === parseInt(req.params.id));

    if (index === -1) {
        return res.status(404).json({ message: 'Task not found' });
    }

    
    tasks[index] = {
        ...tasks[index],
        ...req.body 
    };

    writeData(tasks);
    res.status(200).json(tasks[index]);
};


const deleteTask = (req, res) => {
    let tasks = readData();
    const newTasks = tasks.filter(t => t.id !== parseInt(req.params.id));

    if (tasks.length === newTasks.length) {
        return res.status(404).json({ message: 'Task not found' });
    }

    writeData(newTasks);
    res.status(200).json({ message: 'Task deleted successfully' });
};


const getInfo = (req, res) => {
    res.status(200).json({
        appName: process.env.APP_NAME,
        date: new Date().toISOString()
    });
};

module.exports = {
    getAllTasks,
    getTaskById,
    createTask,
    updateTask,
    deleteTask,
    getInfo
};
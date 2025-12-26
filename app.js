require('dotenv').config();

const express = require('express');
const cors = require('cors');
const app = express();
const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cors('*'));


let todos = [
    //In memory Data Array of Objects
    { id: 1, task: 'Finish Week 4 slides', completed: false },
    { id: 2, task: 'Deploy API (today!)', completed: true }
]
//GET ALL
app.get('/todos', (req, res) => res.status(200).json(todos));

app.post('/todos', (req, res) => {
    const { task } = req.body;
    if (!task) return res.status(400).json({ error: 'Task is required' });
    const newTodo = { id: todos.length + 1, task, completed: false };
    todos.push(newTodo);
    res.status(201).json(newTodo);
});

//GET ONE
app.get('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    res.status(200).json(todo);
});

app.patch('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const todo = todos.find(t => t.id === id);
    if (!todo) return res.status(404).json({ error: 'Todo not found' });
    Object.assign(todo, req.body);
    res.status(200).json(todo);
});

app.delete('/todos/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const lenBefore = todos.length;
    todos = todos.filter(t => t.id !== id);
    if (todos.length === lenBefore) return res.status(404).json({ error: 'Todo not found' });
    res.status(204).send();
});

app.listen(port, () => {
    console.log(`API is live on port ${port}`);
});
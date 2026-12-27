const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());

let todos = [
    { id: 1, text: 'Build Docker images', completed: true },
    { id: 2, text: 'Deploy to EC2', completed: false }
];

// Root route
app.get('/', (req, res) => {
    res.send('Backend is running! Visit /api/todos for data.');
});

// GET all todos
app.get('/api/todos', (req, res) => {
    res.json(todos);
});

// POST a new todo
app.post('/api/todos', (req, res) => {
    const text = req.body?.text;

    if (typeof text !== 'string' || text.trim() === '') {
        return res.status(400).json({ error: 'A non-empty text string is required' });
    }

    const newTodo = {
        id: Date.now(),
        text: text.trim(),
        completed: false
    };

    todos.push(newTodo);
    return res.status(201).json(newTodo);
});

// DELETE a todo
app.delete('/api/todos/:id', (req, res) => {
    const id = parseInt(req.params.id, 10);
    todos = todos.filter(t => t.id !== id);
    res.json({ message: 'Deleted' });
});

app.listen(PORT, '0.0.0.0', () => {
    console.log(`Backend running on port ${PORT}`);
});

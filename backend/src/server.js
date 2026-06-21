const pool = require('./db');
const express = require('express');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})

app.post('/tasks', async (req, res) => {
    const { title, description, priority, due_date, repeat_rule } = req.body;

    if (title == undefined || title.trim().length === 0) {
        res.status(400).json({ error: "title is missing or blank" });
        return;  
    }

    try {
        const result = await pool.query(
            'INSERT INTO tasks (title, description, priority, due_date, repeat_rule) VALUES ($1, $2, $3, $4, $5) RETURNING *', [title, description, priority, due_date, repeat_rule]
        );
        res.status(201).json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "something went wrong" });
    }
})

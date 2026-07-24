const query = require('pg/lib/native/query');
const pool = require('./db');
const express = require('express');
const cors = require('cors');

const app = express();
app.use(express.json());
app.use(cors());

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

app.get('/tasks', async (req, res) => {
    try {
        const result = await pool.query('SELECT * FROM tasks');
        res.json(result.rows);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "something went wrong" });
    }
})

app.patch('/tasks/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
        res.status(400).json({ error: "id must be a valid number"})
        return;
    }

    if (Object.keys(req.body).length === 0) {
        res.status(400).json({ error: "request body cannot be empty"});
        return;
    }
    
    let setParts = [], values = [];
    let i = 1;
    for (const [key, value] of Object.entries(req.body)) {
        setParts.push(`${key} = $${i}`);
        values.push(value);
        i += 1;
    }
    const finalSet = setParts.join(", ");
    values.push(id);
    try {
        const result = await pool.query(`UPDATE tasks SET ${finalSet} WHERE id = $${i} RETURNING *`, values);
        if (result.rows.length === 0) {
            res.status(404).json({ error: "no task with that id exists"});
            return;
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "something went wrong" });
    }
})

app.delete('/tasks/:id', async (req, res) => {
    const id = parseInt(req.params.id, 10);
    if (Number.isNaN(id)) {
        res.status(400).json({ error: "id must be a valid number"})
        return;
    }

    try {
        const result = await pool.query(`DELETE FROM tasks WHERE id = $1 RETURNING *`, [id])
        if (result.rows.length === 0) {
            res.status(404).json({ error: "no task with that id exists"});
            return;
        }
        res.json(result.rows[0]);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: "something went wrong" })
    }
})
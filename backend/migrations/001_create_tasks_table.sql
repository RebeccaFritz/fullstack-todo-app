CREATE TABLE tasks (
    id SERIAL PRIMARY KEY,
    title TEXT NOT NULL,
    description TEXT,
    priority TEXT DEFAULT 'none',
    is_done BOOLEAN DEFAULT false,
    created_at TIMESTAMP DEFAULT NOW(),
    due_date DATE,
    repeat_rule TEXT
)
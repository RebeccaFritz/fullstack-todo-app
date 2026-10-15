-- create the tags table
CREATE TABLE tags (
    id SERIAL PRIMARY KEY,
    label TEXT NOT NULL
        CHECK (LENGTH(TRIM(BOTH FROM label)) > 0)
);

-- make sure all tags are unique 
CREATE UNIQUE INDEX idx_unique_label
ON tags (
    TRIM(BOTH FROM LOWER(label))
); 

-- create the junction table
CREATE TABLE task_tag_junction (
    task_id INT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
    tag_id INT NOT NULL REFERENCES tags(id) ON DELETE CASCADE,
    PRIMARY KEY (task_id, tag_id)
);

CREATE INDEX idx_tag_id_task_id
ON task_tag_junction (
    tag_id, 
    task_id
);
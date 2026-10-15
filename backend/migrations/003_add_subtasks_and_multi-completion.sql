-- subtasks functionality
CREATE TABLE subtasks (
	id SERIAL PRIMARY KEY,
	description TEXT NOT NULL,
	task_id INT NOT NULL REFERENCES tasks(id) ON DELETE CASCADE,
	is_done BOOLEAN NOT NULL DEFAULT false
);

-- multi-completion functionality
ALTER TABLE tasks
-- how many times should the task be completed
ADD COLUMN completion_target INT NOT NULL DEFAULT 1
    CHECK (completion_target >= 1), 
-- how many times has the task been completed
ADD COLUMN completion_count INT NOT NULL DEFAULT 0
    CHECK (completion_count >= 0); 

-- set the multi-completion columns of existing tasks
UPDATE tasks
SET completion_count = 1
WHERE is_done = TRUE;

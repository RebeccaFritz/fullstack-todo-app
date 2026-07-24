import { useState, useEffect } from 'react';

interface Task {
    id: number;
    title: string;
    description: string | null;
    priority: string;
    is_done: boolean;
    created_at: string;
    due_date: string | null;
    repeat_rule: string | null;
}

type FetchStatus = 'loading' | 'success' | 'error';

export default function TaskList() {
    const [status, setStatus] = useState<FetchStatus>('loading');
    const [tasks, setTasks] = useState<Task[]>([]);

    useEffect(() => {
        fetch(`${import.meta.env.VITE_API_URL}/tasks`)
            .then(res => {
                if (!res.ok) throw new Error('Bad response'); //manually throw
                return res.json()
            })
            .then(data => {
                setTasks(data);
                setStatus('success');
            })
            .catch(err => {
                console.error(err);
                setStatus('error');
            });
    }, []); 

    if (status === 'loading') return <p>Loading tasks...</p>;
    if (status === 'error') return <p>Something went wrong. Try refreshing the page.</p>;

    // else: status === 'success'
    return (
        <ul>
            {tasks.map(task => (
                <li key={task.id}>{task.title}</li> 
            ))}
        </ul>       
    )
}
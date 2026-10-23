import { useState, useEffect } from 'react';
import Task from "./Task";
import { type Priority, colors } from '@todo-app/shared';
import { HugeiconsIcon } from '@hugeicons/react';
import { ArrowUpDownIcon, PlusSignIcon} from '@hugeicons/core-free-icons';
import Filter from '../icons/FilterIcon';
import "./TaskList.css";

interface Task {
    id: number;
    title: string;
    description: string | null;
    priority: Priority;
    is_done: boolean;
    created_at: string;
    due_date: string | null;
    repeat_rule: string | null;
}

type FetchStatus = 'loading' | 'success' | 'error';

export default function TaskList() {
    const [status, setStatus] = useState<FetchStatus>('loading');
    const [tasks, setTasks] = useState<Task[]>([]);

    console.info('TODO: Fix the border radius styling (breaks with zoom) \n\n File: TaskList.tsx');

    const handleAddTaskClick = () => {
        console.info('TODO: Add add task logic \n\n File: TaskList.tsx');
    }

    const handleFilterTasksClick = () => {
        console.info('TODO: Add filter logic \n\n File: TaskList.tsx');
    }

    const handleSortTasksClick = () => {
        console.info('TODO: Add sort logic \n\n File: TaskList.tsx');
    }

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
        <div className='task-list'>
            <div className='task-list__header'>
                <div className='task-list__header-content'></div>
                <div className='task-list__header-buttons'>
                    <button 
                        className='task-list__header-buttons--button' 
                        onClick={() => handleAddTaskClick()}
                        aria-label='add task'
                    >
                        <HugeiconsIcon icon={PlusSignIcon} size="var(--taskListHeaderButtonIconSize)" strokeWidth={1.5}/>
                    </button>
                    <button 
                        className='task-list__header-buttons--button' 
                        onClick={() => handleFilterTasksClick()}
                        aria-label='filter tasks'
                    >
                        <Filter primaryColor="currentColor" size="var(--taskListHeaderButtonIconSize)" secondaryColor={colors.accentTertiary}/>
                    </button>
                    <button 
                        className='task-list__header-buttons--button' 
                        onClick={() => handleSortTasksClick()}
                        aria-label='sort tasks'
                    >
                        <HugeiconsIcon icon={ArrowUpDownIcon} size="var(--taskListHeaderButtonIconSize)" strokeWidth={1.5}/>
                    </button>
                </div>
            </div>
            <div className='task-list__main-scroller'>
                <div className='task-list__main-content'>
                    {tasks.map(task => (
                        <Task 
                            key={task.id}
                            title={task.title} 
                            description={task.description}
                            priority={task.priority} 
                            is_done={task.is_done}
                            due_date={task.due_date}/>
                    ))}
                </div>
            </div>
        </div>       
    )
}
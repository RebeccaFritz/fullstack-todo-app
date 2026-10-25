import React from "react";
import { type Priority, getPriorityStyle, getTaskStyle} from '@todo-app/shared';
import { HugeiconsIcon } from '@hugeicons/react';
import { Progress01Icon } from '@hugeicons/core-free-icons'; // `Progress04Icon` will be used for the "doing" state once the three state system is implemented
import RadioButtonFilled from '../icons/RadioButtonFilled'
import "./Task.css";

interface TaskProps { // TO DO: This will be the same as the TaskProps interface in `TaskList.tsx`. I need to choose one place to have it and figure out how to import it so that I am not rewriting code
    // id: number;
    title: string;
    description: string | null;
    priority: Priority;
    is_done: boolean;  
    // created_at: string;
    due_date: string | null;
    // repeat_rule: string | null;
}

const Task: React.FC<TaskProps> = (props) => {
    const priorityStyle = getTaskStyle(props.priority, props.is_done);
    let mainClass = props.is_done ? "task__main strike" : "task__main";

    console.warn('BUG: If the user zooms in, the text overflows onto the button \n\n File: Task.tsx | Date: 10/24/2026');

    const handleTaskClick = () => {
        console.warn('TODO: Add onClick logic \n\n File: Task.tsx');
    }

    return (
        <div className="task" 
            style={{
                backgroundColor: priorityStyle.background,
                borderColor: priorityStyle.banner
        }}>
            <button 
                className="task__button" 
                style={{
                    color: priorityStyle.text,
                    backgroundColor: priorityStyle.banner}}
                onClick={() => handleTaskClick()}
                aria-label={`Update task status`}
            >
                <StatusIcon 
                    status={props.is_done} 
                />
            </button>
            <div className={mainClass} style={{color: priorityStyle.text}}>
                <div className="body-font bold">
                    {props.title}
                </div>
                <Description 
                    description={props.description}
                />
                <div 
                    className="
                        x-small-font 
                        bold
                        task__main__due-date" 
                    style={{color: priorityStyle.text}}
                >
                    {formatDate(props.due_date)}
                </div>
            </div>
        </div>
    )
}

interface StatusIconProps {
    status: boolean;
}

function StatusIcon({ status }: StatusIconProps) {
    if (status) {
        return <RadioButtonFilled className="task__button-icon" size="var(--taskButtonIconSize)"/>
    } 
    return <HugeiconsIcon icon={Progress01Icon} size="var(--taskButtonIconSize)" strokeWidth={1.5} className="task__button-icon"/>
}

function Description({ description }: { description: string | null }) {
    if (description !== null) {
        return (
            <div className="small-font task__main__description">
                {description}
            </div>
        )
    }
}

// transform a due_date string from ISO format (e.g. 2026-09-01T05:00:00.000Z) to MDY format (e.g. 09/01/2026)
function formatDate(due_date: string | null): string | null {
    if ( typeof due_date === "string") {
        const dateArray = due_date.split("-")
        return dateArray[1] + "/" + dateArray[2].slice(0,2) + "/" + dateArray[0]
    }
    return due_date
}

export default Task;

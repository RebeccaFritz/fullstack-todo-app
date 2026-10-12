import React from "react";
import { useState, useEffect } from 'react';
import { HugeiconsIcon } from '@hugeicons/react';
import { Key, Tag01Icon} from '@hugeicons/core-free-icons';
import "./TagFilter.css";

interface TagProps {
    id: number;
    title: string;
}

export default function TagFilter() {
    const [tags, setTags] = useState<TagProps[]>([]);

    useEffect(() => {
        setTags([
            { id: 1, title: "lorem" },
            { id: 2, title: "ipsum" },
            { id: 3, title: "dolorem" },
        ]);
    }, []);

    console.info("TO DO: \n    1. create \`tags\` table \n    2. add \`tags\` column to \`tasks\` table \n    3. fetch all \`tags\` from the database \n    4. map over the \`tags\` and display them \n\n file: TagFilter.tsx"); // see TaskList.tsx for data fetching example
    
    return (
        <div className="tag-filter">
            <HugeiconsIcon 
                className="tag-filter__icon" 
                icon={Tag01Icon} 
                size={24} 
                strokeWidth={1.5} 
            />
            <div className="tag-filter__tag-list">
                {tags.map(tag => (
                    <Tag 
                        key={tag.id}
                        title={tag.title}/>
                ))}
            </div>
        </div>
    )
}

function Tag({ title }: {title: string}) {
    const handleTagClick = () => {
        console.log(`Filtered by ${title} tag`);
        console.info('TODO: Add filter logic \n\n File: TagFilter.tsx');
    }

    return (
        <button 
            className="tag-filter__button small-font"
            onClick={() => handleTagClick()}
            aria-label={`Filter by ${title} tag`}
        >
            {title}
        </button>
    )
}
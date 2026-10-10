import "./Sidebar.css";
import PriorityFilter from './PriorityFilter';
import TagFilter from './TagFilter';

export default function Sidebar() {
    return (
        <div className="sidebar">
            <PriorityFilter />
            <TagFilter />
        </div>
    )
}
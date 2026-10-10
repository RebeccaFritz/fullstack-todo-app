import "./Sidebar.css"
import PriorityFilter from './PriorityFilter'

export default function Sidebar() {
    return (
        <div className="sidebar">
            <PriorityFilter />
            <div style={{flex: 1}}></div>
        </div>
    )
}
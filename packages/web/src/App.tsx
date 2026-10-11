import "./App.css";
import TaskList from "./components/TaskList";
import Sidebar from './components/Sidebar';

export default function App() {
    return (
        <div className="grid">
            <div className="header"></div> 
            <Sidebar />
            <div className="main">
                <TaskList />
            </div>
        </div>
    );
}

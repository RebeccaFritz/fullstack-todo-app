import "./App.css";
import TaskList from "./components/TaskList";
import Sidebar from './components/Sidebar';

export default function App() {
    return (
        <div>
            <div className="header"></div> 
            <div className="main-wrapper">
                <Sidebar />
                <div className="main-content">
                    <TaskList />
                </div>
            </div>
        </div>
    );
}

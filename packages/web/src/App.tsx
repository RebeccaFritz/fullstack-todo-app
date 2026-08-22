import { colors } from '@todo-app/shared';
import "./App.css";
import TaskList from "./components/TaskList";
import Sidebar from './components/Sidebar';

export default function App() {
    return (
        <div style={{backgroundColor: colors.background}}>
            <div className="header" style={{backgroundColor: colors.surfaceHeader}}></div> 
            <div className="main-wrapper">
                <Sidebar />
                <div className="main-content">
                    <div className='task-list-container' style={{borderColor: colors.surfaceHeader}}>
                        <TaskList />
                    </div>
                </div>
            </div>
        </div>
    );
}

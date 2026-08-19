import { colors } from '@todo-app/shared';
import "./App.css";
import TaskList from "./components/TaskList";

export default function App() {
    return (
        <div style={{backgroundColor: colors.background}}>
            <div className="header" style={{backgroundColor: colors.surfaceHeader}}></div> 
            <div className="main-wrapper">
                <div className="sidebar" style={{backgroundColor: colors.surfaceHeader}}></div>
                <div className="main-content">
                    <TaskList />
                </div>
            </div>
        </div>
    );
}

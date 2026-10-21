import "./App.css";
import TaskList from "./components/TaskList";

export default function App() {
    return (
        <div className="grid">
            <div className="header">
                <h1 className="title-font header__title">Ad Astra Per Aspera</h1>
            </div> 
            <div className="main">
                <TaskList />
            </div>
        </div>
    );
}

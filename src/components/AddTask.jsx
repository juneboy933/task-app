import { useEffect, useState } from "react"
import './AddTask.css'

const AddTask = () => {
    const [task, setTask] = useState('');
    const [tasks, setTasks] = useState(() => {
        try {
            const savedTask = localStorage.getItem("tasks");
            return savedTask ? JSON.parse(savedTask) : [];
        } catch (error) {
            console.error("Error loading tasks", error);
            return [];
        }
    });
    

    // Store our tasks
    useEffect(() => {
        localStorage.setItem('tasks', JSON.stringify(tasks));
    },[tasks]);

    const handleSubmit = (e) => {
        e.preventDefault();
        if(!task.trim()) return;
        try {
            setTasks(prev => [...prev,
                {
                    id: `${Date.now()}-${Math.floor(Math.random() * 1000)}`,
                    name: task,
                    complete: false,
                }
            ]);
            setTask('');
        } catch (error) {
            console.log(error);
        }
    }

    const handleDelete = (id) => {
        setTasks(prev => prev.filter(t => t.id !== id));
    }

    const toggleComplete = (id) => {
        setTasks(prev => 
            prev.map(t => t.id === id ? {...t, complete: !t.complete} : t)
        );
    }

  return (
    <div className="add-task">
        <form onSubmit={handleSubmit}>
            <input 
                type="text"  
                placeholder="Enter a new task..."
                value={task}
                onChange={(e) => setTask(e.target.value)}/>
            <button type="submit">Add</button>
        </form>
        {tasks.length === 0 ? <p> No tasks to show. Add a new task</p> : (
            <div className="tasks">
                <ul className="task-list">
                    {tasks.map(t => (
                        <li key={t.id} className={`item ${t.complete ? 'complete' : ''}`}>
                            {t.name}
                            <div className="cta-btn">
                                <button className="complete-btn" onClick={() => toggleComplete(t.id)}>
                                    {t.complete ? 'Undo' : 'Complete'}
                                </button>
                                <button className="delete-btn" onClick={() => handleDelete(t.id)}>Delete</button>
                            </div>
                        </li>
                    ))}
                </ul>
            </div>
        )}
        </div>
  )
}

export default AddTask

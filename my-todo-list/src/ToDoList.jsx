import React, {useState} from 'react';
import './ToDoList.css';

function ToDoList() {
    const [tasks, setTasks] = useState([]);
    const [newTask, setNewTask] = useState("");

    const [editingIndex, setEditingIndex] = useState(-1);
    const [editedTask, setEditedTask] = useState("");

    function addTask() {
        setTasks(t => [...t, newTask]);
        setNewTask("");
    }

    function handleInputChange(event) {
        setNewTask(event.target.value);
    }

    function deleteTask(index) {
        const updatedTasks = tasks.filter((t, i) => index !== i);
        setTasks(updatedTasks);
    }

    function moveUp(index) {
        if(index > 0) {
            const updatedTasks = [...tasks];

            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];

            setTasks(updatedTasks);
        }
    }

    function moveDown(index) {
        if(index < tasks.length - 1) {
            const updatedTasks = [...tasks];

            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];

            setTasks(updatedTasks);
        }
    }

    function handleEditTask(index) {
        setEditingIndex(index);
        setEditedTask(tasks[index]);
    }

    function handleEditInputChange(event) {
        setEditedTask(event.target.value);
    }

    function handleSaveTask(index) {
        if(editedTask.trim() === "") {
            deleteTask(index);
        }
        
        else {
            const updatedTasks = [...tasks];
            updatedTasks[index] = editedTask;
            setTasks(updatedTasks);
        }
        setEditingIndex(-1);
        setEditedTask("");
    }

    return (
        <div id = "to-do-list-container">
            <div id ="h2">
            <h2>To-Do-List</h2>
            
            <ol>
                {tasks.map((task, index) =>
                    <li key = {index}>
                        {index === editingIndex ? (
                                    <>
                                        <input 
                                            type="text"
                                            value={editedTask}
                                            onChange={handleEditInputChange}
                                        />

                                        <button onClick={() => handleSaveTask(index)}>Save</button>
                                    </>
                                        ) :( 
                                            <>
                                            {task} 
                                            <button onClick={() => deleteTask(index)}>Delete</button>
                                            <button onClick={() => moveUp(index)}>⬆️</button>
                                            <button onClick={() => moveDown(index)}>⬇️</button>
                                            <button onClick={() => handleEditTask(index)}>📝</button>
                                            </> 
                                            )}
                                            </li>
                )}
                                        
            </ol>

            <input value= {newTask} onChange = {handleInputChange} type="text" placeholder="Enter a task" />
            <button onClick={addTask} > Add </button>
            </div>
        </div>
    );
}

export default ToDoList;
import { useState } from "react";

function Todo() {
    const [tasks, setTasks] = useState(["Wake Up"
    ]);
    const [newTasks, setNewTasks] = useState("");

    function handleInputChange(e) {
        setNewTasks(e.target.value);
    }

    function handleAddTask() {
        if (newTasks.trim() !== "") {
        setTasks(t => [...t , newTasks]);
        setNewTasks("")
        }

    }

    function handleRemoveTask(index) {
        const updatedTask = tasks.filter((element,i) => i !==index);
        setTasks(updatedTask);
    }

    function handleMoveTaskUp(index) {
        if(index > 0) {
            const updatedTask = [...tasks];
            [updatedTask[index]   , updatedTask[index-1]] = 
            [updatedTask[index-1] , updatedTask[index]]

            setTasks(updatedTask);
        }
       
    }

    function handleMoveTaskDown (index) {
        if(index < tasks.length - 1) {
            const updatedTask = [...tasks];
            [updatedTask[index]   , updatedTask[index+1]] = 
            [updatedTask[index+1] , updatedTask[index]]

            setTasks(updatedTask);
        }
    }

    return (
        <>
            <div className="Container">
                <div className="inner-Container">
                    <h1 className="Heading">To Do List</h1>
                    <input className="input-box" type="text" placeholder="Enter a Task" onChange={handleInputChange} />
                    <button className="Add-button" onClick={handleAddTask}>Add Task</button>
                </div>

                <div className="inner-container2">
                    <ol>
                        {tasks.map((task, index) =>
                            <li key={index} className="Lists">
                                <span className="Task-list">{task}</span>
                                <button className="Delete-btn" onClick={() =>handleRemoveTask (index)}>Delete</button>
                                <button className="MoveUp-btn" onClick={() => handleMoveTaskUp (index)}>☝️</button>
                                <button className="MoveDown-btn" onClick={() => handleMoveTaskDown(index)}>👇</button>
                            </li>
                        )}
                    </ol>

                </div>
            </div>
        </>
    );
}

export default Todo;
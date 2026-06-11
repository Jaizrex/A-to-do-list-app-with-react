import React, { useState } from "react";

function TodoList() {

    const [tasks, setTasks] = useState(["take a shower", "do homework", "go to the gym"]);
    const [newTasks, setNewTasks] = useState("");

    function handleInputChange(event) {
        setNewTasks(event.target.value);
    }
    function addTask() {
        if (newTasks.trim() !== "") {
            setTasks(t => [...tasks, newTasks]);
            setNewTasks("")
        }
    }
    function deleteTask(index) {
        const updatedTasks = tasks.filter((_, i) => i !== index);
        setTasks(updatedTasks)

    }
    function moveTaskUp(index) {
        if (index > 0) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index - 1]] = [updatedTasks[index - 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }
    function moveTaskDown(index) {
        if (index < tasks.length - 1) {
            const updatedTasks = [...tasks];
            [updatedTasks[index], updatedTasks[index + 1]] = [updatedTasks[index + 1], updatedTasks[index]];
            setTasks(updatedTasks);
        }
    }

    return (
        <>
            <div className="flex  flex-col justify-center items-center mt-25 mb-2.5">
                <div className="to-do-list text-center  mb-5 ">
                    <h1 className="font-bold text-8xl text-white mb-3">To-Do-List</h1>

                    <div className="mt-2.5">
                        <input type="text" className="text-[1.6rem] p-2.5 border-[3px] border-gray-200 rounded text-[hsla(0, 0%, 0%, 0.5)] bg-white"placeholder="Enter a task..." value={newTasks} onChange={handleInputChange}/>
                        <button className="add-btn bg-green-500 hover:bg-green-600 h-[64.39px]" onClick={addTask}>Add</button>
                    </div>
                </div>
                <ol >
                    {tasks.map((task, index) => <li key={index} className="text-[2rem] font-bold p-3.75 bg-gray-50 mb-2.5 border-3 border-gray-200 rounded-[5px] flex items-center "><span className="text flex-1">{task}</span><button className="delete-btn bg-red-500 hover:bg-red-600 px-2 py-3 text-2xl ml-2.5" onClick={() => deleteTask(index)}>Delete</button><button className="move-btn bg-blue-500 hover:bg-blue-600 px-2 py-3 text-2xl ml-2.5" onClick={() => moveTaskUp(index)}>👆</button><button className="move-btn bg-blue-500 hover:bg-blue-600 px-2 py-3 text-2xl ml-2.5" onClick={() => moveTaskDown(index)}>👇</button></li>)}
                </ol>
            </div>
        </>
    )
}
export default TodoList;
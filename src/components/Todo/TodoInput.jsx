import { useState } from "react";

function TodoInput({ addTodo }) {


    const [todo, setTodo] = useState("");

    return (

        <div className="mt-3">
            

            <input type="text" className="bg-white dark:bg-gray-900 text-black dark:text-white border-2 rounded-md px-3 py-2 mr-3" placeholder="Insert a task"
                value={todo} onChange={(e) => setTodo(e.target.value)}
                onKeyDown={(e) => {
                    if (e.key === "Enter") {
                        addTodo(todo);
                        setTodo("");
                    }
                }}
            />

            <button className="rounded-md bg-purple-500 text-white px-4 py-2 hover:bg-purple-600 active:bg-purple-700" 
            onClick={() => {
                addTodo(todo);
                setTodo("");
                }}>Add new item</button>
        </div>
    )
}

export { TodoInput }

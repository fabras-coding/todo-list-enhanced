import { useEffect, useState } from "react"
import { TodoInput } from "./TodoInput";
import { TodoItem } from "./TodoItem";
import { TodoFilter } from "./TodoFilter";



export default function TodoList() {

    const [todoList, setTodoList] = useState([]);
    const [filter, setFilter] = useState("all");


    useEffect(() => {
        const stored = localStorage.getItem("todos");
        if (stored) {
            setTodoList(JSON.parse(stored));

        }

    }, []);

    useEffect(() => {
        if (todoList.length > 0)
            localStorage.setItem("todos", JSON.stringify(todoList));
    }, [todoList]);

    function addTodo(todo) {
        if (todo.trim() === "") {
            alert("Please enter a valid todo item.");
            return;
        }

        if (todoList.some(item => item.text.toLowerCase() === todo.toLowerCase())) {
            alert("This todo item already exists.");
            return;
        }

        setTodoList([...todoList, { id: crypto.randomUUID(), text: todo, finished: false }]);

    }

    function finishItem(id) {
        const newList = todoList.map((item, i) => {
            if (item.id === id) {
                return { ...item, finished: !item.finished };
            }
            return item;
        });
        setTodoList(newList);
    }

    function applyFilter(filter) {
        setFilter(filter);

    }

    function clearList() {
        if (confirm("Are you sure you want to clear the list?")) {
            setTodoList([]);
            localStorage.removeItem("todos");
            setFilter("all");
        }
    }

    const visibleItems = todoList ? todoList.filter(item => {
        if (filter === "finished") return item.finished;
        if (filter === "unfinished") return !item.finished;
        return true; // all
    }) : [];

    return (

        <div className="mt-4 pb-40">
            <h3 className="text-3xl font-bold">
                Todo List
                <span className="text-sm font-normal text-gray-500 ml-2"> with localStorage</span>
                </h3>
            <TodoInput addTodo={addTodo} />
            {visibleItems.map((todo) => (
                <TodoItem
                    key={todo.id}
                    id={todo.id}
                    text={todo.text}
                    finished={todo.finished}
                    finishItem={finishItem} />
            ))}
            <TodoFilter applyFilter={applyFilter} filter={filter} />
            {todoList != null && todoList.length > 0 && (
                <button className="mt-3 bg-red-500 text-white px-4 py-2 rounded" onClick={() => clearList()}>Clear List</button>
            )}
        </div>

    )
}
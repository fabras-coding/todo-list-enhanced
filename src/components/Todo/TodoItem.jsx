
function TodoItem({id, text, finished, finishItem}) {
    return (
        <div className="mt-3">
            <input className="mr-2 accent-purple-500" type="checkbox" checked={finished} onChange={() => finishItem(id)} />
            <span key={id} className="font-sans" style={{ textDecoration: finished ? "line-through" : "none" }}>{text}</span>
        </div>
    );
}

export { TodoItem };
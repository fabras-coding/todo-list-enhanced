import { useState } from "react";

function TodoFilter({applyFilter, filter}) {

    return(
        <div className="mt-3 hover:cursor-default">
            <input className="mr-1 ml-3 accent-purple-500" type="radio" checked={filter === "all"} name="filter" value="all" onChange={() => applyFilter("all")}/> 
            <p className="inline" onClick={()=> applyFilter("all")}>All</p>
            <input className="mr-1 ml-3 accent-purple-500" type="radio" checked={filter === "finished"} name="filter" value="finished" onChange={() => applyFilter("finished")}/> 
            <p className="inline" onClick={()=> applyFilter("finished")}>Finished</p>
            <input className="mr-1 ml-3 accent-purple-500" type="radio" checked={filter === "unfinished"} name="filter" value="unfinished" onChange={() => applyFilter("unfinished")}/> 
            <p className="inline" onClick={()=> applyFilter("unfinished")}>Unfinished</p>    
        </div>
    );
}

export { TodoFilter }
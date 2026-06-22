import React from "react";
import Todo from "./Todo";

function TodoContainer({todos, delTask}) {
  return (
    <div className="container">
      {todos.map((todo,index) => {
        return (
            <Todo todo={todo} index={index} delTask={delTask}/>
        )
      })}
    </div>
  );
}

export default TodoContainer;

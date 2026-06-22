import React from "react";

function Todo({todo, index , delTask}) {
  return (
    <div className="todo">
      <p>{todo}</p>
      <div className="actions">
        <input type="checkbox" />
        <button onClick={() => delTask(index)}>Delete</button>
      </div>
    </div>
  );
}

export default Todo;

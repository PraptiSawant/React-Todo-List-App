import { useState } from "react";
import "./App.css";
import InputContainer from "./components/InputContainer";
import TodoContainer from "./components/TodoContainer";

function App() {
  const [inputVal, setInputVal] = useState('');
  const [todos, setTodos] = useState([]);


  function writeTask(e){
    setInputVal(e.target.value);
  }

  function addTask(){
    if(inputVal != ''){
      setTodos((prevTodos) => [...prevTodos, inputVal]);
      setInputVal('');
    }
  }

  function delTask(todoIndex){
    setTodos((prevTodos) => 
      prevTodos.filter((prevTodos, prevTodosIndex) => {
      return prevTodosIndex != todoIndex;
    })
  );
  }

  console.log(todos);

  return (
    <main>
      <h1>To Do List</h1>
      <InputContainer inputVal={inputVal} writeTask={writeTask} addTodo={addTask}/>
      <TodoContainer todos={todos} delTask={delTask}/>
    </main>
  );
}

export default App;

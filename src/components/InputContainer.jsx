import React from 'react'

function InputContainer({inputVal, writeTask, addTodo}) {
  return (
  <div className="input-container">
      <input id="textInput" type="text" value={inputVal} onChange={writeTask}/>
      <button onClick={addTodo}>+</button>
    </div>
  )
}

export default InputContainer
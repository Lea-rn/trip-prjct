import { useState } from "react";
// import "./styles.css";

function Todolist() {
  const [tasks, setTasks] = useState([]);

  function handleEdit(id) {
    const updatedTodo = prompt("enter new task :");

    setTasks((cur) =>
      cur.map((ele) => (ele.id === id ? { ...ele, todo: updatedTodo } : ele)),
    );
  }

  function handleDelete(id) {
    console.log(id);
    setTasks((cur) => cur.filter((ele) => ele.id !== id));
  }

  function handleAdd(newTask) {
    setTasks((cur) => [...cur, newTask]);
  }

  return (
    <div className="App">
      <h1>TodoList</h1>
      <AddForm handleAdd={handleAdd} />

      <section>
        {tasks.map((ele) => (
          <div className="todo-container">
            <div className="todo"> {ele.todo} </div>
            <div className="btn-container">
              <span onClick={() => handleDelete(ele.id)}>Delete</span>
              <span onClick={() => handleEdit(ele.id)}>Edit</span>
            </div>
          </div>
        ))}
      </section>
    </div>
  );
}

export default Todolist;

//// controlled elemnt :
// 1- useState() ; 2- state <==> value of element to control;3- onChange()

function AddForm({ handleAdd }) {
  const [todo, setTodo] = useState("");

  function addTask() {
    if (!todo) return;
    const newTask = {
      todo,
      id: Date.now(),
    };

    handleAdd(newTask);
    setTodo("");
  }

  return (
    <div>
      <input value={todo} onChange={(e) => setTodo(e.target.value)} />
      <button onClick={addTask}>Add</button>
    </div>
  );
}

//// dammy data :

import { useState } from "react";

const initialItems = [
  { id: 1, description: "Passports", quantity: 2, packed: false },
  { id: 2, description: "Socks", quantity: 12, packed: true },
  { id: 3, description: "charger", quantity: 1, packed: false },
];

export default function App() {
  return (
    <div className="App">
      <Logo />
      <Form />
      <PackingList />
      <Stats />
    </div>
  );
}

function Logo() {
  return <h1> 🌴 Far Away 👜 </h1>;
}

function Form() {
  /// ==> to control an element ::
  //// 1- make state
  /// 2- make the value of input the same as value of state ..
  /// 3-  onChange event ...

  const [description, setDescription] = useState("");

  function handleSubmit(e) {
    e.preventDefault();
    console.log("test");
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>what do you need for your 😍 trip ? </h3>
      <select>
        {Array.from({ length: 20 }, (_, i) => i + 1).map((num) => (
          <option value={num} key={num}>
            {num}
          </option>
        ))}
      </select>
      <input
        value={description}
        onChange={(e) => {
          setDescription(e.target.value);
        }}
        type="text"
        placeholder="item..."
      />
      <button>Add</button>
    </form>
  );
}

function PackingList() {
  return (
    <div className="list">
      <ul>
        {initialItems.map((obj) => (
          <Item obj={obj} key={obj.id} />
        ))}
      </ul>
    </div>
  );
}

function Item({ obj }) {
  return (
    <li>
      <span style={obj.packed ? { textDecoration: "line-through" } : {}}>
        {obj.quantity} {obj.description}
      </span>
      <button>❌</button>
    </li>
  );
}

function Stats() {
  return (
    <footer className="stats">
      <strong>
        You have X items on your list , and you already packed X (X%)
      </strong>
    </footer>
  );
}

//// dammy data :

import { useState } from "react";

export default function App() {
  const [items, setItems] = useState([]);
  function handleAddItems(item) {
    setItems((cur) => [...cur, item]);
  }

  function handleRemoveItem(id) {
    setItems((cur) => cur.filter((ele) => ele.id !== id));
  }

  function handleToggleItems(id) {
    setItems((cur) =>
      cur.map((ele) => (ele.id === id ? { ...ele, packed: !ele.packed } : ele)),
    );
  }

  return (
    <div className="App">
      <Logo />
      <Form onAddItems={handleAddItems} />
      <PackingList
        items={items}
        onRemoveItem={handleRemoveItem}
        onToggleItems={handleToggleItems}
      />
      <Stats />
    </div>
  );
}

function Logo() {
  return <h1> 🌴 Far Away 👜 </h1>;
}

function Form({ onAddItems }) {
  const [description, setDescription] = useState("");
  const [quantity, setQuantity] = useState(1);

  function handleSubmit(e) {
    e.preventDefault();

    if (!description) return;

    const newItem = {
      description,
      quantity,
      packed: false,
      id: Date.now(),
    };
    onAddItems(newItem);
    setDescription("");
    setQuantity(1);

    console.log(newItem);
  }

  return (
    <form className="add-form" onSubmit={handleSubmit}>
      <h3>what do you need for your 😍 trip ? </h3>
      <select
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
      >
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

function PackingList({ items, onRemoveItem, onToggleItems }) {
  return (
    <div className="list">
      <ul>
        {items.map((obj) => (
          <Item
            obj={obj}
            key={obj.id}
            onRemoveItem={onRemoveItem}
            onToggleItems={onToggleItems}
          />
        ))}
      </ul>
    </div>
  );
}

function Item({ obj, onRemoveItem, onToggleItems }) {
  return (
    <li>
      <input
        type="checkbox"
        value={obj.packed} //// derived state
        onChange={() => onToggleItems(obj.id)}
      />
      <span style={obj.packed ? { textDecoration: "line-through" } : {}}>
        {obj.quantity} {obj.description}
      </span>
      <button onClick={() => onRemoveItem(obj.id)}>❌</button>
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

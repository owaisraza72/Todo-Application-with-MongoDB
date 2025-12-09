import React, { useEffect, useState } from "react";
import axios from "axios";

const TodoMongoose = () => {
  const [todos, setTodos] = useState([]);
  const [inputTodo, setInputTodo] = useState("");
  const [editId, setEditId] = useState(null);

  // Fetch all todos
  const fetchTodos = async () => {
    const res = await axios.get("http://localhost:3000/getTodo");
    setTodos(res.data.todos);
  };

  // Add or Update todo
  const addOrUpdateTodo = async () => {
    if (!inputTodo.trim()) return;

    if (editId) {
      // UPDATE
      await axios.put(`http://localhost:3000/updateTodo/${editId}`, {
        text: inputTodo,
      });
    } else {
      // ADD
      await axios.post("http://localhost:3000/addTodo", {
        text: inputTodo,
      });
    }

    setInputTodo("");
    setEditId(null);
    fetchTodos();
  };

  // Delete todo
  const deleteTodo = async (id) => {
    await axios.delete(`http://localhost:3000/deleteTodo/${id}`);
    fetchTodos();
  };

  // Move value to input for editing
  const startEdit = (todo) => {
    setInputTodo(todo.text);
    setEditId(todo._id);
  };

  useEffect(() => {
    fetchTodos();
  }, []);

  return (
    <div className="max-w-lg mx-auto mt-10 p-6 bg-white shadow-lg rounded-lg">
      <h1 className="text-3xl font-bold text-center mb-5">Todo App</h1>

      {/* Input + Button */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter todo..."
          value={inputTodo}
          onChange={(e) => setInputTodo(e.target.value)}
          className="w-full px-3 py-2 border rounded-lg"
        />

        <button
          onClick={addOrUpdateTodo}
          className={`px-4 py-2 text-white rounded-lg ${
            editId ? "bg-orange-500" : "bg-blue-500"
          }`}
        >
          {editId ? "Update" : "Add"}
        </button>
      </div>

      {/* Todo List */}
      <ul className="space-y-3">
        {todos.map((todo) => (
          <li
            key={todo._id}
            className="flex justify-between items-center bg-gray-100 px-4 py-2 rounded-lg"
          >
            <span>{todo.text}</span>

            <div className="flex gap-2">
              <button
                onClick={() => startEdit(todo)}
                className="px-3 py-1 bg-yellow-400 text-white rounded-lg"
              >
                Edit
              </button>

              <button
                onClick={() => deleteTodo(todo._id)}
                className="px-3 py-1 bg-red-500 text-white rounded-lg"
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default TodoMongoose;

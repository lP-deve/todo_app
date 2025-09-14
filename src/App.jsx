import React, { useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { addTodo, toggleTodo, deleteTodo } from "./todoSlice";
import { useEffect } from "react";
import './App.css'
export default function App() {
  const todos = useSelector((state) => state.todos);
  const dispatch = useDispatch();

  const [text, setText] = useState("");
  
  const [headerTime, setHeaderTime] = useState(
    new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
  );


  useEffect(() => {
    const interval = setInterval(() => {
      setHeaderTime(
        new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" })
      );
    }, 1000);
    return () => clearInterval(interval);
  }, []);


  const handleAdd = () => {
    if (!text.trim()) return;

    const currentTime = new Date().toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit"
    });

    dispatch(addTodo({ text, time: currentTime }));
    setText("");
  };

  return (
    <>
      <div className="card">
        <div className="header">
          <img src="/Rectangle 2.png" alt="" />
          <div className="time">{headerTime}</div>
        </div>

        <div className="input-row">
          <input
            type="text" placeholder="Note"
            value={text} onChange={(e) => setText(e.target.value)}
          />
          <button onClick={handleAdd}>+</button>
        </div>

        <ul className="todo-list">
          {todos.map((todo) => (
            <li key={todo.id} className={todo.completed ? "done" : ""}>
              <div>
                <p>{todo.text}</p>
                <div className="todo-time">{todo.time}</div>
              </div>
              <div className="actions">
                <button onClick={() => dispatch(toggleTodo(todo.id))}>
                  {todo.completed ? (
                    <img src='/akar-icons_circle.svg' />
                  ) : (
                    <img src="/akar-icons_circle.png" />
                  )}
                </button>
                <button onClick={() => dispatch(deleteTodo(todo.id))}>
                  <img src='/akar-icons_trash-can.svg' />
                </button>
              </div>
            </li>
          ))}
        </ul>

      </div>
    </>
  );
}

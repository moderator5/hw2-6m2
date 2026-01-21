import React from "react";

function Todo({ todo }) {
  return (
    <div
      style={{
        marginBottom: "10px",
      }}
    >
      <h3>{todo.title}</h3>
      <p>Статус:{todo.completed ? "Выполнено" : "Не выполнено"}</p>
    </div>
  );
}

export default Todo;

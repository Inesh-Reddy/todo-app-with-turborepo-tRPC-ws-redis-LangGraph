"use client";
import React, { useState } from "react";
import { trpc } from "../../../utils/trpc";

const DeleteTodo = () => {
  const [todoId, setTodoId] = useState("");

  const deleteTodoMutation = trpc.todo.deleteTodo.useMutation({
    onSuccess: (message) => {
      console.log("Todo deleted successfully:", message);
      setTodoId("");
    },
    onError: (error) => {
      console.error("Error deleting todo:", error);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!todoId.trim()) {
      alert("Todo ID is required");
      return;
    }

    try {
      await deleteTodoMutation.mutateAsync(todoId.trim());
    } catch (error) {
      console.error("Failed to delete todo:", error);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>Delete Todo</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="todoId">Todo ID (required):</label>
          <input
            id="todoId"
            type="text"
            value={todoId}
            onChange={(e) => setTodoId(e.target.value)}
            placeholder="Enter todo ID to delete"
            style={{
              width: "100%",
              padding: "8px",
              margin: "5px 0",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
            required
          />
        </div>

        <button
          type="submit"
          disabled={deleteTodoMutation.isPending}
          style={{
            backgroundColor: "#dc3545",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "4px",
            cursor: deleteTodoMutation.isPending ? "not-allowed" : "pointer",
            opacity: deleteTodoMutation.isPending ? 0.6 : 1,
          }}
        >
          {deleteTodoMutation.isPending ? "Deleting..." : "Delete Todo"}
        </button>
      </form>

      {deleteTodoMutation.error && (
        <div
          style={{
            color: "red",
            marginTop: "15px",
            padding: "10px",
            border: "1px solid red",
            borderRadius: "4px",
          }}
        >
          Error: {deleteTodoMutation.error.message}
        </div>
      )}

      {deleteTodoMutation.data && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #28a745",
            borderRadius: "4px",
            backgroundColor: "#d4edda",
          }}
        >
          <h3>Success!</h3>
          <p>{deleteTodoMutation.data}</p>
        </div>
      )}
    </div>
  );
};

export default DeleteTodo;

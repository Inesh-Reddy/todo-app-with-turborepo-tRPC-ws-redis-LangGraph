"use client";
import React, { useState } from "react";
import { trpc } from "../../../utils/trpc";

type TodoStatus = "InProgress" | "Completed" | "Not-Started";

const CreateTodo = () => {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<TodoStatus>("Not-Started");

  const createTodoMutation = trpc.todo.createTodo.useMutation({
    onSuccess: (data) => {
      console.log("Todo created successfully:", data);
      setTitle("");
      setStatus("Not-Started");
    },
    onError: (error) => {
      console.error("Error creating todo:", error);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required");
      return;
    }

    try {
      await createTodoMutation.mutateAsync({
        title: title.trim(),
        status: status,
      });
    } catch (error) {
      console.error("Failed to create todo:", error);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>Create New Todo</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="title">Title (required):</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter todo title"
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

        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="status">Status:</label>
          <select
            id="status"
            value={status}
            onChange={(e) => setStatus(e.target.value as TodoStatus)}
            style={{
              width: "100%",
              padding: "8px",
              margin: "5px 0",
              border: "1px solid #ccc",
              borderRadius: "4px",
            }}
          >
            <option value="Not-Started">Not Started</option>
            <option value="InProgress">In Progress</option>
            <option value="Completed">Completed</option>
          </select>
        </div>

        <button
          type="submit"
          disabled={createTodoMutation.isPending}
          style={{
            backgroundColor: "#007bff",
            color: "white",
            padding: "10px 20px",
            border: "none",
            borderRadius: "4px",
            cursor: createTodoMutation.isPending ? "not-allowed" : "pointer",
            opacity: createTodoMutation.isPending ? 0.6 : 1,
          }}
        >
          {createTodoMutation.isPending ? "Creating..." : "Create Todo"}
        </button>
      </form>

      {createTodoMutation.error && (
        <div
          style={{
            color: "red",
            marginTop: "15px",
            padding: "10px",
            border: "1px solid red",
            borderRadius: "4px",
          }}
        >
          Error: {createTodoMutation.error.message}
        </div>
      )}

      {createTodoMutation.data && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #28a745",
            borderRadius: "4px",
            backgroundColor: "#d4edda",
          }}
        >
          <h3>Todo Created Successfully!</h3>
          <p>
            <strong>ID:</strong> {createTodoMutation.data.id}
          </p>
          <p>
            <strong>Title:</strong> {createTodoMutation.data.title}
          </p>
          <p>
            <strong>Description:</strong> {createTodoMutation.data.description}
          </p>
          <p>
            <strong>Status:</strong> {createTodoMutation.data.status}
          </p>
          <p>
            <strong>Priority:</strong> {createTodoMutation.data.priority}
          </p>
        </div>
      )}
    </div>
  );
};

export default CreateTodo;

"use client";
import React, { useState } from "react";
import { trpc } from "../../../utils/trpc";

type TodoStatus = "InProgress" | "Completed" | "Not-Started";

const UpdateTodo = () => {
  const [title, setTitle] = useState("");
  const [status, setStatus] = useState<TodoStatus>("Not-Started");

  const updateTodoMutation = trpc.todo.updateTodo.useMutation({
    onSuccess: (data) => {
      console.log("Todo updated successfully:", data);
    },
    onError: (error) => {
      console.error("Error updating todo:", error);
    },
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!title.trim()) {
      alert("Title is required to find and update the todo");
      return;
    }

    try {
      await updateTodoMutation.mutateAsync({
        title: title.trim(),
        status: status,
      });
    } catch (error) {
      console.error("Failed to update todo:", error);
    }
  };

  return (
    <div style={{ padding: "20px", maxWidth: "500px", margin: "0 auto" }}>
      <h1>Update Todo</h1>

      <form onSubmit={handleSubmit}>
        <div style={{ marginBottom: "15px" }}>
          <label htmlFor="title">Title (required - used to find todo):</label>
          <input
            id="title"
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Enter exact todo title to update"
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
          <label htmlFor="status">New Status:</label>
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
          disabled={updateTodoMutation.isPending}
          style={{
            backgroundColor: "#ffc107",
            color: "#212529",
            padding: "10px 20px",
            border: "none",
            borderRadius: "4px",
            cursor: updateTodoMutation.isPending ? "not-allowed" : "pointer",
            opacity: updateTodoMutation.isPending ? 0.6 : 1,
          }}
        >
          {updateTodoMutation.isPending ? "Updating..." : "Update Todo"}
        </button>
      </form>

      {updateTodoMutation.error && (
        <div
          style={{
            color: "red",
            marginTop: "15px",
            padding: "10px",
            border: "1px solid red",
            borderRadius: "4px",
          }}
        >
          Error: {updateTodoMutation.error.message}
        </div>
      )}

      {updateTodoMutation.data && (
        <div
          style={{
            marginTop: "20px",
            padding: "15px",
            border: "1px solid #17a2b8",
            borderRadius: "4px",
            backgroundColor: "#d1ecf1",
          }}
        >
          <h3>Todo Updated Successfully!</h3>
          <p>
            <strong>ID:</strong> {updateTodoMutation.data.id}
          </p>
          <p>
            <strong>Title:</strong> {updateTodoMutation.data.title}
          </p>
          <p>
            <strong>Description:</strong> {updateTodoMutation.data.description}
          </p>
          <p>
            <strong>Status:</strong> {updateTodoMutation.data.status}
          </p>
          <p>
            <strong>Priority:</strong> {updateTodoMutation.data.priority}
          </p>
        </div>
      )}
    </div>
  );
};

export default UpdateTodo;

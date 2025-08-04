"use client";
import { trpc } from "../utils/trpc";
import Link from "next/link";

export default function Home() {
  const {
    data: todos,
    isLoading,
    error,
    refetch,
  } = trpc.todo.getTodos.useQuery();

  if (isLoading) {
    return <div style={{ padding: "20px" }}>Loading todos...</div>;
  }

  if (error) {
    return (
      <div style={{ padding: "20px", color: "red" }}>
        Error loading todos: {error.message}
        <button onClick={() => refetch()} style={{ marginLeft: "10px" }}>
          Retry
        </button>
      </div>
    );
  }

  return (
    <div style={{ padding: "20px", maxWidth: "800px", margin: "0 auto" }}>
      <h1>Todo List</h1>

      <div style={{ marginBottom: "20px" }}>
        <Link
          href="/todos/createTodo"
          style={{
            backgroundColor: "#007bff",
            color: "white",
            padding: "10px 15px",
            textDecoration: "none",
            borderRadius: "4px",
            marginRight: "10px",
          }}
        >
          Create Todo
        </Link>
        <Link
          href="/todos/updateTodo"
          style={{
            backgroundColor: "#ffc107",
            color: "#212529",
            padding: "10px 15px",
            textDecoration: "none",
            borderRadius: "4px",
            marginRight: "10px",
          }}
        >
          Update Todo
        </Link>
        <Link
          href="/todos/deleteTodo"
          style={{
            backgroundColor: "#dc3545",
            color: "white",
            padding: "10px 15px",
            textDecoration: "none",
            borderRadius: "4px",
          }}
        >
          Delete Todo
        </Link>
      </div>

      <button
        onClick={() => refetch()}
        style={{
          backgroundColor: "#28a745",
          color: "white",
          padding: "8px 12px",
          border: "none",
          borderRadius: "4px",
          marginBottom: "20px",
          cursor: "pointer",
        }}
      >
        Refresh Todos
      </button>

      {todos && todos.length > 0 ? (
        <div>
          {todos.map((todo) => (
            <div
              key={todo.id}
              style={{
                border: "1px solid #ddd",
                borderRadius: "8px",
                padding: "15px",
                marginBottom: "15px",
                backgroundColor: "#f9f9f9",
              }}
            >
              <h3 style={{ margin: "0 0 10px 0" }}>{todo.title}</h3>
              <p>
                <strong>ID:</strong> {todo.id}
              </p>
              <p>
                <strong>Description:</strong>{" "}
                {todo.description || "No description"}
              </p>
              <p>
                <strong>Priority:</strong> {todo.priority || "Not set"}
              </p>
              <p>
                <strong>Status:</strong>
                <span
                  style={{
                    backgroundColor:
                      todo.status === "Completed"
                        ? "#28a745"
                        : todo.status === "InProgress"
                          ? "#ffc107"
                          : "#6c757d",
                    color: todo.status === "InProgress" ? "#212529" : "white",
                    padding: "2px 8px",
                    borderRadius: "4px",
                    marginLeft: "5px",
                  }}
                >
                  {todo.status || "Not set"}
                </span>
              </p>
            </div>
          ))}
        </div>
      ) : (
        <p>
          No todos found.{" "}
          <Link href="/todos/createTodo">Create your first todo!</Link>
        </p>
      )}
    </div>
  );
}

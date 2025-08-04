"use client";
import React, { useRef } from "react";
import { trpc } from "../../../utils/trpc";

type Todo = {
  id?: string;
  title: string;
  status: "InProgress" | "Completed" | "Not-Started" | undefined;
  description?: string;
  priority?: string;
};
type TodoStatus = "InProgress" | "Completed" | "Not-Started" | undefined;

const CreateTodo = () => {
  const titleRef = useRef<HTMLInputElement>(null);
  const statusRef = useRef<HTMLInputElement>(null);
  const TodoResult = trpc.todo.createTodo.useMutation();
  const Onclickhandler = () => {
    const title = titleRef.current?.value || "";
    const status =
      (statusRef.current?.value.trim() as TodoStatus) || "Not-Started";
    const todoToCreate: Todo = {
      id: "",
      title: title,
      status: status,
      description: "",
      priority: "",
    };
    TodoResult.mutate(todoToCreate);
  };
  return (
    <div>
      <input ref={titleRef} placeholder="title:needed"></input>
      <br></br>
      <input ref={statusRef} placeholder="status:"></input>
      <br></br>
      <button onClick={Onclickhandler}>Create</button>

      <div>
        <p>Id: {TodoResult.data?.id}</p>
        <p>Title: {TodoResult.data?.title}</p>
        <p> Description: {TodoResult.data?.description}</p>
        <p>Status: {TodoResult.data?.status}</p>
        <p>Priority: {TodoResult.data?.priority}</p>
      </div>
    </div>
  );
};

export default CreateTodo;

// context
// context provider
// children

import { TodoItemType } from "@/components/todo/types";
import { todoItems } from "@/mock";
import React from "react";

interface TodoContextType {
  todos: TodoItemType[];
  addTodo: (todo: TodoItemType) => void;
  removeTodo: (id: string) => void;
  updateTodo: (id: string, data: Partial<TodoItemType>) => void;
}

export const TodoContext = React.createContext<TodoContextType | null>(null);

export function TodoContextProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [todos, setTodos] = React.useState<TodoItemType[]>(todoItems);

  function addTodo(todo: TodoItemType) {
    setTodos((prevTodos) => [...prevTodos, todo]);
  }
  function removeTodo(id: string) {
    setTodos((prevTodos) => prevTodos.filter((todo) => todo.id !== id));
  }
  function updateTodo(id: string, data: Partial<TodoItemType>) {
    setTodos((prevTodos) =>
      prevTodos.map((todo) => (todo.id === id ? { ...todo, ...data } : todo))
    );
  }
  return (
    <TodoContext.Provider value={{ todos, addTodo, removeTodo, updateTodo }}>
      {children}
    </TodoContext.Provider>
  );
}

export function useTodoContext() {
  const context = React.useContext(TodoContext);
  if (!context) {
    throw new Error("useTodoContext must be used within a TodoContextProvider");
  }
  return context;
}
  
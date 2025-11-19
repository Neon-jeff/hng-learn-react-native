import { Pressable, StyleSheet, ScrollView } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { TodoItemType } from "@/components/todo/types";
import { CreateTodo, TodoItem } from "@/components/todo";
import { theme } from "@/constants/theme";
import { CustomText } from "@/components/ui";
import { Add } from "iconsax-react-nativejs";
import { todoItems } from "@/mock";

const TodoListApp = () => {
  // TextInput
  // ScrollView
  // Flatlist
  const [todos, setTodos] = React.useState<TodoItemType[]>(todoItems);
  const [isFormVisible, setIsFormVisible] = React.useState<boolean>(false);

  function closeTodoForm() {
    setIsFormVisible(false);
  }
  function openTodoForm() {
    setIsFormVisible(true);
  }
  function handleCreateTodo(todo: TodoItemType) {
    setTodos((prevTodos) => [...prevTodos, todo]);
    closeTodoForm();
  }

  return (
    <SafeAreaView style={styles.screen}>
      <CustomText color={theme.colors.gray[500]} fontSize="2xl">
        Todo List App
      </CustomText>
      {isFormVisible && (
        <CreateTodo onCancel={closeTodoForm} onCreateTodo={handleCreateTodo} />
      )}
      <Pressable style={styles.button} onPress={openTodoForm}>
        <CustomText color={theme.colors.black}>
          <Add color={theme.colors.white} />
        </CustomText>
      </Pressable>

      <ScrollView
        style={{}}
        contentContainerStyle={{
          gap: 16,
        }}
        showsVerticalScrollIndicator={false}
      >
        {todos.map((todo) => (
          <TodoItem todo={todo} key={todo.id} />
        ))}
      </ScrollView>
    </SafeAreaView>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    padding: theme.sizes.spacing.md,
    gap: theme.sizes.spacing["3xl"],
  },
  button: {
    padding: theme.sizes.spacing.xl,
    borderRadius: 100,
    position: "absolute",
    left: "50%",
    transform: [
      {
        translateX: -theme.sizes.spacing.xl,
      },
    ],
    bottom: 40,
    backgroundColor: theme.colors.black,
    zIndex: 999,
  },
});

export default TodoListApp;

import { Pressable, StyleSheet, TouchableOpacity, View } from "react-native";
import React from "react";
import { theme } from "@/constants/theme";
import { CustomText, InputField } from "../ui";
import { TodoItemType } from "./types";
import * as Crypto from "expo-crypto";
import Animated, { SlideInDown } from 'react-native-reanimated'
import { useTodoContext } from "@/context/todo-context";

interface CreateTodoProps {
  onCreateTodo: () => void;
  onCancel: () => void;
}

const CreateTodo = ({ onCreateTodo, onCancel }: CreateTodoProps) => {
  const {addTodo} = useTodoContext()
  const [todo, setTodo] = React.useState<Partial<TodoItemType>>({
    title: "",
    description: "",
  });

  function updateTitle(title: string) {
    setTodo((prev) => ({ ...prev, title }));
  }

  function updateDescription(description: string) {
    setTodo((prev) => ({ ...prev, description }));
  }

  function handleCreateTodo() {
    const now = new Date();
    const todoItem: TodoItemType = {
      title: todo.title || "",
      description: todo.description || "",
      completed: false,
      id: Crypto.randomUUID(),
      created: now.toLocaleDateString()
    };
    addTodo(todoItem)
    
    onCreateTodo();
  }

  return (
    <View  style={styles.overlay}>
      <Animated.View entering={SlideInDown.duration(500)} style={styles.formContainer}>
        <Pressable style={styles.closeBtn} onPress={onCancel}>
          <CustomText color={theme.colors.gray[300]}>Close</CustomText>
        </Pressable>
        <CustomText fontSize="2xl" fontFamily="semibold">
          Create a Todo!
        </CustomText>
        <View style={styles.inputsContainer}>
          <InputField
            label="Title"
            placeholder="Enter your title"
            onChangeText={updateTitle}
          />
          <InputField
            label="Description"
            multiline
            onChangeText={updateDescription}
          />
        </View>
        <TouchableOpacity style={styles.buttton} onPress={handleCreateTodo}>
          <CustomText color={theme.colors.white}>Create Todo</CustomText>
        </TouchableOpacity>
      </Animated.View>
    </View>
  );
};

export default CreateTodo;

const styles = StyleSheet.create({
  overlay: {
    position: "absolute",
    inset: 0,
    backgroundColor: "rgba(0,0,0,0.5)",
    justifyContent: "flex-end",
    alignItems: "center",
    zIndex: 9999,
  },
  formContainer: {
    height: "80%",
    width: "100%",
    backgroundColor: theme.colors.white,
    borderRadius: 32,
    padding: theme.sizes.spacing.lg,
    gap: theme.sizes.spacing.xl,
  },
  closeBtn: {
    padding: theme.sizes.spacing.xs,
    borderWidth: 1,
    borderColor: theme.colors.gray[100],
    alignSelf: "flex-start",
    borderRadius: 100,
    paddingHorizontal: theme.sizes.spacing.xl,
    marginBottom: theme.sizes.spacing.xl,
  },
  inputsContainer: {
    gap: theme.sizes.spacing.lg,
  },
  buttton: {
    backgroundColor: theme.colors.black,
    padding: theme.sizes.spacing.md,
    borderRadius: 16,
    alignItems: "center",
    justifyContent: "center",
    marginTop: theme.sizes.spacing.lg,
    height: 56,
  },
});

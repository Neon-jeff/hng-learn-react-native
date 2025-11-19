import { StyleSheet, View } from "react-native";
import React from "react";
import { TodoItemType } from "./types";
import { CustomText } from "../ui";
import { Checkbox } from "expo-checkbox";
import { theme } from "@/constants/theme";
import { Activity } from "iconsax-react-nativejs";

const TodoItem = ({ todo }: { todo: TodoItemType }) => {
  return (
    <View style={styles.container}>
      <View style={styles.subContainer}>
        <Activity />
        <View style={styles.textContainer}>
          <CustomText fontSize="xl" fontFamily="medium">
            {todo.title}
          </CustomText>
          <CustomText
            color={theme.colors.gray[400]}
          >
            {todo.description}
          </CustomText>
          <CustomText
            color={theme.colors.gray[200]}
            style={styles.dateText}
            fontSize="md"
          >
            {todo.created}
          </CustomText>
        </View>
      </View>
      <Checkbox value={todo.completed} style={styles.checkbox} />
    </View>
  );
};

export default TodoItem;

const styles = StyleSheet.create({
  container: {
    borderWidth: 1,
    borderColor: theme.colors.gray[100],
    padding: theme.sizes.spacing.xl,
    borderRadius: 16,
    flexDirection: "row",
    justifyContent: "space-between",

  },
  subContainer: {
    flexDirection: "row",
    gap: theme.sizes.spacing.lg,
    alignItems: "flex-start",
    flex:1
  },
  textContainer: {
    gap: theme.sizes.spacing.xs - 5,
    transform: [
      {
        translateY: -5,
      },
    ],
    flex: 1,
  },
  checkbox: {
    borderRadius: 100,
    borderColor: theme.colors.gray[300],
    borderWidth: 1,
  },
  dateText: {
    marginTop: theme.sizes.spacing.lg,
  },
});

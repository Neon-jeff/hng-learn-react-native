import { View, Text, Button } from "react-native";
import React from "react";
import { SafeAreaView } from "react-native-safe-area-context";
import { router, Stack } from "expo-router";

const HomeScreen = () => {
  return (
    <SafeAreaView style={{ flex: 1, justifyContent: "center", alignItems: "center" }}>
        <Stack.Screen options={{ headerShown: true, headerTitle: "Home From Screen Component" }} />
      <Button
        title="Go to Todo List"
        onPress={() => {
          router.push("/todo-list");
        }}
      />
    </SafeAreaView>
  );
};

export default HomeScreen;

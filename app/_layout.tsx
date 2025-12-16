import { Stack } from "expo-router";
import {
  Manrope_400Regular,
  Manrope_500Medium,
  Manrope_600SemiBold,
  Manrope_700Bold,
  Manrope_800ExtraBold,
  useFonts,
} from "@expo-google-fonts/manrope";
import * as SplashScreen from "expo-splash-screen";
import { useEffect } from "react";
import { TodoContextProvider } from "@/context/todo-context";
import { TouchableOpacity, View } from "react-native";
import { CustomText } from "@/components/ui";
import { useSafeAreaInsets } from "react-native-safe-area-context";

SplashScreen.preventAutoHideAsync();

export default function RootLayout() {
  const [loaded, error] = useFonts({
    regular: Manrope_400Regular,
    medium: Manrope_500Medium,
    semibold: Manrope_600SemiBold,
    bold: Manrope_700Bold,
    extrabold: Manrope_800ExtraBold,
  });
  const { top } = useSafeAreaInsets();
  useEffect(() => {
    if (loaded) {
      SplashScreen.hideAsync();
    }
  }, [loaded]);

  if (!loaded && !error) {
    return null;
  }
  return (
    <TodoContextProvider>
      <Stack>
        <Stack.Screen
          name="index"
          options={{ headerShown: true, headerTitle: "My Index Screen" }}
        />
        <Stack.Screen
          name="todo-list"
          options={{
            animation: "fade",
          }}
        />
        <Stack.Screen
          name="home"
          options={{
            headerTitle: "Home Page",
            animation: "fade",
          }}
        />
      </Stack>
    </TodoContextProvider>
  );
}

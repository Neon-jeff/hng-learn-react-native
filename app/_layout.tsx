import "../global.css";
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
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { ReactQueryClientProvider } from "@/components/providers";

SplashScreen.preventAutoHideAsync();

if (__DEV__) {
  require("../lib/reactoton-config");
}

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
    <ReactQueryClientProvider>
      <Stack
        screenOptions={{
          headerShown: false,
        }}
      >
        <Stack.Screen
          name="index"
          options={{ headerShown: true, headerTitle: "My Index Screen" }}
        />
        <Stack.Screen name="(tabs)/" />
      </Stack>
    </ReactQueryClientProvider>
  );
}

import { Stack } from "expo-router";
import { GestureHandlerRootView } from 'react-native-gesture-handler';

export default function RootLayout() {
  return (
  // by default <GestureHandlerRootView> has the flex: 1 style so it fills the screen
  <GestureHandlerRootView>
    <Stack>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      {/* <Stack.Screen name="index" options={{ title: 'Home' }} /> */}
      {/* <Stack.Screen name="about" options={{ title: 'About' }} /> */}
    </Stack>
  </GestureHandlerRootView>
  );
}

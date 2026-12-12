import { Stack } from "expo-router";
import "../../global.css";
import { AppWrapper } from "@/context/context";

export default function RootLayout() {
  return (
    <AppWrapper> 
      <Stack screenOptions={{headerShown: false}} >
        <Stack.Screen name="home" />
        <Stack.Screen name="search" />
        <Stack.Screen name="explorer" />
        <Stack.Screen name="likes" />
        <Stack.Screen name="landscape" />
        <Stack.Screen name="(tabs)" />
        <Stack.Screen name="anime/[id]" />
      </Stack>
    </AppWrapper>
  )
}

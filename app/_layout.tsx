import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack } from "expo-router";

import "../assets/css/global.css";

const queryClient = new QueryClient();

export default function RootLayout() {
  return (
    <QueryClientProvider client={queryClient}>
      <Stack
        screenOptions={{
          headerStyle: {
            backgroundColor: "#ffffff", // soft gray
          },
          headerShadowVisible: false, // remove bottom border
          headerTitleStyle: {
            fontSize: 20,
            fontWeight: "bold",
            color: "#0f172a", // slate-900
          },
          headerTitleAlign: "center",
          headerTintColor: "#0f172a",
        }}
      >
        <Stack.Screen
          name="index"
          options={{
            title: "Pokedex",
          }}
        />

        <Stack.Screen name="detail" />
      </Stack>
    </QueryClientProvider>
  );
}

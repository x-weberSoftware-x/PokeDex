import { Stack } from "expo-router";

export default function RootLayout() {
  return <Stack>
      {/* set the title of the index screen to Home */}
      <Stack.Screen
         name="index" 
         options={{
          title: "Home"
        }}
      />
      {/* customize the details screen */}
      <Stack.Screen 
        name="details" 
        options={{
          title: "Details",
          headerBackButtonDisplayMode: "minimal",
          presentation: "formSheet",
          sheetAllowedDetents: [.5],
          sheetGrabberVisible: true,
          sheetCornerRadius: 20
        }}
      />
    </Stack>;
}

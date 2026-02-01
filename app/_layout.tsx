import { Stack } from 'expo-router';

export default function RootLayout() {
  return (
    // Stack mane holo ekta screen-er upor arekta screen asha
    <Stack screenOptions={{ headerShown: false }}>
      {/* Sabcheye upore thakay app open holei Login screen ashbe */}
      <Stack.Screen name="login" /> 
      
      {/* Login successful hole amra ekhane pathabo */}
      <Stack.Screen name="(tabs)" />
    </Stack>
  );
}
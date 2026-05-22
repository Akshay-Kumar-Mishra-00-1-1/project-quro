import { Link } from "expo-router";
import { Text } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
 
export default function App() {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text className="text-5xl font-bold">
        Home
      </Text>

      <Link href="/onBoarding" className="mt-4 rounded bg-primary text-white p-4 font-sans-bold">
        OnBoarding
      </Link>
      <Link href="/(auth)/signIn" className="mt-4 rounded bg-primary text-white p-4 font-sans-bold">
        Sign In
      </Link>
      <Link href="/(auth)/signUp" className="mt-4 rounded bg-primary text-white p-4 font-sans-bold">
        Sign Up
      </Link>

    </SafeAreaView>
  );
}
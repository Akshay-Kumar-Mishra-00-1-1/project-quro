import { Link } from "expo-router";
import { Text, View } from "react-native";
 
export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-xl font-bold text-success">
        Welcome to Nativewind!
      </Text>

      <Link href="/onBoarding" className="mt-4 rounded bg-primary text-white p-4">
        OnBoarding
      </Link>
      <Link href="/(auth)/signIn" className="mt-4 rounded bg-primary text-white p-4">
        Sign In
      </Link>
      <Link href="/(auth)/signUp" className="mt-4 rounded bg-primary text-white p-4">
        Sign Up
      </Link>

      <Link
        href={{
          pathname: "/subscriptions/[id]",
          params: { id: "spotify" },
        }}
      >
       Spotify Subscription
      </Link>

      <Link 
        href={{
          pathname: "/subscriptions/[id]",
          params: { id: "claude" },
        }}
      >Claude Max Subscription</Link>

    </View>
  );
}
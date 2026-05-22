import { Link } from 'expo-router';
import { Text } from 'react-native';
import { SafeAreaView } from "react-native-safe-area-context";

const signIn = () => {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text>Sign In</Text>
      <Link href="/(auth)/signUp" >
        Don't have an account? Sign Up
      </Link>
    </SafeAreaView>
  )
}

export default signIn
import { Link } from 'expo-router'
import { Text } from 'react-native'
import { SafeAreaView } from "react-native-safe-area-context"

const signUp = () => {
  return (
    <SafeAreaView className="flex-1 bg-background p-5">
      <Text>Sign Up</Text>
      <Link href="/(auth)/signIn" >
        Already have an account? Sign In
      </Link>
    </SafeAreaView>
  )
}

export default signUp
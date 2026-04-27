import { Link } from 'expo-router'
import { Text, View } from 'react-native'

const signIn = () => {
  return (
    <View>
      <Text>Sign In</Text>
      <Link href="/(auth)/signUp" >
        Don't have an account? Sign Up
      </Link>
    </View>
  )
}

export default signIn
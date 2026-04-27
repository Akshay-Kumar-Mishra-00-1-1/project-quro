import { useLocalSearchParams, useRouter } from 'expo-router';
import { Text, View } from 'react-native';

const SubscriptionDetails = () => {
    const { id } = useLocalSearchParams<{ id: string }>();
    const router = useRouter();
  return (
    <View>
      <Text>Subscription Details: {id}</Text>
      <Text onPress={() => router.back()} className='text-xl mt-4'>Go Back</Text>
    </View>
  )
}

export default SubscriptionDetails

//
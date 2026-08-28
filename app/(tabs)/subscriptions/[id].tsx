import { Link, useLocalSearchParams } from "expo-router";
import { Text, View } from "react-native";

const SubscriptionDetails = () => {
  const { id } = useLocalSearchParams<{ id: string }>();
  return (
    <View>
      <Text>Subscription details: {id}</Text>
      <Link href="/"></Link>
    </View>
  );
};
export default SubscriptionDetails;

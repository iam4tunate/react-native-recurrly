import { Link } from "expo-router";
import { Text, View } from "react-native";

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-background">
      <Text className="text-3xl font-bold text-success">
        Welcome to Nativewind!
      </Text>
      <Link
        href="/(auth)/sign-in"
        className="bg-primary rounded text-white p-4 mt-3"
      >
        Go to onboarding
      </Link>
      <Link
        href="/(auth)/sign-in"
        className="bg-primary rounded text-white p-4 mt-3"
      >
        Go to Sign in
      </Link>
      <Link
        href="/(auth)/sign-up"
        className="bg-primary rounded text-white p-4 mt-3"
      >
        Go to Sign up
      </Link>
      <Link href="/subscriptions/spotify">Spotify Subscription</Link>
      <Link
        href={{ pathname: "/subscriptions/[id]", params: { id: "claude" } }}
      >
        Claude Max Subscription
      </Link>
    </View>
  );
}

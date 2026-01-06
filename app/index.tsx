import { router } from "expo-router";
import { Button, View } from "react-native";

export default function App() {
  return (
    <View style={{ flex: 1, backgroundColor: "#fff", paddingTop: 128 }}>
      <Button
        title="Open modal"
        onPress={() => {
          router.push("/modal");
        }}
      ></Button>
    </View>
  );
}

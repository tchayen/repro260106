import { Form, Host, Section, Text } from "@expo/ui/swift-ui";
import { View } from "react-native";

export default function Modal() {
  return (
    <View style={{ flex: 1, backgroundColor: "#fff" }}>
      <Host style={{ flex: 1, height: 300 }}>
        <Form>
          <Section>
            <Text>123</Text>
          </Section>
        </Form>
      </Host>
    </View>
  );
}

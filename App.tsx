import { StatusBar } from "expo-status-bar";
import { SafeAreaView, StyleSheet, Text, View } from "react-native";

export default function App() {
  return (
    <SafeAreaView style={styles.screen}>
      <StatusBar style="dark" />
      <View style={styles.card}>
        <Text style={styles.eyebrow}>web-ai</Text>
        <Text style={styles.title}>iPhone app project is ready.</Text>
        <Text style={styles.body}>
          This is the initial Expo + React Native setup inside the current
          project folder.
        </Text>
      </View>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    backgroundColor: "#f4efe6",
    justifyContent: "center",
    padding: 24
  },
  card: {
    backgroundColor: "#fffaf2",
    borderRadius: 24,
    padding: 24,
    borderWidth: 1,
    borderColor: "#d9cdb8",
    gap: 12
  },
  eyebrow: {
    fontSize: 14,
    fontWeight: "700",
    letterSpacing: 1.2,
    textTransform: "uppercase",
    color: "#8a5a44"
  },
  title: {
    fontSize: 32,
    lineHeight: 38,
    fontWeight: "800",
    color: "#1f1a17"
  },
  body: {
    fontSize: 16,
    lineHeight: 24,
    color: "#4f463f"
  }
});

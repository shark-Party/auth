import { Link } from "expo-router";
import { Button, StyleSheet } from "react-native";

import { ThemedText } from "@/components/themed-text";
import { ThemedView } from "@/components/themed-view";
import { useAuth } from "@/context/context";

export default function ModalScreen() {
  // access global variables (isAuth, login , logout)
  const { isAuth, login, logout } = useAuth();
  return (
    <ThemedView style={styles.container}>
      <ThemedText type="title">This is a modal</ThemedText>
      {/* create button to change isAuth status */}
      <Button
        title={"Change Login Status"}
        onPress={() => (isAuth ? logout() : login())}
      />
      <Link href="/" dismissTo style={styles.link}>
        <ThemedText type="link">Go to home screen</ThemedText>
      </Link>
    </ThemedView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "center",
    justifyContent: "center",
    padding: 20,
  },
  link: {
    marginTop: 15,
    paddingVertical: 15,
  },
});

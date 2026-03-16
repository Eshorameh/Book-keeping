import { Text, View, StyleSheet } from "react-native";
import { Link } from "expo-router";   // <-- import Link

export default function Index() {
  return (
    <View style={styles.container}>
      <Link href="/(auth)/signup">SignUp page</Link>
      <Link href="/(auth)">Login Page</Link>

    </View>
  );
}

const styles = StyleSheet.create({
  container:{
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
  title: {
    fontSize: 20,
    fontWeight: "bold",
    color: "#be1212",
  },
});
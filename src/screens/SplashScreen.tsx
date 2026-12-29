import { View, Text, Image, StyleSheet, ActivityIndicator } from "react-native";

import { colors } from "@/theme/colors";
import { StatusBar } from "expo-status-bar";

export default function SplashScreen() {
  return (
    <View style={styles.container}>
      <StatusBar style="light" />

      <Image
        source={require("../../assets/logo.png")}
        style={styles.logo}
        resizeMode="contain"
      />

      <ActivityIndicator
        size="large"
        color={colors.white}
        style={styles.loader}
      />

      <Text style={styles.loadingText}>Loading your session...</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: colors.primaryDark,
    justifyContent: "center",
    alignItems: "center",
    padding: 24,
  },

  logo: {
    width: 250,
    height: 250,
    borderRadius: 30,
  },

  loader: {
    marginTop: 40,
  },

  loadingText: {
    fontSize: 14,
    color: colors.primaryLight,
    marginTop: 16,
    textAlign: "center",
  },
});

import React from "react";
import { ActivityIndicator, StyleSheet, View } from "react-native";
import { RED } from "../../constants/colors";

export const SplashScreen = () => {
  return (
    <View style={styles.screen}>
      <ActivityIndicator size={"large"} color={RED} />
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    flex: 1,
    justifyContent: "center",
    alignItems: "center",
  },
});

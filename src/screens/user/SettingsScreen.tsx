import React from "react";
import { StatusBar, StyleSheet, Text, View } from "react-native";
import { WHITE } from "../../constants/colors";

export const SettingsScreen = () => {
  return (
    <View style={styles.screen}>
      <Text>Settings screen</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  screen: {
    marginTop: StatusBar.currentHeight,
    backgroundColor: WHITE,
    height: "100%",
    width: "100%",
    paddingHorizontal: 16,
    flex: 1,
    flexDirection: "column",
  },
});

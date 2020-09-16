import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { BLUE, LIGHT_BLUE } from "../../constants/colors";
import { translate } from "../../services/translation/Translate";

export const FounderLabel = () => {
  return (
    <View style={styles.container}>
      <View style={styles.labelContainer}>
        <Text style={styles.text}>
          {translate("translation:matchCard:host")}
        </Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  container: {
    flex: 1,
    alignItems: "baseline",
  },
  labelContainer: {
    marginTop: 16,
    backgroundColor: LIGHT_BLUE,
    borderRadius: 10,
    paddingHorizontal: 12,
    paddingVertical: 8,
  },
  text: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "bold",
    lineHeight: 16,
    fontSize: 13,
    color: BLUE,
  },
});

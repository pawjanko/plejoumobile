import React from "react";
import { StyleSheet, Text, TouchableOpacity, View } from "react-native";
import { BACKGROUND, BLUE, PRIMARY_TEXT, WHITE } from "../../constants/colors";

type Props = {
  title: string;
  onPress: () => void;
  sortBy: boolean;
};

export const SortingButton = (props: Props) => {
  return (
    <TouchableOpacity
      style={[
        styles.buttonContainer,
        props.sortBy ? styles.touchedButtonBorder : {},
      ]}
      onPress={props.onPress}
      activeOpacity={0.5}
    >
      <View style={styles.backgroundContainer}>
        <Text
          style={[props.sortBy ? styles.touchedText : styles.untouchedText]}
        >
          {props.title}
        </Text>
      </View>
    </TouchableOpacity>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    marginRight: 12,
    backgroundColor: BACKGROUND,
    paddingVertical: 8,
    paddingHorizontal: 12,
  },
  backgroundContainer: {
    backgroundColor: BACKGROUND,
  },
  touchedButtonBorder: {
    backgroundColor: BLUE,
    borderRadius: 10,
  },
  touchedText: {
    backgroundColor: BLUE,
    color: WHITE,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "bold",
    lineHeight: 16,
    fontSize: 13,
  },
  untouchedText: {
    backgroundColor: BACKGROUND,
    color: PRIMARY_TEXT,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    lineHeight: 16,
    fontSize: 13,
  },
});

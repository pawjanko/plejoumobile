import React from "react";
import { StyleSheet, Text, TouchableHighlight, View } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  sortBy: boolean;
};

export const TouchableButton = (props: Props) => {
  return (
    <TouchableHighlight
      style={[
        styles.touchableButton,
        props.sortBy
          ? styles.touchedButtonBorder
          : styles.untouchedButtonBorder,
      ]}
      onPress={props.onPress}
    >
      <View style={styles.buttonBackground}>
        <Text
          style={[
            props.sortBy
              ? styles.touchedButtonFont
              : styles.untouchedButtonFont,
          ]}
        >
          {props.title}
        </Text>
      </View>
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  touchableButton: {
    margin: 5,
    shadowColor: "black",
    shadowOpacity: 0.26,
    shadowOffset: { width: 0, height: 2 },
    shadowRadius: 8,
    borderWidth: 1,
    elevation: 5,
    backgroundColor: "white",
    justifyContent: "center",
    alignItems: "center",
    width: 80,
    height: 30,
  },
  buttonBackground: {
    backgroundColor: "white",
  },
  touchedButtonBorder: {
    borderColor: "black",
  },
  touchedButtonFont: {
    color: "black",
  },
  untouchedButtonBorder: {
    borderColor: "lightgrey",
  },
  untouchedButtonFont: {
    color: "grey",
  },
});

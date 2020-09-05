import React from "react";
import { StyleSheet, Text, TouchableHighlight, View } from "react-native";

type Props = {
  title: string;
  onPress: () => void;
  sortBy: boolean;
};

export const SortingButton = (props: Props) => {
  return (
    <TouchableHighlight
      style={[
        styles.buttonContainer,
        props.sortBy
          ? styles.touchedButtonBorder
          : styles.untouchedButtonBorder,
      ]}
      onPress={props.onPress}
    >
      <View style={styles.buttonBackground}>
        <Text style={[props.sortBy ? styles.button : styles.untouchedButton]}>
          {props.title}
        </Text>
      </View>
    </TouchableHighlight>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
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
  button: {
    color: "black",
  },
  untouchedButtonBorder: {
    borderColor: "lightgrey",
  },
  untouchedButton: {
    color: "grey",
  },
});

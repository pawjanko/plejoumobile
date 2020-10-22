import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { RED, WHITE } from "../../constants/colors";
import { TouchableItem } from "react-native-tab-view";

type Props = {
  title: string;
  onPress: () => void;
};

export const UnfilledButton = (props: Props) => {
  return (
    <TouchableItem style={styles.buttonContainer} onPress={props.onPress}>
      <View>
        <Text style={styles.buttonText}>{props.title}</Text>
      </View>
    </TouchableItem>
  );
};

const styles = StyleSheet.create({
  buttonContainer: {
    overflow: "hidden",
    backgroundColor: WHITE,
    borderRadius: 8,
    justifyContent: "center",
    alignItems: "center",
    height: 42,
    borderColor: RED,
    borderWidth: 1,
  },
  buttonText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "bold",
    fontSize: 14,
    lineHeight: 18,
    textAlign: "center",
    color: RED,
  },
});

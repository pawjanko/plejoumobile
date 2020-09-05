import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { PRIMARY_TEXT } from "../../constants/colors";

type Props = {
  headerText: string;
  iconComponent: any;
};

export const BasicInformationHeader = (props: Props) => {
  return (
    <View style={styles.informationContainer}>
      <View style={styles.icon}>{props.iconComponent}</View>
      <Text style={styles.headerText}>{props.headerText}</Text>
    </View>
  );
};

const styles = StyleSheet.create({
  informationContainer: {
    flexDirection: "row",
    width: "100%",
    marginBottom: 16,
  },
  headerText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
  icon: {
    marginRight: 8,
    width: 18,
    height: 18,
  },
});

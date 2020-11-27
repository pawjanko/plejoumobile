import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { BACKGROUND, BLUE, PRIMARY_TEXT } from "../../constants/colors";

type Props = {
  leftRateEmoji: string;
  leftRateQuantity: number;
  leftRateHeader: string;
  rightRateEmoji: string;
  rightRateQuantity: number;
  rightRateHeader: string;
};

export const RateRowComponent = (props: Props) => {
  return (
    <View style={styles.adjacentRatesContainer}>
      <View style={styles.rateContainer}>
        <View style={styles.rate}>
          <Text style={styles.rateQuantityText}>
            {props.leftRateQuantity} {props.leftRateEmoji}
          </Text>
        </View>
        <View style={styles.rateTextContainer}>
          <Text style={styles.rateText}>{props.leftRateHeader}</Text>
        </View>
      </View>
      <View style={styles.rateContainer}>
        <View style={styles.rate}>
          <Text style={styles.rateQuantityText}>
            {props.rightRateQuantity} {props.rightRateEmoji}
          </Text>
        </View>
        <View style={styles.rateTextContainer}>
          <Text style={styles.rateText}>{props.rightRateHeader}</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  adjacentRatesContainer: {
    flex: 1,
    flexDirection: "row",
    alignContent: "flex-start",
    justifyContent: "space-between",
    marginTop: 8,
  },
  rateContainer: {
    flex: 1,
    flexDirection: "row",
  },
  rate: {
    height: 30,
    width: 50,
    backgroundColor: BACKGROUND,
    alignItems: "center",
    justifyContent: "center",
    borderRadius: 8,
    marginRight: 8,
  },
  rateQuantityText: {
    fontFamily: "bold700",
    fontStyle: "normal",
    fontSize: 13,
    lineHeight: 16,
    color: BLUE,
  },
  rateTextContainer: {
    alignItems: "center",
    justifyContent: "center",
  },
  rateText: {
    fontFamily: "regular400",
    fontStyle: "normal",
    fontSize: 13,
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
});

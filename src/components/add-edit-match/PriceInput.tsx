import React from "react";
import { StyleSheet, Text, TextInput, View } from "react-native";
import {
  INDICATOR,
  PRIMARY_TEXT,
  SECONDARY_TEXT,
  TEXT_PLACEHOLDER,
  WHITE,
} from "../../constants/colors";
import { translate } from "../../services/translation/Translate";

type Props = {
  inputValue: string;
  onChangeText: (arg: string) => void;
};

export const PriceInput = (props: Props) => {
  const priceHeader = translate("translation:addEditMatch:price");
  const enterPrice = translate("translation:addEditMatch:enterPrice");

  return (
    <View style={styles.descriptionContainer}>
      <View>
        <Text style={styles.descriptionText}>{priceHeader}</Text>
      </View>
      <View style={styles.inputContainer}>
        <View style={{ flex: 1 }}>
          <TextInput
            style={styles.input}
            value={props.inputValue}
            onChangeText={props.onChangeText}
            placeholder={enterPrice}
            placeholderTextColor={TEXT_PLACEHOLDER}
            keyboardType={"decimal-pad"}
          />
        </View>
        <View style={styles.currencyContainer}>
          <Text style={styles.input}>zł</Text>
        </View>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  descriptionContainer: {
    marginTop: 16,
    width: "100%",
  },
  descriptionText: {
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "600",
    lineHeight: 16,
    fontSize: 13,
    color: SECONDARY_TEXT,
  },
  inputContainer: {
    flexDirection: "row",
    height: 42,
    borderRadius: 10,
    borderColor: INDICATOR,
    borderStyle: "solid",
    borderWidth: 1,
    alignItems: "center",
    justifyContent: "space-between",
    backgroundColor: WHITE,
    marginTop: 4,
  },
  input: {
    marginLeft: 16,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
    marginRight: 16,
  },
  currencyContainer: {
    marginRight: 16,
  },
});

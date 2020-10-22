import React from "react";
import { StyleSheet, Text, View } from "react-native";
import { BLUE, PRIMARY_TEXT, TEXT_PLACEHOLDER } from "../../constants/colors";
import { translate } from "../../services/translation/Translate";
import CheckBox from "@react-native-community/checkbox";

type Props = {
  inputValue: boolean;
  onValueChange: (arg: boolean) => void;
};

export const IsFreeCheckbox = (props: Props) => {
  const freeMatchFreeHeader = translate("translation:addEditMatch:freeMatch");

  return (
    <View style={styles.freeMatchContainer}>
      <View>
        <CheckBox
          tintColors={{ false: TEXT_PLACEHOLDER, true: BLUE }}
          value={props.inputValue}
          onValueChange={props.onValueChange}
        />
      </View>
      <View style={styles.freeMatchDescriptionContainer}>
        <Text style={styles.input}>{freeMatchFreeHeader}</Text>
      </View>
    </View>
  );
};

const styles = StyleSheet.create({
  freeMatchContainer: {
    marginTop: 16,
    flex: 1,
    flexDirection: "row",
  },
  freeMatchDescriptionContainer: {
    alignItems: "center",
    justifyContent: "center",
    marginLeft: 8,
  },
  input: {
    width: "100%",
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
});

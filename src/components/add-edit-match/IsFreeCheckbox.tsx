import React from "react";
import { StyleSheet, View } from "react-native";
import { BLUE, INDICATOR, PRIMARY_TEXT, WHITE } from "../../constants/colors";
import { translate } from "../../services/translation/Translate";
import { CheckBox } from "react-native-elements";

type Props = {
  inputValue: boolean;
  onValueChange: (arg: boolean) => void;
};

export const IsFreeCheckbox = (props: Props) => {
  const freeMatchFreeHeader = translate("translation:addEditMatch:freeMatch");

  return (
    <View style={styles.freeMatchContainer}>
      <CheckBox
        uncheckedColor={INDICATOR}
        textStyle={styles.input}
        containerStyle={styles.freeMatchDescriptionContainer}
        title={freeMatchFreeHeader}
        iconType={"material"}
        checkedIcon={"check-box"}
        uncheckedIcon={"check-box-outline-blank"}
        checkedColor={BLUE}
        size={28}
        checked={props.inputValue}
        onPress={() => props.onValueChange(!props.inputValue)}
      />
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
    backgroundColor: WHITE,
    borderColor: WHITE,
    marginLeft: 0,
    padding: 0,
  },
  input: {
    width: "100%",
    fontFamily: "regular400",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
});

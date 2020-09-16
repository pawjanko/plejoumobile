import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { LocationIcon } from "../../../assets/icons/location/LocationIcon";
import {
  INDICATOR,
  PRIMARY_TEXT,
  TEXT_PLACEHOLDER,
  WHITE,
} from "../../constants/colors";

type Props = {
  inputValue: any;
  onChangeText: (arg: string) => void;
  placeholder: string;
};

//TODO fix problem with keyboard
export const AddressInput = (props: Props) => {
  return (
    <View style={styles.localizationContainer}>
      <View style={styles.icon}>
        <LocationIcon />
      </View>
      <TextInput
        style={styles.input}
        value={props.inputValue}
        onChangeText={props.onChangeText}
        placeholder={props.placeholder}
        placeholderTextColor={TEXT_PLACEHOLDER}
      />
    </View>
  );
};

const styles = StyleSheet.create({
  localizationContainer: {
    flexDirection: "row",
    height: 42,
    borderRadius: 10,
    borderColor: INDICATOR,
    borderStyle: "solid",
    borderWidth: 1,
    alignItems: "center",
    backgroundColor: WHITE,
    justifyContent: "flex-start",
  },
  input: {
    marginLeft: 8,
    fontFamily: "Muli",
    fontStyle: "normal",
    fontWeight: "normal",
    fontSize: 14,
    lineHeight: 18,
    color: PRIMARY_TEXT,
  },
  icon: {
    marginLeft: 16,
    width: 18,
    height: 18,
  },
});

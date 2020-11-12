import { StyleSheet, Text, TextInput, View } from "react-native";
import React from "react";
import { RED_ERROR, TEXT_PLACEHOLDER } from "../../constants/colors";

type Props = {
  label: string;
  placeholder: string;
  value: any;
  onChangeText: (text: string) => void;
  errorCaption: string | null;
  onEndEditing: () => void;
  shouldBeMasked: boolean;
};

export const Input = (props: Props) => {
  return (
    <View>
      {props.label !== null ? (
        <Text style={styles.label}>{props.label}</Text>
      ) : (
        <></>
      )}
      <TextInput
        placeholder={props.placeholder}
        style={styles.formInput}
        value={props.value}
        onChangeText={props.onChangeText}
        placeholderTextColor={TEXT_PLACEHOLDER}
        onEndEditing={props.onEndEditing}
        secureTextEntry={props.shouldBeMasked}
      />
      {props.errorCaption !== null ? (
        <Text style={styles.status}>{props.errorCaption}</Text>
      ) : (
        <></>
      )}
    </View>
  );
};

const styles = StyleSheet.create({
  label: {
    fontFamily: "Muli",
    fontSize: 13,
    fontWeight: "600",
    color: "#5C6484",
    lineHeight: 16,
    height: 16,
  },
  status: {
    fontFamily: "Muli",
    fontSize: 12,
    marginTop: 4,
    color: RED_ERROR,
    lineHeight: 16,
  },
  formInput: {
    borderRadius: 10,
    borderColor: "#DBE1EE",
    borderWidth: 1,
    backgroundColor: "white",
    height: 42,
    fontSize: 14,
    lineHeight: 18,
    fontFamily: "Muli",
    marginTop: 4,
    paddingHorizontal: 16,
  },
});

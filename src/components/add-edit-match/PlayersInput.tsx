import React from "react";
import { StyleSheet, TextInput, View } from "react-native";
import { INDICATOR, TEXT_PLACEHOLDER, WHITE } from "../../constants/colors";

type Props = {
  inputValue: string;
  onChangeText: (arg: string) => void;
  placeholder: string;
};

export const PlayersInput = (props: Props) => {
  return (
    <View style={styles.localizationContainer}>
      <View style={styles.inputContainer}>
        <TextInput
          style={styles.input}
          value={props.inputValue}
          onChangeText={props.onChangeText}
          placeholder={props.placeholder}
          placeholderTextColor={TEXT_PLACEHOLDER}
          keyboardType={"decimal-pad"}
        />
      </View>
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
    justifyContent: "space-between",
    backgroundColor: WHITE,
    marginTop: 4,
  },
  inputContainer: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "flex-start",
  },
  input: {
    flex: 1,
    marginLeft: 16,
    marginRight: 16,
  },
});
